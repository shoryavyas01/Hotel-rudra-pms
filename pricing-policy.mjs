/**
 * Pure pricing policy for Hotel Rudra.
 * The production server must call equivalent logic; client validation is advisory only.
 */
export const RATE_BANDS = Object.freeze(["normal", "peak", "low"]);

export function resolveRateBand({ date, peakPeriods = [], lowPeriods = [] }) {
  const day = new Date(`${date}T00:00:00Z`).getTime();
  if (!Number.isFinite(day)) throw new TypeError("A valid ISO date is required");
  const contains = (period) => {
    const start = new Date(`${period.start}T00:00:00Z`).getTime();
    const end = new Date(`${period.end}T23:59:59Z`).getTime();
    return Number.isFinite(start) && Number.isFinite(end) && day >= start && day <= end;
  };
  if (peakPeriods.some(contains)) return "peak";
  if (lowPeriods.some(contains)) return "low";
  return "normal";
}

export function assessNegotiatedRate({ listPrice, agreedPrice, maxDiscountPercent = 0, minimumPrice = 0 }) {
  for (const [key, value] of Object.entries({ listPrice, agreedPrice, maxDiscountPercent, minimumPrice })) {
    if (!Number.isFinite(value) || value < 0) throw new TypeError(`${key} must be a non-negative number`);
  }
  if (listPrice <= 0) throw new RangeError("listPrice must be greater than zero");
  if (agreedPrice <= 0) throw new RangeError("agreedPrice must be greater than zero");
  const discountAmount = Math.max(0, listPrice - agreedPrice);
  const discountPercent = (discountAmount / listPrice) * 100;
  const withinDiscountLimit = discountPercent <= maxDiscountPercent;
  const abovePriceFloor = agreedPrice >= minimumPrice;
  return Object.freeze({
    listPrice, agreedPrice, discountAmount,
    discountPercent: Number(discountPercent.toFixed(2)),
    withinDiscountLimit, abovePriceFloor,
    allowedForReception: withinDiscountLimit && abovePriceFloor,
    requiresOwnerApproval: !(withinDiscountLimit && abovePriceFloor),
  });
}
