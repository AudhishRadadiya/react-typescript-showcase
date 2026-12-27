import { useEffect, useMemo } from 'react'
import { useAppDispatch, useAppSelector } from '../../../app/hooks'
import { setProductPage } from '../productSlice'
import { useProducts } from './useProducts'

export function useVisibleProducts() {
  const dispatch = useAppDispatch()
  const productState = useAppSelector((state) => state.product)
  const productsQuery = useProducts()
  const serverProducts = productsQuery.data

  const filteredProducts = useMemo(() => {
    const products = serverProducts ?? []
    const deletedIds = new Set(productState.deletedIds)
    const productsById = new Map(
      products.map((product) => [
        product.id,
        { ...product, ...productState.updatedProducts[product.id] },
      ]),
    )

    for (const product of productState.addedProducts) {
      productsById.set(product.id, {
        ...product,
        ...productState.updatedProducts[product.id],
      })
    }

    return Array.from(productsById.values())
      .filter((product) => !deletedIds.has(product.id))
      .filter((product) =>
        product.title
          .toLowerCase()
          .includes(productState.filters.search.trim().toLowerCase()),
      )
      .filter(
        (product) =>
          productState.filters.category === '' ||
          product.category === productState.filters.category,
      )
  }, [
    productState.addedProducts,
    productState.deletedIds,
    productState.filters.category,
    productState.filters.search,
    productState.updatedProducts,
    serverProducts,
  ])

  const lastPage = Math.max(
    0,
    Math.ceil(filteredProducts.length / productState.filters.rowsPerPage) - 1,
  )
  const currentPage = Math.min(productState.filters.page, lastPage)
  const startIndex = currentPage * productState.filters.rowsPerPage
  const visibleProducts = filteredProducts.slice(
    startIndex,
    startIndex + productState.filters.rowsPerPage,
  )

  useEffect(() => {
    if (currentPage !== productState.filters.page) {
      dispatch(setProductPage(currentPage))
    }
  }, [currentPage, dispatch, productState.filters.page])

  return {
    products: visibleProducts,
    totalCount: filteredProducts.length,
    filters: productState.filters,
    isLoading: productsQuery.isLoading,
    error: productsQuery.error,
    retry: productsQuery.refetch,
  }
}
