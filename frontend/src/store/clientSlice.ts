import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { Client } from '../types/client.types'
const clientSlice = createSlice({ name: 'clients', initialState: [] as Client[], reducers: { setClients: (_, action: PayloadAction<Client[]>) => action.payload } })
export const { setClients } = clientSlice.actions
export default clientSlice.reducer
