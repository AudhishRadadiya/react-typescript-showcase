import { useMutation } from '@tanstack/react-query'
import { useAppDispatch } from '../../../app/hooks'
import { addProduct } from '../productSlice'
import { createProduct } from '../api/productApi'
import type { Product, ProductInput } from '../product.types'

let lastLocalProductId = 0

function createLocalProductId(): number {
  lastLocalProductId = Math.max(Date.now(), lastLocalProductId + 1)
  return lastLocalProductId
}

export function useAddProduct() {
  const dispatch = useAppDispatch()

  return useMutation({
    mutationFn: createProduct,
    meta: {
      successMessage: 'Product added.',
    },
    onSuccess: (_response, productInput: ProductInput) => {
      const product: Product = {
        ...productInput,
        id: createLocalProductId(),
      }

      dispatch(addProduct(product))
    },
  })
}
