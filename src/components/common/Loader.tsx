import { Box, CircularProgress } from '@mui/material'

type LoaderProps = {
  label?: string
}

export function Loader({ label = 'Loading' }: LoaderProps) {
  return (
    <Box
      role="status"
      aria-label={label}
      sx={{ display: 'flex', justifyContent: 'center', py: 6 }}
    >
      <CircularProgress />
    </Box>
  )
}
