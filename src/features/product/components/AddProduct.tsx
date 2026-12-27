import { useRef, useState } from 'react'
import { Button, Stack } from '@mui/material'
import { CommonButton } from '../../../components/common/CommonButton'
import { CommonDialog } from '../../../components/common/CommonDialog'
import { useCategories } from '../hooks/useCategories'
import { useAddProduct } from '../hooks/useAddProduct'
import { EMPTY_PRODUCT_INPUT } from '../product.constants'
import type { ProductInput } from '../product.types'
import { ProductForm, type ProductFormHandle } from './ProductForm'

export function AddProduct() {
  const [isOpen, setIsOpen] = useState(false)
  const formRef = useRef<ProductFormHandle>(null)
  const categoriesQuery = useCategories()
  const addMutation = useAddProduct()

  function closeDialog() {
    if (!addMutation.isPending) {
      formRef.current?.reset()
      setIsOpen(false)
    }
  }

  function submitProduct(values: ProductInput) {
    addMutation.mutate(values, {
      onSuccess: () => {
        formRef.current?.reset()
        setIsOpen(false)
      },
    })
  }

  return (
    <>
      <CommonButton
        variant="contained"
        disabled={addMutation.isPending}
        onClick={() => setIsOpen(true)}
      >
        Add Product
      </CommonButton>
      <CommonDialog
        open={isOpen}
        title="Add product"
        onClose={closeDialog}
        actions={
          <Stack direction="row" spacing={1}>
            <Button onClick={closeDialog} disabled={addMutation.isPending}>
              Cancel
            </Button>
            <CommonButton
              variant="contained"
              disabled={addMutation.isPending}
              onClick={() => formRef.current?.submit()}
            >
              Add product
            </CommonButton>
          </Stack>
        }
      >
        {isOpen && (
          <ProductForm
            ref={formRef}
            defaultValues={EMPTY_PRODUCT_INPUT}
            categories={categoriesQuery.data ?? []}
            onSubmit={submitProduct}
          />
        )}
      </CommonDialog>
    </>
  )
}
