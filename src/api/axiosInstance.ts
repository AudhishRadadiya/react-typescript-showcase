import axios from 'axios'

const viteEnvironment: Record<string, unknown> = import.meta.env
const configuredBaseUrl = viteEnvironment['VITE_API_BASE_URL']

if (typeof configuredBaseUrl !== 'string' || configuredBaseUrl.length === 0) {
  throw new Error('VITE_API_BASE_URL must be set in the environment.')
}

export const axiosInstance = axios.create({
  baseURL: configuredBaseUrl,
})
