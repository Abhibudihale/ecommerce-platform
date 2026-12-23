import { Link } from 'react-router'
import { getTotal } from '../cartItems.js'
import { formatPrice } from '../formatPrice.js'

function CartPage({ cartItems, setQuantity }) {
  if (cartItems.length === 0) {
    return (
      <p className="message">
        Your cart is empty. <Link to="/">Start shopping</Link>
      </p>
    )
  }

  return (
    <section className="box">
      <h1>My cart</h1>
      {cartItems.map((item) => (
        <div key={item.id} className="cart-item">
          <img src={item.image} alt={item.name} />
          <div className="cart-info">
            <Link to={`/products/${item.id}`}>{item.name}</Link>
            <p className="price">{formatPrice(item.price * item.quantity)}</p>
          </div>
          <div className="quantity">
            <button
              aria-label={`Decrease quantity of ${item.name}`}
              disabled={item.quantity <= 1}
              onClick={() => setQuantity(item.id, item.quantity - 1)}
            >
              −
            </button>
            <span>{item.quantity}</span>
            <button
              aria-label={`Increase quantity of ${item.name}`}
              disabled={item.quantity >= item.stock}
              onClick={() => setQuantity(item.id, item.quantity + 1)}
            >
              +
            </button>
          </div>
          <button aria-label={`Remove ${item.name}`} onClick={() => setQuantity(item.id, 0)}>
            Remove
          </button>
        </div>
      ))}
      <p className="total">Total: {formatPrice(getTotal(cartItems))}</p>
      <p className="align-right">
        <Link to="/checkout" className="main-button">Checkout</Link>
      </p>
    </section>
  )
}

export default CartPage
