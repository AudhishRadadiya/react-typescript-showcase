import { Stack, Typography } from '@mui/material'
import {
  CommonTable,
  type CommonTableColumn,
} from '../../../components/common/CommonTable'
import { DeleteProduct } from './DeleteProduct'
import { UpdateProduct } from './UpdateProduct'
import type { Product } from '../product.types'

type ProductTableProps = {
  products: Product[]
}

export function ProductTable({ products }: ProductTableProps) {
  const columns: CommonTableColumn<Product>[] = [
    {
      id: 'image',
      label: 'Image',
      render: (product) => (
        <img
          src={product.image}
          alt=""
          width={48}
          height={48}
          style={{ objectFit: 'contain' }}
        />
      ),
    },
    {
      id: 'title',
      label: 'Title',
      render: (product) => (
        <Typography
          variant="body2"
          sx={{
            maxWidth: 240,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
          title={product.title}
        >
          {product.title}
        </Typography>
      ),
    },
    {
      id: 'category',
      label: 'Category',
      render: (product) => product.category,
    },
    {
      id: 'price',
      label: 'Price',
      align: 'right',
      render: (product) => `$${product.price.toFixed(2)}`,
    },
    {
      id: 'description',
      label: 'Description',
      render: (product) => (
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            maxWidth: 300,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
          title={product.description}
        >
          {product.description}
        </Typography>
      ),
    },
    {
      id: 'actions',
      label: 'Actions',
      align: 'right',
      render: (product) => (
        <Stack direction="row" sx={{ justifyContent: 'flex-end' }}>
          <UpdateProduct product={product} />
          <DeleteProduct product={product} />
        </Stack>
      ),
    },
  ]

  return (
    <CommonTable
      columns={columns}
      rows={products}
      getRowId={(product) => product.id}
    />
  )
}
