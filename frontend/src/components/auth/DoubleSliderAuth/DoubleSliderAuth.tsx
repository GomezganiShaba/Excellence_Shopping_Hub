import { useState } from 'react'
import { isAxiosError } from 'axios'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../../hooks/useAuth'
import { SignInForm } from './SignInForm'
import { SignUpForm } from './SignUpForm'
import './styles.css'

export function DoubleSliderAuth() {
  const [isSignUp, setIsSignUp] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const { login, register } = useAuth()
  const navigate = useNavigate()

  function messageFor(error: unknown, fallback: string) {
    if (isAxiosError<{ message?: string; errors?: Record<string, string[]> }>(error)) {
      return Object.values(error.response?.data?.errors ?? {}).flat()[0] ?? error.response?.data?.message ?? fallback
    }
    return fallback
  }

  async function signIn(email: string, password: string) {
    setSubmitting(true)
    try {
      await login({ email, password })
      toast.success('Welcome back to Excellence')
      navigate('/')
    } catch (error) {
      throw new Error(messageFor(error, 'Invalid email or password.'), {
        cause: error,
      })
    } finally {
      setSubmitting(false)
    }
  }

  async function signUp(name: string, email: string, password: string) {
    setSubmitting(true)
    try {
      await register({ name, email, password })
      toast.success('Your account has been created')
      navigate('/')
    } catch (error) {
      throw new Error(messageFor(error, 'Unable to create your account. Check your connection and try again.'), {
        cause: error,
      })
    } finally {
      setSubmitting(false)
    }
  }

  return <section className={`double-slider-auth ${isSignUp ? 'is-sign-up' : ''}`}>
    <div className="auth-forms"><div className="auth-panel auth-sign-in"><SignInForm onSubmit={signIn} submitting={submitting} /></div><div className="auth-panel auth-sign-up"><SignUpForm onSubmit={signUp} submitting={submitting} /></div></div>
    <aside className="auth-overlay" aria-live="polite"><div className="auth-overlay-inner"><div className="auth-message auth-message-sign-up"><p className="auth-eyebrow">ONE PLATFORM. COMPLETE CLARITY.</p><h2>Operate with confidence.</h2><p>Bring clients, orders, analytics, reporting, and team operations into one dependable workspace.</p><ul><li>Live business intelligence</li><li>Order & client management</li><li>Role-based access</li></ul><button type="button" onClick={() => setIsSignUp(true)}>Create an account <span>→</span></button></div><div className="auth-message auth-message-sign-in"><p className="auth-eyebrow">ALREADY A MEMBER?</p><h2>Welcome to your workspace.</h2><p>Sign in to return to the command centre for your growing business.</p><button type="button" onClick={() => setIsSignUp(false)}>Sign in <span>→</span></button></div></div></aside>
  </section>
}
