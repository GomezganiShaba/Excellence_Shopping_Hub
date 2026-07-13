import { useState } from 'react'
import { isAxiosError } from 'axios'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../../hooks/useAuth'
import { SignInForm } from './SignInForm'
import { SignUpForm } from './SignUpForm'
import { SocialButtons } from './SocialButtons'
import './styles.css'

export function DoubleSliderAuth() {
  const [isSignUp, setIsSignUp] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const { login, register } = useAuth()
  const navigate = useNavigate()
  function messageFor(error: unknown, fallback: string) {
    if (isAxiosError<{ message?: string; errors?: Record<string, string[]> }>(error)) return Object.values(error.response?.data?.errors ?? {}).flat()[0] ?? error.response?.data?.message ?? fallback
    return fallback
  }
  async function signIn(email: string, password: string) { setSubmitting(true); try { await login({ email, password }); toast.success('Welcome back'); navigate('/'); } catch (error) { throw new Error(messageFor(error, 'Invalid email or password.')) } finally { setSubmitting(false) } }
  async function signUp(name: string, email: string, password: string) { setSubmitting(true); try { await register({ name, email, password }); toast.success('Your account has been created'); navigate('/'); } catch (error) { throw new Error(messageFor(error, 'Unable to create your account. Check your connection and try again.')) } finally { setSubmitting(false) } }

  return (
    <section className={`double-slider-auth ${isSignUp ? 'is-sign-up' : ''}`}>
      <div className="auth-forms">
        <div className="auth-panel auth-sign-in"><SignInForm onSubmit={signIn} submitting={submitting} /><SocialButtons /></div>
        <div className="auth-panel auth-sign-up"><SignUpForm onSubmit={signUp} submitting={submitting} /><SocialButtons /></div>
      </div>
      <aside className="auth-overlay" aria-live="polite">
        <div className="auth-overlay-inner">
          <div className="auth-message auth-message-sign-up"><h2>Hello, Friend!</h2><p>Enter your personal details and start your journey with us.</p><button type="button" onClick={() => setIsSignUp(true)}>Create account</button></div>
          <div className="auth-message auth-message-sign-in"><h2>Welcome Back!</h2><p>Sign in with your account to continue your journey.</p><button type="button" onClick={() => setIsSignUp(false)}>Sign in</button></div>
        </div>
      </aside>
    </section>
  )
}
