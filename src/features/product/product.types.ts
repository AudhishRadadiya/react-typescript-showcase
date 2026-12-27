export type Product = {
  id: number
  title: string
  price: number
  description: string
  category: string
  image: string
}

export type ProductInput = Omit<Product, 'id'>
export type ProductPatch = Partial<ProductInput>

export type ProductFilters = {
  search: string
  category: string
  page: number
  rowsPerPage: number
}

export type ProductState = {
  addedProducts: Product[]
  updatedProducts: Record<number, ProductPatch>
  deletedIds: number[]
  filters: ProductFilters
}
