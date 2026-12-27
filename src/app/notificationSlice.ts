import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export type NotificationSeverity = 'success' | 'error' | 'info' | 'warning'

export type AppNotification = {
  id: number
  message: string
  severity: NotificationSeverity
}

type NotificationState = {
  nextId: number
  items: AppNotification[]
}

const initialState: NotificationState = {
  nextId: 0,
  items: [],
}

const notificationSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    enqueueNotification(
      state,
      action: PayloadAction<Omit<AppNotification, 'id'>>,
    ) {
      state.items.push({ ...action.payload, id: state.nextId })
      state.nextId += 1
    },
    removeNotification(state, action: PayloadAction<number>) {
      state.items = state.items.filter(
        (notification) => notification.id !== action.payload,
      )
    },
  },
})

export const { enqueueNotification, removeNotification } =
  notificationSlice.actions
export const notificationReducer = notificationSlice.reducer
