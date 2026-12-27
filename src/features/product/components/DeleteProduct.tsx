import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined'
import { IconButton } from '@mui/material'
import { useState } from 'react'
import { ConfirmDialog } from '../../../components/common/ConfirmDialog'
import { useDeleteProduct } from '../hooks/useDeleteProduct'
import type { Product } from '../product.types'

type DeleteProductProps = {
  product: Product
}

export function DeleteProduct({ product }: DeleteProductProps) {
  const [isOpen, setIsOpen] = useState(false)
  const deleteMutation = useDeleteProduct()

  function confirmDelete() {
    deleteMutation.mutate(product.id, {
      onSuccess: () => setIsOpen(false),
    })
  }

  function closeDialog() {
    if (!deleteMutation.isPending) {
      setIsOpen(false)
    }
  }

  return (
    <>
      <IconButton
        aria-label={`Delete ${product.title}`}
        onClick={() => setIsOpen(true)}
        size="small"
        color="error"
        disabled={deleteMutation.isPending}
      >
        <DeleteOutlineOutlinedIcon fontSize="small" />
      </IconButton>
      <ConfirmDialog
        open={isOpen}
        title="Delete product"
        message={`Delete "${product.title}"? This action cannot be undone.`}
        confirmLabel="Delete"
        loading={deleteMutation.isPending}
        onCancel={closeDialog}
        onConfirm={confirmDelete}
      />
    </>
  )
}
