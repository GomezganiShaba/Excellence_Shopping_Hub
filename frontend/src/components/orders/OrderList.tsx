import { useOrders } from '../../hooks/useOrders'
import { formatCurrency } from '../../utils/formatters/currencyFormatter'

interface ApiOrder { id: string; order_number: string; status: string; total_amount: number }
export function OrderList() {
  const { data, isPending, isError } = useOrders()
  if (isPending) return <section><p>Loading orders…</p></section>
  if (isError) return <section><p>Unable to load orders.</p></section>
  return <section><h1>Orders</h1><table><thead><tr><th>Order</th><th>Status</th><th>Total</th></tr></thead><tbody>{(data.data as ApiOrder[]).map((order) => <tr key={order.id}><td>{order.order_number}</td><td>{order.status}</td><td>{formatCurrency(Number(order.total_amount))}</td></tr>)}</tbody></table></section>
}
