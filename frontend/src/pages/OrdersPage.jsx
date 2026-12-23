import { Link } from 'react-router'
import { getTotal } from '../cartItems.js'
import { formatDate } from '../formatDate.js'
import { formatPrice } from '../formatPrice.js'

function OrdersPage({ orders }) {
  if (orders.length === 0) {
    return (
      <p className="message">
        You have no orders yet. <Link to="/">Start shopping</Link>
      </p>
    )
  }

  return (
    <section className="box">
      <h1>My orders</h1>
      {orders.map((order) => (
        <div key={order.id} className="cart-item">
          <div className="cart-info">
            <Link to={`/orders/${order.id}`}>Order #{order.id}</Link>
            <p className="muted">{formatDate(order.date)}</p>
            <p>{order.items.map((item) => item.name).join(', ')}</p>
          </div>
          <span className="status">{order.status}</span>
          <p className="price">{formatPrice(getTotal(order.items))}</p>
        </div>
      ))}
    </section>
  )
}

export default OrdersPage
