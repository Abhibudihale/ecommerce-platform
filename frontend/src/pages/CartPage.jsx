import { Link } from 'react-router'
import { formatPrice } from '../formatPrice.js'

function CartPage({ products, cart, setQuantity }) {
  // The cart only has ids and quantities, so find the full product for each item.
  // Items whose product no longer exists are skipped.
  const items = cart
    .map((item) => ({
      product: products.find((product) => product.id === item.id),
      quantity: item.quantity,
    }))
    .filter((item) => item.product)

  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0)

  if (items.length === 0) {
    return (
      <p className="message">
        Your cart is empty. <Link to="/">Start shopping</Link>
      </p>
    )
  }

  return (
    <section className="box">
      <h1>My cart</h1>
      {items.map(({ product, quantity }) => (
        <div key={product.id} className="cart-item">
          <img src={product.image} alt={product.name} />
          <div className="cart-info">
            <Link to={`/products/${product.id}`}>{product.name}</Link>
            <p className="price">{formatPrice(product.price * quantity)}</p>
          </div>
          <div className="quantity">
            <button
              aria-label={`Decrease quantity of ${product.name}`}
              disabled={quantity <= 1}
              onClick={() => setQuantity(product.id, quantity - 1)}
            >
              −
            </button>
            <span>{quantity}</span>
            <button
              aria-label={`Increase quantity of ${product.name}`}
              disabled={quantity >= product.stock}
              onClick={() => setQuantity(product.id, quantity + 1)}
            >
              +
            </button>
          </div>
          <button aria-label={`Remove ${product.name}`} onClick={() => setQuantity(product.id, 0)}>
            Remove
          </button>
        </div>
      ))}
      <p className="total">Total: {formatPrice(total)}</p>
    </section>
  )
}

export default CartPage
