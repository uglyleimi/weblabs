import axios from 'axios';

const client = axios.create({
  baseURL: 'http://localhost:5000/api',
});

export async function getProducts(filters = {}) {

  const params = {};
  if (filters.search) params.search = filters.search;
  if (filters.category && filters.category !== 'all') params.category = filters.category;
  if (filters.minPrice !== '' && filters.minPrice !== undefined) params.minPrice = filters.minPrice;
  if (filters.maxPrice !== '' && filters.maxPrice !== undefined) params.maxPrice = filters.maxPrice;

  const response = await client.get('/products', { params });
  return response.data;
}

export async function getProduct(id) {
  const response = await client.get(`/products/${id}`);
  return response.data;
}

export async function getCategories() {
  const response = await client.get('/categories');
  return response.data;
}