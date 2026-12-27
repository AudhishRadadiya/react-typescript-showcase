import { useQuery } from '@tanstack/react-query'
import { fetchCategories } from '../api/productApi'
import { PRODUCT_QUERY_KEYS } from '../product.constants'

export function useCategories() {
  return useQuery({
    queryKey: PRODUCT_QUERY_KEYS.categories,
    queryFn: fetchCategories,
  })
}
