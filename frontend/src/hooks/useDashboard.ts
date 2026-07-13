import { useQuery } from '@tanstack/react-query'
import { dashboardApi } from '../api/dashboard/dashboardApi'
export function useDashboard() { return useQuery({ queryKey: ['dashboard'], queryFn: async () => (await dashboardApi.get()).data.data }) }
