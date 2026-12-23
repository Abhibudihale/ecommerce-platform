// Example: formatPrice(14999) returns "₹14,999"
export function formatPrice(price) {
  return '₹' + price.toLocaleString('en-IN')
}
