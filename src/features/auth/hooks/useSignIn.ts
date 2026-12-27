import type { UseFormSetError } from 'react-hook-form'
import { useNavigate } from 'react-router'
import { useAppDispatch, useAppSelector } from '../../../app/hooks'
import { setCurrentUser } from '../authSlice'
import type { SignInFormValues } from '../auth.schema'

export function useSignIn(
  setError: UseFormSetError<SignInFormValues>,
) {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const registeredUsers = useAppSelector(
    (state) => state.auth.registeredUsers,
  )

  function signIn(values: SignInFormValues) {
    const email = values.email.toLowerCase()
    const matchedUser = registeredUsers.find(
      (user) =>
        user.email.toLowerCase() === email &&
        user.password === values.password,
    )

    if (matchedUser === undefined) {
      setError('root', {
        type: 'manual',
        message: 'Email or password is incorrect.',
      })
      return
    }

    dispatch(
      setCurrentUser({
        id: matchedUser.id,
        name: matchedUser.name,
        email: matchedUser.email,
      }),
    )
    navigate('/products', { replace: true })
  }

  return signIn
}
