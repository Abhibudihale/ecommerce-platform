import { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import { getProducts } from './api.js'
import { getCartItems } from './cartItems.js'
import Header from './components/Header.jsx'
import RequireLogin from './components/RequireLogin.jsx'
import CartPage from './pages/CartPage.jsx'
import CheckoutPage from './pages/CheckoutPage.jsx'
import HomePage from './pages/HomePage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import OrderPage from './pages/OrderPage.jsx'
import OrdersPage from './pages/OrdersPage.jsx'
import ProductPage from './pages/ProductPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'

// Read a list saved in the browser. If nothing is saved, start with an empty list.
function loadList(name) {
  return JSON.parse(localStorage.getItem(name)) || []
}

function App() {
  const [products, setProducts] = useState([])
  const [status, setStatus] = useState('loading') // 'loading', 'ready' or 'error'

  // The cart is a list like [{ id: 1, quantity: 2 }]
  const [cart, setCart] = useState(() => loadList('cart'))

  // Newest order first. Orders stay in the browser until the backend is ready.
  const [orders, setOrders] = useState(() => loadList('orders'))

  // The logged in user, like { name, email }, or null when logged out
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user')))

  // Load the products once, when the app starts
  useEffect(() => {
    getProducts().then(
      (data) => {
        setProducts(data)
        setStatus('ready')
      },
      () => setStatus('error'),
    )
  }, [])

  // Save the cart, orders and user when they change, so they are still there after a refresh
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    localStorage.setItem('orders', JSON.stringify(orders))
  }, [orders])

  useEffect(() => {
    localStorage.setItem('user', JSON.stringify(user))
  }, [user])

  // Used to add, change and remove. A quantity of 0 removes the product.
  function setQuantity(id, quantity) {
    const isInCart = cart.some((item) => item.id === id)

    if (quantity === 0) {
      setCart(cart.filter((item) => item.id !== id))
    } else if (isInCart) {
      setCart(cart.map((item) => (item.id === id ? { id, quantity } : item)))
    } else {
      setCart([...cart, { id, quantity }])
    }
  }

  // Saves the order, empties the cart and returns the new order's id
  function placeOrder(address, payment) {
    const now = new Date()
    const order = {
      id: now.getTime(), // the time in milliseconds, used as a simple unique number
      date: now.toISOString(),
      status: 'Placed',
      userEmail: user.email,
      items: cartItems, // a copy, so later price changes do not affect old orders
      address,
      payment,
    }
    setOrders([order, ...orders])
    setCart([])
    return order.id
  }

  const cartItems = getCartItems(products, cart)
  const myOrders = orders.filter((order) => order.userEmail === user?.email)
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0)

  return (
    <BrowserRouter>
      <Header cartCount={cartCount} user={user} logout={() => setUser(null)} />
      <main>
        {status === 'loading' && <p className="message">Loading products...</p>}
        {status === 'error' && (
          <p className="message">Could not load products. Please refresh the page.</p>
        )}
        {status === 'ready' && (
          <Routes>
            <Route path="/" element={<HomePage products={products} />} />
            <Route
              path="/products/:id"
              element={<ProductPage products={products} cart={cart} setQuantity={setQuantity} />}
            />
            <Route
              path="/cart"
              element={<CartPage cartItems={cartItems} setQuantity={setQuantity} />}
            />
            <Route
              path="/checkout"
              element={
                <RequireLogin user={user}>
                  <CheckoutPage cartItems={cartItems} placeOrder={placeOrder} />
                </RequireLogin>
              }
            />
            <Route
              path="/orders"
              element={
                <RequireLogin user={user}>
                  <OrdersPage orders={myOrders} />
                </RequireLogin>
              }
            />
            <Route
              path="/orders/:id"
              element={
                <RequireLogin user={user}>
                  <OrderPage orders={myOrders} />
                </RequireLogin>
              }
            />
            <Route path="/login" element={<LoginPage user={user} setUser={setUser} />} />
            <Route path="/register" element={<RegisterPage user={user} setUser={setUser} />} />
            <Route path="*" element={<p className="message">Page not found.</p>} />
          </Routes>
        )}
      </main>
    </BrowserRouter>
  )
}

export default App
