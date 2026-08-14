import axios from 'axios'

export const apiClient = axios.create({ 
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:8000/api'
})

// Request Interceptor: Attach bearer token if present
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Response Interceptor: Global error handlers
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const status = error.response.status

      // 401: Token expired or invalid -> logout and redirect
      if (status === 401) {
        localStorage.removeItem('auth_token')
        if (typeof window !== 'undefined' && window.location.pathname !== '/login') {
          window.location.href = '/login'
        }
      }

      // 422: Validation errors -> extract and format first validation error message
      if (status === 422) {
        const data = error.response.data
        if (data && data.errors) {
          const errorKeys = Object.keys(data.errors)
          if (errorKeys.length > 0) {
            const firstError = data.errors[errorKeys[0]]
            error.message = Array.isArray(firstError) ? firstError[0] : firstError
          }
        } else if (data && data.message) {
          error.message = data.message
        }
      }
    }
    return Promise.reject(error)
  }
)

export const adminApi = {
  getUsers: () => apiClient.get('/admin/users'),
  createUser: (data: any) => apiClient.post('/admin/users', data),
  updateUser: (id: string, data: any) => apiClient.put(`/admin/users/${id}`, data),
  deleteUser: (id: string) => apiClient.delete(`/admin/users/${id}`),
  getAuditLogs: () => apiClient.get('/settings/audit-logs'),
  getSystemHealth: () => apiClient.get('/admin/system-health'),
  updateSettings: (data: any) => apiClient.put('/admin/system-settings', data),
}

export const managerApi = {
  approveOrder: (id: string) => apiClient.post(`/shipments/${id}/approve`),
  getOperationalReports: () => apiClient.get('/reports'),
  getTeamPerformance: () => apiClient.get('/admin/system-health'),
}

export const salesApi = {
  createOrder: (data: any) => apiClient.post('/orders', data),
  updateOrder: (id: string, data: any) => apiClient.put(`/orders/${id}`, data),
  createClient: (data: any) => apiClient.post('/clients', data),
  updateClient: (id: string, data: any) => apiClient.put(`/clients/${id}`, data),
  getProducts: () => apiClient.get('/products'),
}

export const staffApi = {
  getOrders: () => apiClient.get('/orders'),
  getOrder: (id: string) => apiClient.get(`/orders/${id}`),
  getClients: () => apiClient.get('/clients'),
  getClient: (id: string) => apiClient.get(`/clients/${id}`),
  getInvoices: () => apiClient.get('/invoices'),
  uploadDocument: (data: FormData) => apiClient.post('/files/qc-photo', data),
}

