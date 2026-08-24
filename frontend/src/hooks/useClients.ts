import { useQuery } from '@tanstack/react-query';
import { clientApi } from '../api/clients/clientApi';

export function useClients(params?: Record<string, string | number>) {
  return useQuery({
    queryKey: ['clients', params],
    queryFn: async () => (await clientApi.list(params)).data,
  });
}
