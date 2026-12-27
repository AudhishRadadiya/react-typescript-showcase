import { axiosInstance } from '../../../api/axiosInstance'
import {
  categoriesResponseSchema,
  productsResponseSchema,
} from '../product.schema'
import type { Product, ProductInput } from '../product.types'

export async function fetchProducts(): Promise<Product[]> {
  const response = await axiosInstance.get<unknown>('/products')
  return productsResponseSchema.parse(response.data)
}

export async function fetchCategories(): Promise<string[]> {
  const response = await axiosInstance.get<unknown>('/products/categories')
  return categoriesResponseSchema.parse(response.data)
}

export async function createProduct(product: ProductInput): Promise<void> {
  await axiosInstance.post('/products', product)
}

export async function replaceProduct(
  id: number,
  product: ProductInput,
): Promise<void> {
  await axiosInstance.put(`/products/${id}`, product)
}

export async function removeProduct(id: number): Promise<void> {
  await axiosInstance.delete(`/products/${id}`)
}
