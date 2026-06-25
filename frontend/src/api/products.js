import api from './client'

export function fetchProducts(params) {
  return api.get('/products', { params })
}

export function createProduct(data) {
  return api.post('/products', data)
}

export function updateProduct(id, data) {
  return api.patch(`/products/${id}`, data)
}
