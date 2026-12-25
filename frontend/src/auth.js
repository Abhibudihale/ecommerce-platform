// TEMPORARY: accounts are kept in the browser until the backend is ready.
// Passwords are never saved here because localStorage is not safe for them,
// so login only checks that the email is registered. This is not real security.
// Both functions return promises, so they can become API calls later.

function loadUsers() {
  return JSON.parse(localStorage.getItem('users')) || []
}

function cleanEmail(email) {
  return email.trim().toLowerCase()
}

export async function register({ name, email }) {
  const users = loadUsers()
  const user = { name: name.trim(), email: cleanEmail(email) }

  if (users.some((item) => item.email === user.email)) {
    throw new Error('This email is already registered. Please log in.')
  }

  localStorage.setItem('users', JSON.stringify([...users, user]))
  return user
}

export async function login({ email }) {
  const user = loadUsers().find((item) => item.email === cleanEmail(email))

  if (!user) {
    throw new Error('No account found for this email. Please register.')
  }

  return user
}
