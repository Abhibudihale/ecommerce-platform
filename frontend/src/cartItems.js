// The cart only has ids and quantities, so add the product details to each item.
// Items whose product no longer exists are skipped.
export function getCartItems(products, cart) {
  return cart
    .filter((item) => products.some((product) => product.id === item.id))
    .map((item) => ({
      ...products.find((product) => product.id === item.id),
      quantity: item.quantity,
    }))
}

// Works for both cart items and order items
export function getTotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0)
}
