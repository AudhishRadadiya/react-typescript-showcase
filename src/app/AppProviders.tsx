import type { ReactNode } from 'react'
import { CssBaseline, ThemeProvider } from '@mui/material'
import { QueryClientProvider } from '@tanstack/react-query'
import { Provider } from 'react-redux'
import { PersistGate } from 'redux-persist/integration/react'
import { Notification } from '../components/common/Notification'
import { registerAxiosInterceptors } from '../api/axiosInterceptors'
import { queryClient } from '../api/queryClient'
import { persistor, store } from './store'
import { appTheme } from './theme'

registerAxiosInterceptors(() =>
  store.getState().auth.currentUser === null
    ? null
    : 'demo-product-management-token',
)

type AppProvidersProps = {
  children: ReactNode
}

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <QueryClientProvider client={queryClient}>
          <ThemeProvider theme={appTheme}>
            <CssBaseline />
            {children}
            <Notification />
          </ThemeProvider>
        </QueryClientProvider>
      </PersistGate>
    </Provider>
  )
}
