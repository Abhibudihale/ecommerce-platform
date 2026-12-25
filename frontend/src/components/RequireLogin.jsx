import { Navigate, useLocation } from 'react-router'

// Shows the page only when logged in. Otherwise goes to the login page,
// which uses "from" to come back here afterwards.
function RequireLogin({ user, children }) {
  const location = useLocation()

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return children
}

export default RequireLogin
