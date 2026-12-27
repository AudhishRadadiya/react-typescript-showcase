import { zodResolver } from '@hookform/resolvers/zod'
import { Box, Stack } from '@mui/material'
import { useImperativeHandle, type Ref } from 'react'
import { Controller, useForm, type SubmitHandler } from 'react-hook-form'
import { FormAutocomplete } from '../../../components/common/FormAutocomplete'
import { FormTextField } from '../../../components/common/FormTextField'
import type { SelectOption } from '../../../types/common.types'
import { productInputSchema } from '../product.schema'
import type { ProductInput } from '../product.types'

export type ProductFormHandle = {
  submit: () => void
  reset: () => void
}

type ProductFormProps = {
  ref: Ref<ProductFormHandle>
  defaultValues: ProductInput
  categories: string[]
  onSubmit: SubmitHandler<ProductInput>
}

export function ProductForm({
  ref,
  defaultValues,
  categories,
  onSubmit,
}: ProductFormProps) {
  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProductInput>({
    resolver: zodResolver(productInputSchema),
    defaultValues,
  })

  useImperativeHandle(
    ref,
    () => ({
      submit: () => {
        void handleSubmit(onSubmit)()
      },
      reset: () => reset(defaultValues),
    }),
    [defaultValues, handleSubmit, onSubmit, reset],
  )

  const allCategories = categories.includes(defaultValues.category)
    ? categories
    : [defaultValues.category, ...categories].filter(
        (category) => category.length > 0,
      )
  const categoryOptions: SelectOption[] = allCategories.map((category) => ({
    label: category,
    value: category,
  }))

  return (
    <Box component="form" noValidate onSubmit={handleSubmit(onSubmit)}>
      <Stack spacing={2} sx={{ pt: 1 }}>
        <FormTextField
          label="Title"
          error={errors.title !== undefined}
          helperText={errors.title?.message}
          {...register('title')}
        />
        <Controller
          name="price"
          control={control}
          render={({ field, fieldState }) => (
            <FormTextField
              {...field}
              label="Price"
              type="number"
              error={fieldState.error !== undefined}
              helperText={fieldState.error?.message}
              onChange={(event) => field.onChange(Number(event.target.value))}
            />
          )}
        />
        <FormTextField
          label="Description"
          multiline
          minRows={3}
          error={errors.description !== undefined}
          helperText={errors.description?.message}
          {...register('description')}
        />
        <Controller
          name="category"
          control={control}
          render={({ field, fieldState }) => (
            <FormAutocomplete
              label="Category"
              options={categoryOptions}
              value={
                categoryOptions.find(
                  (option) => option.value === field.value,
                ) ?? null
              }
              onChange={(option) => field.onChange(option?.value ?? '')}
              error={fieldState.error !== undefined}
              helperText={fieldState.error?.message}
            />
          )}
        />
        <FormTextField
          label="Image URL"
          type="url"
          error={errors.image !== undefined}
          helperText={errors.image?.message}
          {...register('image')}
        />
      </Stack>
    </Box>
  )
}
