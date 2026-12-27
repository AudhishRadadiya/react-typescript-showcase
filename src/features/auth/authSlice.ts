import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { CurrentUser, RegisteredUser } from './auth.types'
import { AUTH_INITIAL_STATE } from './auth.constants'

const authSlice = createSlice({
  name: 'auth',
  initialState: AUTH_INITIAL_STATE,
  reducers: {
    registerUser(state, action: PayloadAction<RegisteredUser>) {
      // Local password storage is for this demo only; production apps must use secure authentication.
      state.registeredUsers.push(action.payload)
      const { id, name, email } = action.payload
      state.currentUser = { id, name, email }
    },
    setCurrentUser(state, action: PayloadAction<CurrentUser>) {
      state.currentUser = action.payload
    },
    clearCurrentUser(state) {
      state.currentUser = null
    },
  },
})

export const { registerUser, setCurrentUser, clearCurrentUser } =
  authSlice.actions
export const authReducer = authSlice.reducer
