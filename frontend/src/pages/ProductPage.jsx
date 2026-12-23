import { Link, useParams } from 'react-router'
import { formatPrice } from '../formatPrice.js'

function ProductPage({ products, cart, setQuantity }) {
  const { id } = useParams()

  // The id in the URL is text, so change it to a number before comparing
  const product = products.find((item) => item.id === Number(id))

  if (!product) {
    return <p className="message">Product not found.</p>
  }

  const cartItem = cart.find((item) => item.id === product.id)

  return (
    <section className="product box">
      <img src={product.image} alt={product.name} />
      <div>
        <p className="muted">{product.category}</p>
        <h1>{product.name}</h1>
        <p className="price">{formatPrice(product.price)}</p>
        <p>{product.description}</p>

        {product.stock === 0 && <p className="out-of-stock">Out of stock</p>}
        {product.stock > 0 && !cartItem && (
          <button className="main-button" onClick={() => setQuantity(product.id, 1)}>
            Add to cart
          </button>
        )}
        {cartItem && <Link to="/cart" className="main-button">Go to cart</Link>}
      </div>
    </section>
  )
}

export default ProductPage
