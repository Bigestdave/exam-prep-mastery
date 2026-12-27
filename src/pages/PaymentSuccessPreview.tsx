import { useEffect, useRef } from "react";
import { mountReferenceStudy } from "@/vendor/reference-landing.js";

const course = {
  slug: "payment-success-preview",
  code: "IRM 117",
  title: "Fundamental of Information Resources Management",
  dept: "Information Resources Management",
  level: "300L",
  price: 1000,
  spine: 0,
  questions: [{ index: 0, prompt: "Describe the role of information resources management.", answer: "Preview answer", marks: 10 }],
};

export default function PaymentSuccessPreview() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!host.current) return;
    const mounted = mountReferenceStudy(host.current, {
      user: {
        name: "David",
        email: "",
        dept: course.dept,
        level: course.level,
        unlocked: [],
        saved: [],
        last: undefined,
        read: [],
        settings: { theme: "Light", font: "Serif", size: 19, spacing: "Regular" },
        reviseAt: undefined,
      },
      catalogue: [course],
      where: "study",
      navigate: () => {},
      update: () => {},
      checkout: async () => "cancelled",
      resumePayment: async () => "success",
      initialPayment: { reference: "LOCAL-PREVIEW", courseIds: [course.slug] },
      dark: false,
      signOut: () => {},
      isAdmin: false,
      goAdmin: () => {},
      departments: [course.dept],
      levels: [course.level],
      syncStatus: "synced",
      offline: false,
      initialPanel: undefined,
    });
    return () => mounted.unmount();
  }, []);

  return <div className="lcu-reference payment-success-preview"><div ref={host} /></div>;
}
