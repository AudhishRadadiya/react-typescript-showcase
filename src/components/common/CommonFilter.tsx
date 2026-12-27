import { useEffect, useMemo } from 'react'
import { debounce } from 'lodash'
import { Stack } from '@mui/material'
import { useForm, useWatch } from 'react-hook-form'
import { FormAutocomplete } from './FormAutocomplete'
import { FormTextField } from './FormTextField'
import type { SelectOption } from '../../types/common.types'

type FilterFormValues = {
  search: string
}

type CommonFilterProps = {
  searchValue: string
  categoryValue: string
  categories: SelectOption[]
  onSearchChange: (search: string) => void
  onCategoryChange: (category: string) => void
}

export function CommonFilter({
  searchValue,
  categoryValue,
  categories,
  onSearchChange,
  onCategoryChange,
}: CommonFilterProps) {
  const { control, register, setValue } = useForm<FilterFormValues>({
    defaultValues: {
      search: searchValue,
    },
  })
  const currentSearch = useWatch({ control, name: 'search' })
  const debouncedSearchChange = useMemo(
    () => debounce(onSearchChange, 400),
    [onSearchChange],
  )

  useEffect(() => {
    setValue('search', searchValue)
  }, [searchValue, setValue])

  useEffect(() => {
    if (currentSearch !== searchValue) {
      debouncedSearchChange(currentSearch)
    }

    return () => debouncedSearchChange.cancel()
  }, [currentSearch, debouncedSearchChange, searchValue])

  const selectedCategory =
    categories.find((category) => category.value === categoryValue) ?? null

  return (
    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
      <FormTextField
        label="Search products"
        placeholder="Search by title"
        {...register('search')}
      />
      <FormAutocomplete
        label="Category"
        options={categories}
        value={selectedCategory}
        onChange={(option) => onCategoryChange(option?.value ?? '')}
      />
    </Stack>
  )
}
