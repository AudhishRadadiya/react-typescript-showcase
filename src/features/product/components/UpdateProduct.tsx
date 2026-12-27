import EditOutlinedIcon from '@mui/icons-material/EditOutlined'
import { Button, IconButton, Stack } from '@mui/material'
import { useRef, useState } from 'react'
import { CommonButton } from '../../../components/common/CommonButton'
import { CommonDialog } from '../../../components/common/CommonDialog'
import { useCategories } from '../hooks/useCategories'
import { useUpdateProduct } from '../hooks/useUpdateProduct'
import type { Product, ProductInput } from '../product.types'
import { ProductForm, type ProductFormHandle } from './ProductForm'

type UpdateProductProps = {
  product: Product
}

export function UpdateProduct({ product }: UpdateProductProps) {
  const [isOpen, setIsOpen] = useState(false)
  const formRef = useRef<ProductFormHandle>(null)
  const categoriesQuery = useCategories()
  const updateMutation = useUpdateProduct()
  const defaultValues: ProductInput = {
    title: product.title,
    price: product.price,
    description: product.description,
    category: product.category,
    image: product.image,
  }

  function closeDialog() {
    if (!updateMutation.isPending) {
      formRef.current?.reset()
      setIsOpen(false)
    }
  }

  function submitProduct(values: ProductInput) {
    updateMutation.mutate(
      { id: product.id, product: values },
      {
        onSuccess: () => {
          formRef.current?.reset()
          setIsOpen(false)
        },
      },
    )
  }

  return (
    <>
      <IconButton
        aria-label={`Edit ${product.title}`}
        onClick={() => setIsOpen(true)}
        size="small"
        disabled={updateMutation.isPending}
      >
        <EditOutlinedIcon fontSize="small" />
      </IconButton>
      <CommonDialog
        open={isOpen}
        title="Edit product"
        onClose={closeDialog}
        actions={
          <Stack direction="row" spacing={1}>
            <Button onClick={closeDialog} disabled={updateMutation.isPending}>
              Cancel
            </Button>
            <CommonButton
              variant="contained"
              disabled={updateMutation.isPending}
              onClick={() => formRef.current?.submit()}
            >
              Save changes
            </CommonButton>
          </Stack>
        }
      >
        {isOpen && (
          <ProductForm
            ref={formRef}
            defaultValues={defaultValues}
            categories={categoriesQuery.data ?? []}
            onSubmit={submitProduct}
          />
        )}
      </CommonDialog>
    </>
  )
}
