import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type {
  Product,
  ProductFilters,
  ProductPatch,
} from './product.types'
import { PRODUCT_INITIAL_STATE } from './product.constants'

const productSlice = createSlice({
  name: 'product',
  initialState: PRODUCT_INITIAL_STATE,
  reducers: {
    addProduct(state, action: PayloadAction<Product>) {
      state.addedProducts.unshift(action.payload)
    },
    updateProduct(
      state,
      action: PayloadAction<{ id: number; changes: ProductPatch }>,
    ) {
      const existingChanges = state.updatedProducts[action.payload.id] ?? {}
      state.updatedProducts[action.payload.id] = {
        ...existingChanges,
        ...action.payload.changes,
      }
    },
    deleteProduct(state, action: PayloadAction<number>) {
      state.addedProducts = state.addedProducts.filter(
        (product) => product.id !== action.payload,
      )
      state.deletedIds = Array.from(new Set([...state.deletedIds, action.payload]))
    },
    setProductFilters(state, action: PayloadAction<ProductFilters>) {
      state.filters = action.payload
    },
    setProductSearch(state, action: PayloadAction<string>) {
      state.filters.search = action.payload
      state.filters.page = 0
    },
    setProductCategory(state, action: PayloadAction<string>) {
      state.filters.category = action.payload
      state.filters.page = 0
    },
    setProductPage(state, action: PayloadAction<number>) {
      state.filters.page = action.payload
    },
    setProductRowsPerPage(state, action: PayloadAction<number>) {
      state.filters.rowsPerPage = action.payload
      state.filters.page = 0
    },
  },
})

export const {
  addProduct,
  updateProduct,
  deleteProduct,
  setProductFilters,
  setProductSearch,
  setProductCategory,
  setProductPage,
  setProductRowsPerPage,
} = productSlice.actions
export const productReducer = productSlice.reducer
