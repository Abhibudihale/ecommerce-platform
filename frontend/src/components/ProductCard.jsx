import { Link } from 'react-router'
import { formatPrice } from '../formatPrice.js'

function ProductCard({ product }) {
  return (
    <Link to={`/products/${product.id}`} className="card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p className="price">{formatPrice(product.price)}</p>
      {product.stock === 0 && <p className="out-of-stock">Out of stock</p>}
    </Link>
  )
}

export default ProductCard
