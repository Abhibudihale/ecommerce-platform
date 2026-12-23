import { Link, useLocation, useParams } from 'react-router'
import OrderSummary from '../components/OrderSummary.jsx'
import { formatDate } from '../formatDate.js'

function OrderPage({ orders }) {
  const { id } = useParams()
  const location = useLocation()
  const order = orders.find((item) => item.id === Number(id))

  if (!order) {
    return <p className="message">Order not found.</p>
  }

  const { address } = order

  return (
    <section className="box">
      {/* The checkout page sends justPlaced, so this shows only after placing an order */}
      {location.state?.justPlaced && (
        <p className="success">Thank you! Your order has been placed.</p>
      )}
      <h1>Order #{order.id}</h1>
      <p className="muted">{formatDate(order.date)}</p>
      <p>Status: <span className="status">{order.status}</span></p>
      <p>Payment: {order.payment}</p>

      <h2>Delivery address</h2>
      <p>
        {address.name}<br />
        {address.address}<br />
        {address.city} - {address.pincode}<br />
        Mobile: {address.phone}
      </p>

      <h2>Items</h2>
      <OrderSummary items={order.items} />
      <Link to="/orders">See all orders</Link>
    </section>
  )
}

export default OrderPage
