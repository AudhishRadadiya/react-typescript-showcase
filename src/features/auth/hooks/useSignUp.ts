import type { UseFormSetError } from 'react-hook-form'
import { useNavigate } from 'react-router'
import { useAppDispatch, useAppSelector } from '../../../app/hooks'
import { registerUser } from '../authSlice'
import type { SignUpFormValues } from '../auth.schema'

export function useSignUp(
  setError: UseFormSetError<SignUpFormValues>,
) {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const registeredUsers = useAppSelector(
    (state) => state.auth.registeredUsers,
  )

  function signUp(values: SignUpFormValues) {
    const email = values.email.toLowerCase()
    const emailAlreadyRegistered = registeredUsers.some(
      (user) => user.email.toLowerCase() === email,
    )

    if (emailAlreadyRegistered) {
      setError('email', {
        type: 'manual',
        message: 'An account with this email already exists.',
      })
      return
    }

    dispatch(
      registerUser({
        id: crypto.randomUUID(),
        name: values.name.trim(),
        email,
        password: values.password,
      }),
    )
    navigate('/products', { replace: true })
  }

  return signUp
}
