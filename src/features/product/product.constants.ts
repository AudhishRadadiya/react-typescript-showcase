import { COMMON_CONSTANTS } from '../../constants/common.constants'
import type { ProductInput, ProductState } from './product.types'

export const EMPTY_PRODUCT_INPUT: ProductInput = {
  title: '',
  price: 0,
  description: '',
  category: '',
  image: '',
}

export const PRODUCT_QUERY_KEYS: {
  products: string[]
  categories: string[]
} = {
  products: ['products'],
  categories: ['product-categories'],
}

export const PRODUCT_INITIAL_STATE: ProductState = {
  addedProducts: [],
  updatedProducts: {},
  deletedIds: [],
  filters: {
    search: '',
    category: '',
    page: 0,
    rowsPerPage: COMMON_CONSTANTS.defaultRowsPerPage,
  },
}
