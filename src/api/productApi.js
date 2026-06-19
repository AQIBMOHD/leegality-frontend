const BASE_URL = 'https://dummyjson.com'

async function request(url) {
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }
  return response.json()
}

export async function fetchCategories() {
  return request(`${BASE_URL}/products/categories`)
}

export async function fetchProductsByCategory(slug) {
  const data = await request(`${BASE_URL}/products/category/${slug}?limit=0`)
  return data.products
}

export async function fetchAllProducts() {
  const data = await request(`${BASE_URL}/products?limit=0`)
  return data.products
}

export async function fetchProductById(id) {
  return request(`${BASE_URL}/products/${id}`)
}
