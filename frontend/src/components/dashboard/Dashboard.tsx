import { useDashboard } from '../../hooks/useDashboard';
import { formatCurrency } from '../../utils/formatters/currencyFormatter';

export function Dashboard() {
  const { data, isPending, isError } = useDashboard();
  if (isPending) return <section><p>Loading dashboard…</p></section>;
  if (isError) return <section><p>Unable to load dashboard data.</p></section>;

  const revenue = data?.totalRevenue ?? 0;
  const activeOrders = data?.activeOrders ?? 0;
  const totalClients = data?.totalClients ?? 0;

  return (
    <section>
      <h1>Dashboard</h1>
      <p>Revenue: {formatCurrency(Number(revenue))}</p>
      <p>Orders: {activeOrders}</p>
      <p>Active clients: {totalClients}</p>
    </section>
  );
}
