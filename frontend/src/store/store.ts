import { configureStore } from '@reduxjs/toolkit'
import auth from './authSlice'
import orders from './orderSlice'
import clients from './clientSlice'
export const store = configureStore({ reducer: { auth, orders, clients } })
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
