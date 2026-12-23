import $ from 'jquery'

// When the backend is ready, change this to its address, such as '/api/products'.
const PRODUCTS_URL = '/products.json'

export function getProducts() {
  return $.ajax({ url: PRODUCTS_URL, method: 'GET', dataType: 'json' })
}
