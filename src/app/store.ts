import {
  combineReducers,
  configureStore,
} from '@reduxjs/toolkit'
import {
  FLUSH,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
  REHYDRATE,
  persistReducer,
  persistStore,
} from 'redux-persist'
import { notificationReducer } from './notificationSlice'
import { authReducer } from '../features/auth/authSlice'
import { productReducer } from '../features/product/productSlice'

const storage = {
  getItem(key: string): Promise<string | null> {
    return Promise.resolve(window.localStorage.getItem(key))
  },
  setItem(key: string, value: string): Promise<void> {
    return Promise.resolve(window.localStorage.setItem(key, value))
  },
  removeItem(key: string): Promise<void> {
    return Promise.resolve(window.localStorage.removeItem(key))
  },
}

const rootReducer = combineReducers({
  auth: authReducer,
  product: productReducer,
  notifications: notificationReducer,
})

export type RootState = ReturnType<typeof rootReducer>

const persistedReducer = persistReducer<RootState>(
  {
    key: 'product-management',
    storage,
    whitelist: ['auth', 'product'],
  },
  rootReducer,
)

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
})

export const persistor = persistStore(store)
export type AppDispatch = typeof store.dispatch
