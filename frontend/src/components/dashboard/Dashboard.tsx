import { useDashboard } from '../../hooks/useDashboard'
import { formatCurrency } from '../../utils/formatters/currencyFormatter'

export function Dashboard() {
  const { data, isPending, isError } = useDashboard()
  if (isPending) return <section><p>Loading dashboard…</p></section>
  if (isError) return <section><p>Unable to load dashboard data.</p></section>
  return <section><h1>Dashboard</h1><p>Revenue: {formatCurrency(Number(data.revenue ?? 0))}</p><p>Orders: {data.orders ?? 0}</p><p>Active clients: {data.clients ?? 0}</p><p>Average order value: {formatCurrency(Number(data.average_order_value ?? 0))}</p></section>
}
