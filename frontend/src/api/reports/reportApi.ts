import { apiClient } from '../client'
export const reportApi = { list: () => apiClient.get('/reports'), revenue: () => apiClient.get('/reports/revenue'), sales: () => apiClient.get('/reports/sales'), clients: () => apiClient.get('/reports/clients') }
