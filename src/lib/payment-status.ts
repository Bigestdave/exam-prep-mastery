export type PendingPayment = { reference: string; courseIds: string[] };
export type PaymentResult = "success" | "pending" | "cancelled" | "failed";

type PaymentServices = {
  verify: (reference: string) => PromiseLike<{ data?: { success?: boolean; course_id?: string } | null; error?: unknown }>;
  purchases: (courseIds: string[]) => PromiseLike<{ data?: { course_id: string }[] | null; error?: unknown }>;
  pause?: (ms: number) => Promise<void>;
};

function withTimeout<T>(request: PromiseLike<T>, ms: number): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("Request timed out")), ms);
    Promise.resolve(request).then(resolve, reject).finally(() => clearTimeout(timer));
  });
}

export async function confirmPayment(payment: PendingPayment, services: PaymentServices): Promise<"success" | "pending"> {
  const { reference, courseIds } = payment;
  if (!reference || !courseIds.length) return "pending";
  const pause = services.pause || ((ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms)));
  let verifiedFirst = false;
  try {
    const { data, error } = await withTimeout(services.verify(reference), 12000);
    verifiedFirst = !error && data?.success === true && data?.course_id === courseIds[0];
  } catch { /* The webhook may still record the purchase. */ }

  for (let attempt = 0; attempt < 6; attempt++) {
    const confirmed = new Set(verifiedFirst ? [courseIds[0]] : []);
    try {
      const result = await withTimeout(services.purchases(courseIds), 6000);
      if (!result.error) result.data?.forEach(purchase => confirmed.add(purchase.course_id));
    } catch { /* Retry while course access is syncing. */ }
    if (courseIds.every(id => confirmed.has(id))) return "success";
    if (attempt < 5) await pause(1500);
  }
  return "pending";
}
