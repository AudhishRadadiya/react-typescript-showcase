import type { ReactNode } from 'react'
import { Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material'

type CommonDialogProps = {
  open: boolean
  title: string
  children: ReactNode
  actions?: ReactNode
  onClose: () => void
}

export function CommonDialog({
  open,
  title,
  children,
  actions,
  onClose,
}: CommonDialogProps) {
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{title}</DialogTitle>
      <DialogContent>{children}</DialogContent>
      {actions !== undefined && <DialogActions>{actions}</DialogActions>}
    </Dialog>
  )
}
