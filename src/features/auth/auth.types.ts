export type RegisteredUser = {
  id: string
  name: string
  email: string
  password: string
}

export type CurrentUser = {
  id: string
  name: string
  email: string
}

export type AuthState = {
  registeredUsers: RegisteredUser[]
  currentUser: CurrentUser | null
}
