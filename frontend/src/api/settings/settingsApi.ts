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

  // System configuration (administrator only)
  getSystemSettings: () => apiClient.get('/admin/system-settings'),
  updateSystemSetting: (id: string, data: Record<string, any>) =>
    apiClient.put(`/admin/system-settings/${id}`, data),
};
