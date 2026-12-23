// Example: formatDate('2026-12-23T10:30:00.000Z') returns "23 Dec 2026"
export function formatDate(date) {
  return new Date(date).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}
