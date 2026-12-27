import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { useAppSelector } from '../app/hooks'
import { SignInPage } from '../features/auth/pages/SignInPage'
import { SignUpPage } from '../features/auth/pages/SignUpPage'
import { ProductsPage } from '../features/product/pages/ProductsPage'
import { PrivateRoute } from './PrivateRoute'
import { PublicRoute } from './PublicRoute'
import { ROUTE_PATHS } from './routePaths'

export function AppRoutes() {
  const currentUser = useAppSelector((state) => state.auth.currentUser)
  const fallbackPath =
    currentUser === null ? ROUTE_PATHS.signIn : ROUTE_PATHS.products

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicRoute />}>
          <Route path={ROUTE_PATHS.signUp} element={<SignUpPage />} />
          <Route path={ROUTE_PATHS.signIn} element={<SignInPage />} />
        </Route>
        <Route element={<PrivateRoute />}>
          <Route path={ROUTE_PATHS.products} element={<ProductsPage />} />
        </Route>
        <Route path="*" element={<Navigate to={fallbackPath} replace />} />
      </Routes>
    </BrowserRouter>
  )
}
