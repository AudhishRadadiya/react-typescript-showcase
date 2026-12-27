import { useAppDispatch } from '../../../app/hooks'
import { clearCurrentUser } from '../authSlice'

export function useLogout() {
  const dispatch = useAppDispatch()

  return function logout() {
    dispatch(clearCurrentUser())
  }
}
