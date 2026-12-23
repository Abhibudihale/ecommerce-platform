import { Link, useNavigate } from 'react-router'
import OrderSummary from '../components/OrderSummary.jsx'

// The browser checks each pattern before the form is submitted.
// \S means "any character that is not a space", so spaces alone are not accepted.
const NOT_BLANK = '.*\\S.*'

const addressFields = [
  { name: 'name', label: 'Full name', pattern: NOT_BLANK, autoComplete: 'name' },
  {
    name: 'phone',
    label: 'Mobile number',
    pattern: '[6-9][0-9]{9}',
    title: 'Enter a 10 digit mobile number',
    type: 'tel',
    autoComplete: 'tel-national',
  },
  { name: 'address', label: 'Address', pattern: NOT_BLANK, autoComplete: 'street-address' },
  { name: 'city', label: 'City', pattern: NOT_BLANK, autoComplete: 'address-level2' },
  {
    name: 'pincode',
    label: 'PIN code',
    pattern: '[1-9][0-9]{5}',
    title: 'Enter a 6 digit PIN code',
    inputMode: 'numeric',
    autoComplete: 'postal-code',
  },
]

const paymentMethods = ['Cash on delivery', 'Test online payment']

function CheckoutPage({ cartItems, placeOrder }) {
  const navigate = useNavigate()

  function handleSubmit(event) {
    event.preventDefault() // stop the browser from reloading the page

    // Turns the form into an object like { name: 'Asha', phone: '98...', payment: '...' }
    const { payment, ...address } = Object.fromEntries(new FormData(event.target))
    const orderId = placeOrder(address, payment)

    // replace: the Back button should not return to a finished checkout
    navigate(`/orders/${orderId}`, { replace: true, state: { justPlaced: true } })
  }

  if (cartItems.length === 0) {
    return (
      <p className="message">
        There is nothing to check out. <Link to="/">Start shopping</Link>
      </p>
    )
  }

  return (
    <div className="checkout">
      <form className="box" onSubmit={handleSubmit}>
        <h1>Checkout</h1>
        <h2>Delivery address</h2>
        {addressFields.map(({ label, ...inputProps }) => (
          <label key={inputProps.name} className="field">
            {label}
            <input required {...inputProps} />
          </label>
        ))}

        <h2>Payment</h2>
        {paymentMethods.map((method, index) => (
          <label key={method} className="payment">
            <input type="radio" name="payment" value={method} defaultChecked={index === 0} />
            {method}
          </label>
        ))}
        <p className="muted">This is a test shop. No real money is taken.</p>

        <button type="submit" className="main-button">Place order</button>
      </form>

      <section className="box">
        <h2>Order summary</h2>
        <OrderSummary items={cartItems} />
      </section>
    </div>
  )
}

export default CheckoutPage
