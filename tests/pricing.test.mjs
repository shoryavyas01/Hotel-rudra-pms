import test from "node:test";
import assert from "node:assert/strict";
import { assessNegotiatedRate, resolveRateBand } from "../pricing-policy.mjs";

test("normal is used when no date rule matches", () => {
  assert.equal(resolveRateBand({ date: "2026-12-01" }), "normal");
});
test("peak date overrides low season", () => {
  assert.equal(resolveRateBand({
    date: "2026-12-10",
    peakPeriods: [{ start: "2026-12-09", end: "2026-12-13" }],
    lowPeriods: [{ start: "2026-12-01", end: "2026-12-31" }],
  }), "peak");
});
test("low season is selected when no peak rule matches", () => {
  assert.equal(resolveRateBand({
    date: "2026-07-10",
    lowPeriods: [{ start: "2026-07-01", end: "2026-07-31" }],
  }), "low");
});
test("reception can finalise a rate within both owner guardrails", () => {
  const result = assessNegotiatedRate({ listPrice: 4000, agreedPrice: 3600, maxDiscountPercent: 15, minimumPrice: 3400 });
  assert.equal(result.allowedForReception, true);
  assert.equal(result.requiresOwnerApproval, false);
});
test("discount over the owner cap requires approval", () => {
  const result = assessNegotiatedRate({ listPrice: 4000, agreedPrice: 3300, maxDiscountPercent: 15, minimumPrice: 3000 });
  assert.equal(result.allowedForReception, false);
  assert.equal(result.withinDiscountLimit, false);
  assert.equal(result.requiresOwnerApproval, true);
});
test("price below the minimum requires approval even if percentage cap passes", () => {
  const result = assessNegotiatedRate({ listPrice: 4000, agreedPrice: 3500, maxDiscountPercent: 20, minimumPrice: 3600 });
  assert.equal(result.allowedForReception, false);
  assert.equal(result.abovePriceFloor, false);
  assert.equal(result.requiresOwnerApproval, true);
});
test("invalid prices are rejected", () => {
  assert.throws(() => assessNegotiatedRate({ listPrice: 0, agreedPrice: 100, maxDiscountPercent: 10, minimumPrice: 0 }), RangeError);
});
