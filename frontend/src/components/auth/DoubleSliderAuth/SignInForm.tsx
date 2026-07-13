import { useState, type FormEvent } from 'react'

interface SignInFormProps { onSubmit: (email: string, password: string) => Promise<void>; submitting?: boolean }
type Errors = Partial<Record<'email' | 'password' | 'form', string>>

const emailError = (email: string) => !email ? 'Email is required.' : !/^\S+@\S+\.\S+$/.test(email) ? 'Enter a valid email address.' : ''
const passwordError = (password: string) => !password ? 'Password is required.' : password.length < 8 ? 'Password must be at least 8 characters.' : ''

export function SignInForm({ onSubmit, submitting = false }: SignInFormProps) {
  const [errors, setErrors] = useState<Errors>({})
  const validate = (name: 'email' | 'password', value: string) => setErrors((current) => ({ ...current, [name]: name === 'email' ? emailError(value) : passwordError(value), form: undefined }))
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const values = new FormData(event.currentTarget)
    const email = String(values.get('email') ?? '').trim(); const password = String(values.get('password') ?? '')
    const next = { email: emailError(email), password: passwordError(password) }
    setErrors(next)
    if (next.email || next.password) return
    try { await onSubmit(email, password) } catch (error) { setErrors({ form: error instanceof Error ? error.message : 'Unable to sign in. Please try again.' }) }
  }
  return <form className="auth-form" noValidate onSubmit={handleSubmit}>
    <h1>Welcome back</h1><p>Sign in to continue to your dashboard.</p>
    {errors.form && <p className="auth-form-error" role="alert">{errors.form}</p>}
    <label>Email<input name="email" type="email" autoComplete="email" aria-invalid={Boolean(errors.email)} onBlur={(event) => validate('email', event.target.value)} required />{errors.email && <span>{errors.email}</span>}</label>
    <label>Password<input name="password" type="password" autoComplete="current-password" aria-invalid={Boolean(errors.password)} onBlur={(event) => validate('password', event.target.value)} required />{errors.password && <span>{errors.password}</span>}</label>
    <button type="submit" disabled={submitting}>{submitting ? 'Signing in…' : 'Sign in'}</button>
  </form>
}
