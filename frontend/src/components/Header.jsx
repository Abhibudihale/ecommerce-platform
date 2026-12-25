import { Link, useNavigate, useSearchParams } from 'react-router'

function Header({ cartCount, user, logout }) {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const search = searchParams.get('search') || ''

  function handleSubmit(event) {
    event.preventDefault() // stop the browser from reloading the page
    const text = new FormData(event.target).get('search').trim()
    navigate('/?search=' + encodeURIComponent(text))
  }

  return (
    <header className="header">
      <Link to="/" className="logo">ShopEasy</Link>
      <form className="search" onSubmit={handleSubmit}>
        {/* key makes the box show the new text when the URL changes */}
        <input
          key={search}
          type="search"
          name="search"
          defaultValue={search}
          placeholder="Search for products"
          aria-label="Search for products"
        />
        <button type="submit">Search</button>
      </form>
      <Link to="/orders">Orders</Link>
      <Link to="/cart" className="cart-link">🛒 Cart ({cartCount})</Link>
      {user ? (
        <div className="account">
          <span className="account-name">{user.name}</span>
          <button type="button" onClick={logout}>Logout</button>
        </div>
      ) : (
        <Link to="/login">Login</Link>
      )}
    </header>
  )
}

export default Header
