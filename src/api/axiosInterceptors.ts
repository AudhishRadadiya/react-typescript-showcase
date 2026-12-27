import axios, { type AxiosError } from 'axios'
import { axiosInstance } from './axiosInstance'

function getResponseMessage(data: unknown): string | null {
  if (typeof data === 'string' && data.length > 0) {
    return data
  }

  if (
    typeof data === 'object' &&
    data !== null &&
    'message' in data &&
    typeof data.message === 'string'
  ) {
    return data.message
  }

  if (
    typeof data === 'object' &&
    data !== null &&
    'error' in data &&
    typeof data.error === 'string'
  ) {
    return data.error
  }

  return null
}

function getReadableError(error: unknown): Error {
  if (axios.isAxiosError(error)) {
    const axiosError: AxiosError<unknown> = error
    const responseData: unknown = axiosError.response?.data
    const responseMessage = getResponseMessage(responseData)

    if (responseMessage !== null) {
      return new Error(responseMessage)
    }

    if (axiosError.response === undefined) {
      return new Error('Unable to reach the product service. Check your connection.')
    }

    return new Error(axiosError.message)
  }

  if (error instanceof Error && error.message.length > 0) {
    return new Error(error.message)
  }

  return new Error('An unexpected error occurred.')
}

let interceptorsRegistered = false

export function registerAxiosInterceptors(
  getDemoToken: () => string | null,
) {
  if (interceptorsRegistered) {
    return
  }

  axiosInstance.interceptors.request.use((config) => {
    config.headers.set('Accept', 'application/json')
    config.headers.set('Content-Type', 'application/json')

    const token = getDemoToken()

    if (token !== null) {
      config.headers.set('Authorization', `Bearer ${token}`)
    }

    return config
  })

  axiosInstance.interceptors.response.use(
    (response) => response,
    (error: unknown) => Promise.reject(getReadableError(error)),
  )

  interceptorsRegistered = true
}
