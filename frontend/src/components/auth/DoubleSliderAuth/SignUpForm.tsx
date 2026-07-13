import { useState, type FormEvent } from 'react'

interface SignUpFormProps { onSubmit: (name: string, email: string, password: string) => Promise<void>; submitting?: boolean }
type Field = 'name' | 'email' | 'password'; type Errors = Partial<Record<Field | 'form', string>>
const messages: Record<Field, (value: string) => string> = { name: (value) => value.trim() ? '' : 'Name is required.', email: (value) => !value ? 'Email is required.' : !/^\S+@\S+\.\S+$/.test(value) ? 'Enter a valid email address.' : '', password: (value) => !value ? 'Password is required.' : value.length < 8 ? 'Password must be at least 8 characters.' : '' }

export function SignUpForm({ onSubmit, submitting = false }: SignUpFormProps) {
  const [errors, setErrors] = useState<Errors>({})
  const validate = (field: Field, value: string) => setErrors((current) => ({ ...current, [field]: messages[field](value), form: undefined }))
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); const data = new FormData(event.currentTarget)
    const values = { name: String(data.get('name') ?? '').trim(), email: String(data.get('email') ?? '').trim(), password: String(data.get('password') ?? '') }
    const next = { name: messages.name(values.name), email: messages.email(values.email), password: messages.password(values.password) }; setErrors(next)
    if (next.name || next.email || next.password) return
    try { await onSubmit(values.name, values.email, values.password) } catch (error) { setErrors({ form: error instanceof Error ? error.message : 'Unable to create your account. Please try again.' }) }
  }
  return <form className="auth-form" noValidate onSubmit={handleSubmit}>
    <h1>Create account</h1><p>Start managing your business in one place.</p>
    {errors.form && <p className="auth-form-error" role="alert">{errors.form}</p>}
    <label>Name<input name="name" autoComplete="name" aria-invalid={Boolean(errors.name)} onBlur={(event) => validate('name', event.target.value)} required />{errors.name && <span>{errors.name}</span>}</label>
    <label>Email<input name="email" type="email" autoComplete="email" aria-invalid={Boolean(errors.email)} onBlur={(event) => validate('email', event.target.value)} required />{errors.email && <span>{errors.email}</span>}</label>
    <label>Password<input name="password" type="password" autoComplete="new-password" aria-invalid={Boolean(errors.password)} onBlur={(event) => validate('password', event.target.value)} required />{errors.password && <span>{errors.password}</span>}</label>
    <button type="submit" disabled={submitting}>{submitting ? 'Creating account…' : 'Create account'}</button>
  </form>
}
