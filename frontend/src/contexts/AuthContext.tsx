import { createContext } from 'react'
import type { AuthCredentials, AuthUser, RegisterCredentials } from '../types/auth.types'

type AuthAction<T> = (credentials: T) => Promise<void>

export interface AuthContextValue {
  user: AuthUser | null
  ready: boolean
  login: AuthAction<AuthCredentials>
  register: AuthAction<RegisterCredentials>
  logout: () => Promise<void>
}

export const AuthContext = createContext<AuthContextValue | null>(null)
