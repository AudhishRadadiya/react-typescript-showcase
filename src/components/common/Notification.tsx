import { Alert, Snackbar } from '@mui/material'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { removeNotification } from '../../app/notificationSlice'

export function Notification() {
  const dispatch = useAppDispatch()
  const notification = useAppSelector(
    (state) => state.notifications.items[0],
  )

  function closeNotification() {
    if (notification !== undefined) {
      dispatch(removeNotification(notification.id))
    }
  }

  return (
    <Snackbar
      key={notification?.id}
      open={notification !== undefined}
      autoHideDuration={5000}
      onClose={closeNotification}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
    >
      {notification === undefined ? (
        <span />
      ) : (
        <Alert
          onClose={closeNotification}
          severity={notification.severity}
          variant="filled"
          sx={{ width: '100%' }}
        >
          {notification.message}
        </Alert>
      )}
    </Snackbar>
  )
}
