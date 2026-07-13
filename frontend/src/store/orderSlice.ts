import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { Order } from '../types/order.types'
const orderSlice = createSlice({ name: 'orders', initialState: [] as Order[], reducers: { setOrders: (_, action: PayloadAction<Order[]>) => action.payload } })
export const { setOrders } = orderSlice.actions
export default orderSlice.reducer
