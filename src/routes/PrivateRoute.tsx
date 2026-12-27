import { Navigate, Outlet } from 'react-router'
import { useAppSelector } from '../app/hooks'
import { ROUTE_PATHS } from './routePaths'

export function PrivateRoute() {
  const currentUser = useAppSelector((state) => state.auth.currentUser)

  if (currentUser === null) {
    return <Navigate to={ROUTE_PATHS.signIn} replace />
  }

  return <Outlet />
}
