import { apiClient } from '../client';

export const settingsApi = {
  // Profile
  getProfile: () => apiClient.get('/settings/profile'),
  updateProfile: (data: { name: string; email: string; phone?: string; preferences?: Record<string, any> }) => 
    apiClient.put('/settings/profile', data),
  updatePassword: (data: Record<string, string>) => 
    apiClient.put('/settings/profile/password', data),

  // Audit Logs
  getAuditLogs: (params?: Record<string, string | number>) => 
    apiClient.get('/settings/audit-logs', { params }),

  // User Management
  getUsers: (params?: Record<string, string | number>) => 
    apiClient.get('/admin/users', { params }),
  createUser: (data: Record<string, any>) => 
    apiClient.post('/admin/users', data),
  updateUser: (id: string, data: Record<string, any>) => 
    apiClient.put(`/admin/users/${id}`, data),
  deleteUser: (id: string) => 
    apiClient.delete(`/admin/users/${id}`),
  adminResetPassword: (userId: string, data: { password: string }) =>
    apiClient.post(`/admin/users/${userId}/reset-password`, data),
  exportUsersCsv: () =>
    apiClient.get('/admin/users-export', { responseType: 'blob' }),

  // System Configuration (Administrator only)
  getSystemSettings: (params?: { group?: string }) => 
    apiClient.get('/admin/system-settings', { params }),
  updateSystemSetting: (id: string, data: Record<string, any>) =>
    apiClient.put(`/admin/system-settings/${id}`, data),

  // System Health & Maintenance
  getSystemHealth: () => apiClient.get('/admin/system-health'),
  exportSystemHealth: () => apiClient.get('/admin/system-health/export', { responseType: 'blob' }),
  clearCache: () => apiClient.post('/admin/maintenance/clear-cache'),
  optimizeDb: () => apiClient.post('/admin/maintenance/optimize-db'),
  getErrorLogs: () => apiClient.get('/admin/maintenance/error-logs'),

  // Backups Management
  getBackups: () => apiClient.get('/admin/backups'),
  triggerBackup: () => apiClient.post('/admin/backups'),
  downloadBackup: (filename: string) => apiClient.get(`/admin/backups/${filename}/download`, { responseType: 'blob' }),
  deleteBackup: (filename: string) => apiClient.delete(`/admin/backups/${filename}`),

  // Security & Compliance
  getLoginHistory: (params?: Record<string, string | number | boolean>) => apiClient.get('/admin/security/login-history', { params }),
  getIpWhitelist: () => apiClient.get('/admin/security/ip-whitelist'),
  updateIpWhitelist: (data: { ip_whitelist: string[]; is_enabled?: boolean }) => apiClient.post('/admin/security/ip-whitelist', data),
  runVulnerabilityScan: () => apiClient.get('/admin/security/vulnerability-scan'),
  exportUserDataCompliance: (userId: string) => apiClient.get(`/admin/compliance/export-user-data/${userId}`),
  purgeUserDataCompliance: (userId: string) => apiClient.post(`/admin/compliance/purge-user-data/${userId}`),

  // Products & Invoices Admin Controls
  getProducts: (params?: Record<string, any>) => apiClient.get('/products', { params }),
  createProduct: (data: Record<string, any>) => apiClient.post('/products', data),
  exportProductsCsv: () => apiClient.get('/products/export', { responseType: 'blob' }),

  getInvoices: (params?: Record<string, any>) => apiClient.get('/invoices', { params }),
  approveInvoice: (id: string) => apiClient.post(`/invoices/${id}/approve`),
  exportInvoicesCsv: () => apiClient.get('/invoices/export', { responseType: 'blob' }),
};
