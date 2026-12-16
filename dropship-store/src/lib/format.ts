export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function calculateDiscountPercent(
  mrp: number,
  sellingPrice: number
): number {
  if (!Number.isFinite(mrp) || !Number.isFinite(sellingPrice)) return 0;
  if (mrp <= 0 || sellingPrice >= mrp) return 0;
  const pct = Math.round(((mrp - sellingPrice) / mrp) * 100);
  return pct > 0 ? pct : 0;
}

