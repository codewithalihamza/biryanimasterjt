export function formatPKR(amount: number): string {
  return `Rs. ${amount.toLocaleString("en-PK")}`;
}

export function formatPriceLabel(
  price?: number,
  priceMin?: number,
  priceMax?: number,
): string {
  if (price !== undefined) return formatPKR(price);
  if (priceMin !== undefined && priceMax !== undefined) {
    if (priceMin === priceMax) return formatPKR(priceMin);
    return `${formatPKR(priceMin)} – ${formatPKR(priceMax)}`;
  }
  if (priceMin !== undefined) return `From ${formatPKR(priceMin)}`;
  return "Contact for current price";
}