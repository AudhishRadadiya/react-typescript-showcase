import { Button, Stack, Typography } from '@mui/material'
import { CommonDialog } from './CommonDialog'

type ConfirmDialogProps = {
  open: boolean
  title: string
  message: string
  confirmLabel?: string
  loading?: boolean
  onCancel: () => void
  onConfirm: () => void
}

export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = 'Confirm',
  loading = false,
  onCancel,
  onConfirm,
}: ConfirmDialogProps) {
  return (
    <CommonDialog
      open={open}
      title={title}
      onClose={onCancel}
      actions={
        <Stack direction="row" spacing={1}>
          <Button onClick={onCancel} disabled={loading}>
            Cancel
          </Button>
          <Button
            color="error"
            variant="contained"
            onClick={onConfirm}
            disabled={loading}
          >
            {confirmLabel}
          </Button>
        </Stack>
      }
    >
      <Typography>{message}</Typography>
    </CommonDialog>
  )
}
