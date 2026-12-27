import { useMutation } from '@tanstack/react-query'
import { useAppDispatch } from '../../../app/hooks'
import { removeProduct } from '../api/productApi'
import { deleteProduct } from '../productSlice'

export function useDeleteProduct() {
  const dispatch = useAppDispatch()

  return useMutation({
    mutationFn: removeProduct,
    meta: {
      successMessage: 'Product deleted.',
    },
    onSuccess: (_response, productId) => {
      dispatch(deleteProduct(productId))
    },
  })
}
