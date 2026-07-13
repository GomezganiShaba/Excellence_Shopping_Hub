import { useQuery } from '@tanstack/react-query'
import { clientApi } from '../api/clients/clientApi'
export function useClients() { return useQuery({ queryKey: ['clients'], queryFn: async () => (await clientApi.list()).data }) }
