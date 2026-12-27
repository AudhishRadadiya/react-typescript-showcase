import { useCallback } from 'react'
import {
  Alert,
  AppBar,
  Box,
  Button,
  Stack,
  Toolbar,
  Typography,
} from '@mui/material'
import { CommonFilter } from '../../../components/common/CommonFilter'
import { CommonPagination } from '../../../components/common/CommonPagination'
import { Loader } from '../../../components/common/Loader'
import { useAppDispatch, useAppSelector } from '../../../app/hooks'
import { COMMON_CONSTANTS } from '../../../constants/common.constants'
import { useLogout } from '../../auth/hooks/useLogout'
import { AddProduct } from '../components/AddProduct'
import { ProductTable } from '../components/ProductTable'
import { useCategories } from '../hooks/useCategories'
import { useVisibleProducts } from '../hooks/useVisibleProducts'
import {
  setProductCategory,
  setProductPage,
  setProductRowsPerPage,
  setProductSearch,
} from '../productSlice'

export function ProductsPage() {
  const dispatch = useAppDispatch()
  const currentUser = useAppSelector((state) => state.auth.currentUser)
  const logout = useLogout()
  const { products, totalCount, filters, isLoading, error, retry } =
    useVisibleProducts()
  const categoriesQuery = useCategories()

  const handleSearchChange = useCallback(
    (search: string) => dispatch(setProductSearch(search)),
    [dispatch],
  )

  const handleCategoryChange = useCallback(
    (category: string) => dispatch(setProductCategory(category)),
    [dispatch],
  )

  const categoryOptions = [
    { label: 'All categories', value: '' },
    ...(categoriesQuery.data ?? []).map((category) => ({
      label: category,
      value: category,
    })),
  ]

  return (
    <Box sx={{ minHeight: '100vh' }}>
      <AppBar position="static" color="inherit" elevation={0}>
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            {COMMON_CONSTANTS.appName}
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Typography color="text.secondary">{currentUser?.name}</Typography>
            <Button onClick={logout}>Logout</Button>
          </Box>
        </Toolbar>
      </AppBar>

      <Box component="main" sx={{ maxWidth: 1200, mx: 'auto', px: 3, py: 5 }}>
        <Stack spacing={3}>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2}
            sx={{
              justifyContent: 'space-between',
              alignItems: { xs: 'stretch', sm: 'center' },
            }}
          >
            <div>
              <Typography variant="h5" sx={{ fontWeight: 700 }}>
                Products
              </Typography>
              <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                Browse and manage your product catalog.
              </Typography>
            </div>
            <AddProduct />
          </Stack>

          <CommonFilter
            searchValue={filters.search}
            categoryValue={filters.category}
            categories={categoryOptions}
            onSearchChange={handleSearchChange}
            onCategoryChange={handleCategoryChange}
          />

          {isLoading ? (
            <Loader label="Loading products" />
          ) : error !== null ? (
            <Alert
              severity="error"
              action={
                <Button color="inherit" onClick={() => void retry()}>
                  Retry
                </Button>
              }
            >
              {error.message}
            </Alert>
          ) : totalCount === 0 ? (
            <Alert severity="info">
              {filters.search.length > 0 || filters.category.length > 0
                ? 'No products match these filters.'
                : 'No products are available.'}
            </Alert>
          ) : (
            <>
              <ProductTable products={products} />
              <CommonPagination
                count={totalCount}
                page={filters.page}
                rowsPerPage={filters.rowsPerPage}
                rowsPerPageOptions={COMMON_CONSTANTS.rowsPerPageOptions}
                onPageChange={(page) => dispatch(setProductPage(page))}
                onRowsPerPageChange={(rowsPerPage) =>
                  dispatch(setProductRowsPerPage(rowsPerPage))
                }
              />
            </>
          )}
        </Stack>
      </Box>

    </Box>
  )
}
