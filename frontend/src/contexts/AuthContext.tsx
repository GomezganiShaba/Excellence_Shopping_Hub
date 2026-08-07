import { createContext } from 'react'
import type { AuthCredentials, AuthUser, RegisterCredentials } from '../types/auth.types'

export interface AuthContextValue {
  user: AuthUser | null
  ready: boolean
  isLoading: boolean
  error: string | null
  login: (credentials: AuthCredentials) => Promise<void>
  register: (credentials: RegisterCredentials) => Promise<void>
  logout: () => Promise<void>
  clearError: () => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)
