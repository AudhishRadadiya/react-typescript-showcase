import { zodResolver } from '@hookform/resolvers/zod'
import { Button, Paper, Stack, TextField, Typography } from '@mui/material'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router'
import { ROUTE_PATHS } from '../../../routes/routePaths'
import { signUpSchema, type SignUpFormValues } from '../auth.schema'
import { useSignUp } from '../hooks/useSignUp'

export function SignUpPage() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
    },
  })
  const signUp = useSignUp(setError)

  return (
    <Paper
      component="main"
      elevation={0}
      sx={{ maxWidth: 440, mx: 'auto', my: { xs: 5, sm: 10 }, p: 4 }}
    >
      <Stack spacing={2.5}>
        <div>
          <Typography variant="h4" sx={{ fontWeight: 700 }}>
            Create an account
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 1 }}>
            Sign up to manage your products.
          </Typography>
        </div>
        <Stack
          component="form"
          spacing={2}
          noValidate
          onSubmit={handleSubmit(signUp)}
        >
          <TextField
            label="Name"
            autoComplete="name"
            fullWidth
            error={errors.name !== undefined}
            helperText={errors.name?.message}
            {...register('name')}
          />
          <TextField
            label="Email"
            type="email"
            autoComplete="email"
            fullWidth
            error={errors.email !== undefined}
            helperText={errors.email?.message}
            {...register('email')}
          />
          <TextField
            label="Password"
            type="password"
            autoComplete="new-password"
            fullWidth
            error={errors.password !== undefined}
            helperText={errors.password?.message}
            {...register('password')}
          />
          <Button type="submit" variant="contained" disabled={isSubmitting}>
            Create account
          </Button>
        </Stack>
        <Typography color="text.secondary" align="center">
          Already registered?{' '}
          <Link to={ROUTE_PATHS.signIn} style={{ color: '#3157d5' }}>
            Sign in
          </Link>
        </Typography>
      </Stack>
    </Paper>
  )
}
