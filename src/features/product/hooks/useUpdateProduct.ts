import { useMutation } from '@tanstack/react-query'
import { useAppDispatch } from '../../../app/hooks'
import { replaceProduct } from '../api/productApi'
import { updateProduct } from '../productSlice'
import type { ProductInput } from '../product.types'

type UpdateProductVariables = {
  id: number
  product: ProductInput
}

export function useUpdateProduct() {
  const dispatch = useAppDispatch()

  return useMutation({
    mutationFn: ({ id, product }: UpdateProductVariables) =>
      replaceProduct(id, product),
    meta: {
      successMessage: 'Product updated.',
    },
    onSuccess: (_response, variables) => {
      dispatch(
        updateProduct({
          id: variables.id,
          changes: variables.product,
        }),
      )
    },
  })
}
