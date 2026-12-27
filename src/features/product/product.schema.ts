import { z } from 'zod'

export const productSchema = z.object({
  id: z.number(),
  title: z.string(),
  price: z.number(),
  description: z.string(),
  category: z.string(),
  image: z.string().url(),
})

export const productsResponseSchema = z.array(productSchema)
export const categoriesResponseSchema = z.array(z.string())

export const productInputSchema = z.object({
  title: z.string().trim().min(1, 'Title is required.'),
  price: z.number().positive('Price must be greater than zero.'),
  description: z.string().trim().min(1, 'Description is required.'),
  category: z.string().min(1, 'Choose a category.'),
  image: z.string().url('Enter a valid image URL.'),
})
