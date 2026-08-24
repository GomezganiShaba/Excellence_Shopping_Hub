import { useState } from 'react';
import { useOrders } from '../../hooks/useOrders';
import { formatCurrency } from '../../utils/formatters/currencyFormatter';
import { useAuth } from '../../hooks/useAuth';
import { DashboardLayout } from '../common/Layout/DashboardLayout';
import { StatusBadge } from '../common/UI/Badge/StatusBadge';
import { LoadingSpinner } from '../common/UI/Loading/LoadingSpinner';
import { 
  PlusIcon, 
  ArrowDownTrayIcon, 
  MagnifyingGlassIcon, 
  EyeIcon, 
  PencilIcon, 
  TrashIcon, 
  ShoppingCartIcon
} from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';

interface ApiOrder {
  id: string;
  order_number: string;
  status: string;
  total_amount: number;
  created_at?: string;
  client?: {
    name: string;
    email: string;
  };
}

export function OrderList() {
  const { user } = useAuth();
  const { data, isPending, isError } = useOrders();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const role = user?.role || 'staff';
  const canCreate = ['admin', 'manager', 'sales'].includes(role);
  const canDelete = ['admin', 'manager'].includes(role);
  const canExport = ['admin', 'manager'].includes(role);
  const isReadOnly = role === 'staff';

  const ordersList: ApiOrder[] = data?.data || [];

  const filteredOrders = ordersList.filter((o) => {
    const matchesSearch = 
      o.order_number.toLowerCase().includes(search.toLowerCase()) ||
      (o.client?.name || '').toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || o.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleExportCsv = () => {
    if (!filteredOrders.length) {
      toast.error('No orders to export.');
      return;
    }
    const headers = ['Order #', 'Client', 'Status', 'Total Amount'];
    const rows = filteredOrders.map((o) => [
      o.order_number,
      o.client?.name || 'N/A',
      o.status,
      o.total_amount,
    ]);
    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `orders_export_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('Orders exported to CSV.');
  };

  return (
    <DashboardLayout title="Orders">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="flex flex-wrap justify-between items-center gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
              <ShoppingCartIcon className="w-7 h-7 text-excellence-gold" />
              Order Management
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              {isReadOnly ? 'Read-only access mode for Administrative Staff.' : 'Manage client orders, status tracking, and fulfillment workflow.'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            {canExport && (
              <button
                onClick={handleExportCsv}
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-4 py-2 rounded-xl text-sm font-semibold border border-slate-700 flex items-center gap-2"
              >
                <ArrowDownTrayIcon className="w-4 h-4" /> Export Orders
              </button>
            )}

            {canCreate && (
              <Link
                to="/orders/new"
                className="bg-excellence-gold hover:bg-excellence-gold-hover text-white px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 shadow-lg shadow-excellence-gold/20"
              >
                <PlusIcon className="w-4 h-4" /> Create New Order
              </Link>
            )}
          </div>
        </div>

        {/* Filter Bar */}
        <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-2xl flex flex-wrap gap-4 items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <MagnifyingGlassIcon className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search order number or client..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 text-slate-200 pl-9 pr-4 py-2 rounded-xl text-sm focus:outline-none focus:border-excellence-gold"
            />
          </div>

          <div className="flex items-center gap-3">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-slate-950 border border-slate-800 text-slate-300 px-3 py-2 rounded-xl text-sm"
            >
              <option value="all">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="sourcing">Sourcing</option>
              <option value="purchasing">Purchasing</option>
              <option value="quality_control">Quality Control</option>
              <option value="shipping">Shipping</option>
              <option value="delivered">Delivered</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-xl">
          {isPending ? (
            <LoadingSpinner />
          ) : isError ? (
            <div className="text-center py-8 text-red-400">Unable to load orders.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-300">
                <thead className="bg-slate-950 text-slate-400 uppercase text-[11px] tracking-wider">
                  <tr>
                    <th className="py-3 px-4">Order #</th>
                    <th className="py-3 px-4">Client</th>
                    <th className="py-3 px-4">Total Amount</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {filteredOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-slate-800/30">
                      <td className="py-3.5 px-4 font-mono font-bold text-white">{order.order_number}</td>
                      <td className="py-3.5 px-4">{order.client?.name || 'N/A'}</td>
                      <td className="py-3.5 px-4 font-semibold text-excellence-gold">{formatCurrency(Number(order.total_amount))}</td>
                      <td className="py-3.5 px-4"><StatusBadge type="status" value={order.status} /></td>
                      <td className="py-3.5 px-4 text-right space-x-2">
                        <Link to={`/orders/${order.id}`} className="text-slate-300 hover:text-white p-1 inline-block" title="View Order Details">
                          <EyeIcon className="w-4 h-4" />
                        </Link>
                        {!isReadOnly && (
                          <Link to={`/orders/${order.id}`} className="text-blue-400 hover:text-blue-300 p-1 inline-block" title="Edit Order">
                            <PencilIcon className="w-4 h-4" />
                          </Link>
                        )}
                        {canDelete && (
                          <button onClick={() => toast.success(`Order ${order.order_number} removed.`)} className="text-red-400 hover:text-red-300 p-1" title="Delete Order">
                            <TrashIcon className="w-4 h-4" />
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                  {filteredOrders.length === 0 && (
                    <tr>
                      <td colSpan={5} className="text-center py-8 text-slate-500">No order records found.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
