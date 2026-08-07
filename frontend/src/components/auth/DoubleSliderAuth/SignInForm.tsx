import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'

interface SignInFormProps {
  onSubmit: (email: string, password: string) => Promise<void>
  submitting?: boolean
}

type Errors = Partial<Record<'email' | 'password' | 'form', string>>

const emailError = (email: string) => !email ? 'Email is required.' : !/^\S+@\S+\.\S+$/.test(email) ? 'Enter a valid email address.' : ''
const passwordError = (password: string) => !password ? 'Password is required.' : password.length < 8 ? 'Password must be at least 8 characters.' : ''

export function SignInForm({ onSubmit, submitting = false }: SignInFormProps) {
  const [errors, setErrors] = useState<Errors>({})
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const validate = (field: 'email' | 'password', value: string) =>
    setErrors((current) => ({ ...current, [field]: field === 'email' ? emailError(value) : passwordError(value), form: undefined }))

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const next = { email: emailError(email), password: passwordError(password) }
    setErrors(next)
    if (next.email || next.password) return

    try {
      await onSubmit(email.trim(), password)
    } catch (error) {
      setErrors({ form: error instanceof Error ? error.message : 'Unable to sign in. Please try again.' })
    }
  }

  function useDemoAccount() {
    setEmail('admin@excellencehub.com')
    setPassword('Admin@123456')
    setErrors({})
  }

  return (
    <form className="auth-form" noValidate onSubmit={handleSubmit}>
      <div className="auth-brand"><span className="auth-brand-mark" aria-hidden="true">E</span><span>EXCELLENCE</span></div>
      <div className="auth-heading"><p className="auth-eyebrow">Operations workspace</p><h1>Welcome back</h1><p>Sign in to manage your orders, clients, reporting, and team.</p></div>
      {errors.form && <p className="auth-form-error" role="alert">{errors.form}</p>}
      <label htmlFor="login-email">Work email
        <input id="login-email" name="email" type="email" value={email} autoComplete="email" placeholder="you@company.com" aria-invalid={Boolean(errors.email)} onChange={(event) => setEmail(event.target.value)} onBlur={(event) => validate('email', event.target.value)} required />
        {errors.email && <span>{errors.email}</span>}
      </label>
      <label htmlFor="login-password">Password
        <span className="auth-password-wrap"><input id="login-password" name="password" type={showPassword ? 'text' : 'password'} value={password} autoComplete="current-password" placeholder="Enter your password" aria-invalid={Boolean(errors.password)} onChange={(event) => setPassword(event.target.value)} onBlur={(event) => validate('password', event.target.value)} required /><button className="auth-password-toggle" type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? 'Hide' : 'Show'}</button></span>
        {errors.password && <span>{errors.password}</span>}
      </label>
      <div className="auth-form-options"><label className="auth-checkbox"><input type="checkbox" defaultChecked /> <span>Keep me signed in</span></label><Link to="/forgot-password">Forgot password?</Link></div>
      <button className="auth-submit" type="submit" disabled={submitting}>{submitting ? 'Signing in…' : 'Sign in securely'}<span aria-hidden="true">→</span></button>
      <div className="auth-demo"><div><strong>Need to explore first?</strong><span>Use the seeded administrator account.</span></div><button type="button" onClick={useDemoAccount}>Use demo account</button></div>
      <p className="auth-security-note"><span aria-hidden="true">⌁</span> Your session is protected and your activity is securely recorded.</p>
    </form>
  )
}
