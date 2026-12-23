import { useSearchParams } from 'react-router'
import ProductCard from '../components/ProductCard.jsx'

function HomePage({ products }) {
  // The search text and category are kept in the URL: /?search=phone&category=Mobiles
  const [searchParams, setSearchParams] = useSearchParams()
  const search = searchParams.get('search') || ''
  const category = searchParams.get('category') || 'All'

  // Set removes repeated category names
  const categories = ['All', ...new Set(products.map((product) => product.category))]

  const visibleProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = category === 'All' || product.category === category
    return matchesSearch && matchesCategory
  })

  return (
    <>
      <nav className="categories" aria-label="Categories">
        {categories.map((name) => (
          <button
            key={name}
            className={name === category ? 'active' : ''}
            aria-pressed={name === category}
            onClick={() => setSearchParams({ search, category: name })}
          >
            {name}
          </button>
        ))}
      </nav>

      <section className="banner">
        <h1>Shopping made easy</h1>
        <p>Mobiles, fashion, books and more in one place.</p>
      </section>

      {visibleProducts.length === 0 && <p className="message">No products found.</p>}
      <section className="grid">
        {visibleProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </section>
    </>
  )
}

export default HomePage
