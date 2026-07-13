import { useQuery } from '@tanstack/react-query'
import { orderApi } from '../api/orders/orderApi'
export function useOrders() { return useQuery({ queryKey: ['orders'], queryFn: async () => (await orderApi.list()).data }) }
