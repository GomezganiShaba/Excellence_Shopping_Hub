import { useClients } from '../../hooks/useClients'

interface ApiClient { id: string; client_code: string; company_name?: string; contact_person: string; email: string; status: string }
export function ClientList() {
  const { data, isPending, isError } = useClients()
  if (isPending) return <section><p>Loading clients…</p></section>
  if (isError) return <section><p>Unable to load clients.</p></section>
  return <section><h1>Clients</h1><table><thead><tr><th>Code</th><th>Client</th><th>Email</th><th>Status</th></tr></thead><tbody>{(data.data as ApiClient[]).map((client) => <tr key={client.id}><td>{client.client_code}</td><td>{client.company_name ?? client.contact_person}</td><td>{client.email}</td><td>{client.status}</td></tr>)}</tbody></table></section>
}
