import type { AuthState } from './auth.types'

export const AUTH_INITIAL_STATE: AuthState = {
  registeredUsers: [],
  currentUser: null,
}
