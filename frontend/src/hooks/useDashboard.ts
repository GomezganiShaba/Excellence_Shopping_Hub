import { useQuery } from '@tanstack/react-query'
import { dashboardApi } from '../api/dashboard/dashboardApi'
import type { DashboardData } from '../types/dashboard.types'

export function useDashboard() {
  return useQuery<DashboardData>({
    queryKey: ['dashboard'],
    queryFn: async () => (await dashboardApi.get()).data.data,
  })
}
