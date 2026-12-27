import { useQuery } from '@tanstack/react-query'
import { fetchProducts } from '../api/productApi'
import { PRODUCT_QUERY_KEYS } from '../product.constants'

export function useProducts() {
  return useQuery({
    queryKey: PRODUCT_QUERY_KEYS.products,
    queryFn: fetchProducts,
  })
}
