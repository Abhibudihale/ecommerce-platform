import { getTotal } from '../cartItems.js'
import { formatPrice } from '../formatPrice.js'

function OrderSummary({ items }) {
  return (
    <>
      {items.map((item) => (
        <div key={item.id} className="cart-item">
          <img src={item.image} alt={item.name} />
          <div className="cart-info">
            {item.name}
            <p className="muted">Quantity: {item.quantity}</p>
          </div>
          <p className="price">{formatPrice(item.price * item.quantity)}</p>
        </div>
      ))}
      <p className="total">Total: {formatPrice(getTotal(items))}</p>
    </>
  )
}

export default OrderSummary
