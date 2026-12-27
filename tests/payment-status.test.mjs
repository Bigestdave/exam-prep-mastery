import test from "node:test";
import assert from "node:assert/strict";
import { confirmPayment } from "../src/lib/payment-status.ts";

const payment = { reference: "test-reference", courseIds: ["course-a", "course-b"] };
const pause = async () => {};

test("confirms a single course after verification", async () => {
  const result = await confirmPayment({ ...payment, courseIds: ["course-a"] }, {
    verify: async () => ({ data: { success: true, course_id: "course-a" } }),
    purchases: async () => ({ data: [] }), pause,
  });
  assert.equal(result, "success");
});

test("waits for all courses in a bundle", async () => {
  let checks = 0;
  const result = await confirmPayment(payment, {
    verify: async () => ({ data: { success: true, course_id: "course-a" } }),
    purchases: async () => ({ data: ++checks > 1 ? [{ course_id: "course-b" }] : [] }), pause,
  });
  assert.equal(result, "success");
  assert.equal(checks, 2);
});

test("accepts recorded access when verification is temporarily unavailable", async () => {
  const result = await confirmPayment(payment, {
    verify: async () => { throw new Error("Unavailable"); },
    purchases: async () => ({ data: payment.courseIds.map(course_id => ({ course_id })) }), pause,
  });
  assert.equal(result, "success");
});

test("leaves unconfirmed access pending", async () => {
  let checks = 0;
  const result = await confirmPayment(payment, {
    verify: async () => ({ error: new Error("Unavailable") }),
    purchases: async () => { checks++; return { data: [] }; }, pause,
  });
  assert.equal(result, "pending");
  assert.equal(checks, 6);
});
