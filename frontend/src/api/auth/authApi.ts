import { apiClient } from '../client'
import type { AuthCredentials, AuthResponse, RegisterCredentials } from '../../types/auth.types'

const deviceName = 'web'

export const authApi = {
  login: (data: AuthCredentials) =>
    apiClient.post<AuthResponse>('/auth/login', {
      ...data,
      ['device_name']: deviceName,
    }),
  register: (data: RegisterCredentials) =>
    apiClient.post<AuthResponse>('/auth/register', {
      ...data,
      ['password_confirmation']: data.password,
      ['device_name']: deviceName,
    }),
  me: () => apiClient.get<{ user: AuthResponse['user'] }>('/auth/me'),
  logout: () => apiClient.post('/auth/logout'),
  forgotPassword: (data: { email: string }) => apiClient.post('/auth/forgot-password', data),
  resetPassword: (data: {
    email: string
    token: string
    password: string
    password_confirmation: string
  }) => apiClient.post('/auth/reset-password', data),
}
