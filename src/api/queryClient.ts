import {
  MutationCache,
  QueryCache,
  QueryClient,
} from '@tanstack/react-query'
import { enqueueNotification } from '../app/notificationSlice'
import { store } from '../app/store'

function notifySuccess(
  meta: Record<string, unknown> | undefined,
) {
  const message = meta?.['successMessage']

  if (typeof message === 'string' && message.length > 0) {
    store.dispatch(
      enqueueNotification({
        message,
        severity: 'success',
      }),
    )
  }
}

function notifyError(error: unknown) {
  const message =
    error instanceof Error && error.message.length > 0
      ? error.message
      : 'An unexpected error occurred.'

  store.dispatch(
    enqueueNotification({
      message,
      severity: 'error',
    }),
  )
}

export const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: notifyError,
    onSuccess: (_data, query) => notifySuccess(query.meta),
  }),
  mutationCache: new MutationCache({
    onError: notifyError,
    onSuccess: (_data, _variables, _context, mutation) =>
      notifySuccess(mutation.meta),
  }),
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 0,
    },
  },
})
