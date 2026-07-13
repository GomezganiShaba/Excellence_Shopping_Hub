import { createContext, type ReactNode, useEffect, useState } from 'react'
import { authApi } from '../api/auth/authApi'
import type { AuthCredentials, AuthUser, RegisterCredentials } from '../types/auth.types'

interface AuthContextValue { user: AuthUser | null; ready: boolean; login: (credentials: AuthCredentials) => Promise<void>; register: (credentials: RegisterCredentials) => Promise<void>; logout: () => Promise<void> }
export const AuthContext = createContext<AuthContextValue | null>(null)
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => { const token = localStorage.getItem('auth_token'); if (!token) { setReady(true); return }; authApi.me().then(({ data }) => setUser(data.user)).catch(() => localStorage.removeItem('auth_token')).finally(() => setReady(true)) }, [])
  async function authenticate(request: Promise<{ data: { user: AuthUser; token: string } }>) { const { data } = await request; localStorage.setItem('auth_token', data.token); setUser(data.user) }
  async function login(credentials: AuthCredentials) { await authenticate(authApi.login(credentials)) }
  async function register(credentials: RegisterCredentials) { await authenticate(authApi.register(credentials)) }
  async function logout() { try { await authApi.logout() } finally { localStorage.removeItem('auth_token'); setUser(null) } }
  return <AuthContext.Provider value={{ user, ready, login, register, logout }}>{children}</AuthContext.Provider>
}
