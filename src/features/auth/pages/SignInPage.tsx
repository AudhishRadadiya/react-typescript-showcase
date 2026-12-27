import { zodResolver } from '@hookform/resolvers/zod'
import { Alert, Button, Paper, Stack, TextField, Typography } from '@mui/material'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router'
import { ROUTE_PATHS } from '../../../routes/routePaths'
import { signInSchema, type SignInFormValues } from '../auth.schema'
import { useSignIn } from '../hooks/useSignIn'

export function SignInPage() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<SignInFormValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  })
  const signIn = useSignIn(setError)

  return (
    <Paper
      component="main"
      elevation={0}
      sx={{ maxWidth: 440, mx: 'auto', my: { xs: 5, sm: 10 }, p: 4 }}
    >
      <Stack spacing={2.5}>
        <div>
          <Typography variant="h4" sx={{ fontWeight: 700 }}>
            Welcome back
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 1 }}>
            Sign in to continue to your products.
          </Typography>
        </div>
        <Stack
          component="form"
          spacing={2}
          noValidate
          onSubmit={handleSubmit(signIn)}
        >
          {errors.root?.message && (
            <Alert severity="error">{errors.root.message}</Alert>
          )}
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
            autoComplete="current-password"
            fullWidth
            error={errors.password !== undefined}
            helperText={errors.password?.message}
            {...register('password')}
          />
          <Button type="submit" variant="contained" disabled={isSubmitting}>
            Sign in
          </Button>
        </Stack>
        <Typography color="text.secondary" align="center">
          Need an account?{' '}
          <Link to={ROUTE_PATHS.signUp} style={{ color: '#3157d5' }}>
            Sign up
          </Link>
        </Typography>
      </Stack>
    </Paper>
  )
}
