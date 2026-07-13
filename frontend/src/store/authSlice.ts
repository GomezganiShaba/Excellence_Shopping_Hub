import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { AuthUser } from '../types/auth.types'
const authSlice = createSlice({ name: 'auth', initialState: { user: null as AuthUser | null }, reducers: { setUser: (state, action: PayloadAction<AuthUser | null>) => { state.user = action.payload } } })
export const { setUser } = authSlice.actions
export default authSlice.reducer
