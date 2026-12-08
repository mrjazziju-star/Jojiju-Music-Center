export function formatPrice(amount) {
  return `Rs. ${Number(amount).toLocaleString("en-IN")}`;
}

export function cartTotal(items) {
  return items.reduce((sum, i) => sum + i.price * i.quantity, 0);
}
