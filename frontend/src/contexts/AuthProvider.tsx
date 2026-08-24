import { type ReactNode, useEffect, useState, useRef } from 'react'
import { authApi } from '../api/auth/authApi'
import { AuthContext } from './AuthContext'
import type { AuthCredentials, AuthUser, RegisterCredentials } from '../types/auth.types'
import { toast } from 'react-hot-toast'

const INACTIVITY_TIMEOUT = 15 * 60 * 1000 // 15 minutes in milliseconds

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [ready, setReady] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  
  const inactivityTimerRef = useRef<any>(null)

  // Auto-fetch user on token presence
  useEffect(() => {
    async function loadUser() {
      const token = localStorage.getItem('auth_token')
      if (!token) {
        setReady(true)
        return
      }

      try {
        const { data } = await authApi.me()
        setUser(data.user)
      } catch {
        localStorage.removeItem('auth_token')
      } finally {
        setReady(true)
      }
    }

    loadUser()
  }, [])

  // Session: Auto-logout after inactivity
  useEffect(() => {
    if (!user) {
      if (inactivityTimerRef.current) {
        clearTimeout(inactivityTimerRef.current)
      }
      return
    }

    const resetInactivityTimer = () => {
      if (inactivityTimerRef.current) {
        clearTimeout(inactivityTimerRef.current)
      }

      inactivityTimerRef.current = setTimeout(async () => {
        try {
          setIsLoading(true)
          await authApi.logout()
        } catch (err) {
          console.error('Failed to log out on the backend server', err)
        } finally {
          localStorage.removeItem('auth_token')
          setUser(null)
          setIsLoading(false)
          toast.error('Session expired due to inactivity. Please sign in again.', { id: 'inactivity-logout' })
        }
      }, INACTIVITY_TIMEOUT)
    }

    // Activity tracking events
    const events = ['mousedown', 'keydown', 'scroll', 'touchstart', 'click']
    events.forEach((event) => {
      window.addEventListener(event, resetInactivityTimer)
    })

    // Initialize timer
    resetInactivityTimer()

    return () => {
      if (inactivityTimerRef.current) {
        clearTimeout(inactivityTimerRef.current)
      }
      events.forEach((event) => {
        window.removeEventListener(event, resetInactivityTimer)
      })
    }
  }, [user])

  async function login(credentials: AuthCredentials) {
    setIsLoading(true)
    setError(null)
    try {
      const { data } = await authApi.login(credentials)
      localStorage.setItem('auth_token', data.token)
      setUser(data.user)
    } catch (err: any) {
      const errMsg = err.response?.data?.message || err.message || 'Login failed'
      setError(errMsg)
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  async function register(credentials: RegisterCredentials) {
    setIsLoading(true)
    setError(null)
    try {
      const { data } = await authApi.register(credentials)
      localStorage.setItem('auth_token', data.token)
      setUser(data.user)
    } catch (err: any) {
      const errMsg = err.response?.data?.message || err.message || 'Registration failed'
      setError(errMsg)
      throw err
    } finally {
      setIsLoading(false)
    }
  }

  async function logout() {
    setIsLoading(true)
    setError(null)
    try {
      await authApi.logout()
    } catch (err: any) {
      console.error('Logout error on server side', err)
    } finally {
      localStorage.removeItem('auth_token')
      setUser(null)
      setIsLoading(false)
    }
  }

  function clearError() {
    setError(null)
  }

  return (
    <AuthContext.Provider value={{ user, ready, isLoading, error, login, register, logout, clearError }}>
      {children}
    </AuthContext.Provider>
  )
}
