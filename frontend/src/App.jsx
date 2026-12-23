import { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import { getProducts } from './api.js'
import Header from './components/Header.jsx'
import CartPage from './pages/CartPage.jsx'
import HomePage from './pages/HomePage.jsx'
import ProductPage from './pages/ProductPage.jsx'

function App() {
  const [products, setProducts] = useState([])
  const [status, setStatus] = useState('loading') // 'loading', 'ready' or 'error'

  // The cart is a list like [{ id: 1, quantity: 2 }]
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem('cart')) || [])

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

  // Save the cart every time it changes, so it is still there after a refresh
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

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

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0)

  return (
    <BrowserRouter>
      <Header cartCount={cartCount} />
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
              element={<CartPage products={products} cart={cart} setQuantity={setQuantity} />}
            />
            <Route path="*" element={<p className="message">Page not found.</p>} />
          </Routes>
        )}
      </main>
    </BrowserRouter>
  )
}

export default App
