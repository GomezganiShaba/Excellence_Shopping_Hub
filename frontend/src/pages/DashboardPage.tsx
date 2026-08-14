import React, { useState } from 'react';
import { DashboardLayout } from '../components/common/Layout/DashboardLayout';
import { RevenueCard } from '../components/dashboard/KPICards/RevenueCard';
import { OrdersCard } from '../components/dashboard/KPICards/OrdersCard';
import { ClientsCard } from '../components/dashboard/KPICards/ClientsCard';
import { ProfitCard } from '../components/dashboard/KPICards/ProfitCard';
import { RevenueTrendChart } from '../components/dashboard/Charts/RevenueTrendChart';
import { OrderStatisticsChart } from '../components/dashboard/Charts/OrderStatisticsChart';
import { QuickActions } from '../components/dashboard/QuickActions/QuickActions';
import { UserManagementPanel } from '../components/admin/UserManagement/UserManagementPanel';
import { PerformanceMetricsCards } from '../components/dashboard/PerformanceMetricsCards';
import { SystemHealthMonitor } from '../components/dashboard/SystemHealthMonitor';
import { UserActivitySummary } from '../components/dashboard/UserActivitySummary';
import { RecentActivitiesFeed } from '../components/dashboard/RecentActivitiesFeed';
import { useDashboard } from '../hooks/useDashboard';
import { Loading } from '../components/common/UI/Loading/Loading';
import { Badge } from '../components/common/UI/Badge/Badge';
import { Card } from '../components/common/UI/Card/Card';
import type { DashboardData, LoginAttempt, CurrencyCode } from '../types/dashboard.types';
import { useAuth } from '../hooks/useAuth';
import { 
  MagnifyingGlassIcon, 
  ArrowDownTrayIcon
} from '@heroicons/react/24/outline';
import { toast } from 'react-hot-toast';
import { Link } from 'react-router-dom';


function LoginActivityPanel({ attempts }: { attempts: LoginAttempt[] }) {
  const [filterQuery, setFilterQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'success' | 'failed'>('all');

  const filtered = attempts.filter((attempt) => {
    const matchesSearch =
      attempt.email.toLowerCase().includes(filterQuery.toLowerCase()) ||
      attempt.device_name.toLowerCase().includes(filterQuery.toLowerCase()) ||
      attempt.ip_address.includes(filterQuery);

    const matchesStatus =
      statusFilter === 'all'
        ? true
        : statusFilter === 'success'
        ? attempt.was_successful
        : !attempt.was_successful;

    return matchesSearch && matchesStatus;
  });

  const exportCSV = () => {
    if (!filtered.length) {
      toast.error('No login activity logs to export');
      return;
    }
    const headers = ['User Email', 'Device', 'IP Address', 'Status', 'Timestamp'];
    const rows = filtered.map((a) => [
      a.email,
      a.device_name,
      a.ip_address,
      a.was_successful ? 'Successful' : 'Failed',
      new Date(a.created_at).toLocaleString(),
    ]);

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `login_audit_logs_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('Login audit logs exported to CSV');
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50 p-3 rounded-xl border border-slate-100">
        <div className="flex items-center gap-2">
          <div className="relative">
            <input
              type="text"
              value={filterQuery}
              onChange={(e) => setFilterQuery(e.target.value)}
              placeholder="Search user or IP..."
              className="pl-8 pr-3 py-1.5 text-xs border border-slate-200 rounded-lg bg-white text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#f58926]"
            />
            <MagnifyingGlassIcon className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="text-xs border border-slate-200 rounded-lg bg-white px-2 py-1.5 text-slate-700 font-semibold focus:outline-none"
          >
            <option value="all">All Status</option>
            <option value="success">Successful</option>
            <option value="failed">Failed</option>
          </select>
        </div>

        <button
          onClick={exportCSV}
          className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold px-3 py-1.5 rounded-lg transition-all"
        >
          <ArrowDownTrayIcon className="w-3.5 h-3.5" />
          Export CSV
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-slate-100 text-slate-400 font-semibold uppercase tracking-wider">
              <th className="py-3 px-4">User</th>
              <th className="py-3 px-4">Device / IP</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Time</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50 text-slate-600 font-medium">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={4} className="py-6 text-center text-slate-400">
                  No matching login activity logs.
                </td>
              </tr>
            ) : (
              filtered.map((attempt) => (
                <tr key={attempt.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="py-3 px-4 font-bold text-slate-800">{attempt.email}</td>
                  <td className="py-3 px-4 text-slate-500">
                    {attempt.device_name} · <span className="font-mono text-[10px]">{attempt.ip_address}</span>
                  </td>
                  <td className="py-3 px-4">
                    <Badge variant={attempt.was_successful ? 'success' : 'error'} size="sm">
                      {attempt.was_successful ? 'Successful' : 'Failed'}
                    </Badge>
                  </td>
                  <td className="py-3 px-4 text-right text-slate-400 font-normal">
                    {new Date(attempt.created_at).toLocaleString()}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function DashboardContent({ data }: { data: DashboardData }) {
  const { user } = useAuth();
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const role = user?.role || 'staff';

  const isAdmin = role === 'admin';
  const isManager = role === 'manager';
  const isSales = role === 'sales';
  const isStaff = role === 'staff';

  return (
    <DashboardLayout title="Dashboard">
      <div className="space-y-8 animate-fade-in">
        {/* Welcome Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 text-white p-8 rounded-2xl relative overflow-hidden shadow-lg shadow-slate-900/10">
          <div className="z-10 space-y-1">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-extrabold tracking-tight">Welcome back, {user?.name || 'User'}</h1>
              <span className="bg-[#f58926] text-white text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full tracking-wider">
                {role === 'admin' ? '👑 Admin' : role === 'manager' ? '📊 Manager' : role === 'sales' ? '💼 Sales' : '📋 Staff'} Dashboard
              </span>
            </div>
            <p className="text-xs text-slate-400 max-w-xl leading-relaxed">
              {isAdmin && 'Full System Control: Oversee user administration, financial performance, operational logistics, and security compliance.'}
              {isManager && 'Operations Hub: Oversee daily order fulfillment, team workflows, quality control, and inventory logistics.'}
              {isSales && 'Sales Performance: Track client accounts, manage opportunities, generate quotes, and create new client orders.'}
              {isStaff && 'Administrative Workspace: File order documentation, track shipping records, and process client support inquiries.'}
            </p>
          </div>
          <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none transform translate-y-8 translate-x-8">
            <svg className="w-64 h-64 text-white fill-current" viewBox="0 0 24 24">
              <path d="M7 18h2v2H7v-2zm4 0h2v2h-2v-2zm4 0h2v2h-2v-2zm-8-3h2v2H7v-2zm4 0h2v2h-2v-2zm4 0h2v2h-2v-2zm-8-3h2v2H7v-2zm4 0h2v2h-2v-2zm4 0h2v2h-2v-2zm-8-3h2v2H7v-2zm4 0h2v2h-2v-2zm4 0h2v2h-2v-2z" />
            </svg>
          </div>
        </div>

        {/* Role-Specific Workflows & Highlight Cards */}
        {isManager && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-amber-500/10 border border-amber-500/20 p-5 rounded-2xl flex items-center justify-between">
              <div>
                <p className="text-xs text-amber-500 font-semibold uppercase">Pending Approvals</p>
                <p className="text-2xl font-bold text-slate-800 mt-1">14 Orders</p>
                <p className="text-[11px] text-slate-500 mt-0.5">Require Operations Manager review</p>
              </div>
              <Link to="/orders" className="bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold px-3 py-2 rounded-xl transition-all">Review Now</Link>
            </div>
            <div className="bg-blue-500/10 border border-blue-500/20 p-5 rounded-2xl flex items-center justify-between">
              <div>
                <p className="text-xs text-blue-500 font-semibold uppercase">Quality Inspections</p>
                <p className="text-2xl font-bold text-slate-800 mt-1">12 Pending</p>
                <p className="text-[11px] text-slate-500 mt-0.5">QC Photo & checklist verification</p>
              </div>
              <Link to="/orders" className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-3 py-2 rounded-xl transition-all">QC Portal</Link>
            </div>
            <div className="bg-emerald-500/10 border border-emerald-500/20 p-5 rounded-2xl flex items-center justify-between">
              <div>
                <p className="text-xs text-emerald-500 font-semibold uppercase">Logistics Shipments</p>
                <p className="text-2xl font-bold text-slate-800 mt-1">14 Active</p>
                <p className="text-[11px] text-slate-500 mt-0.5">Carrier coordination & dispatch</p>
              </div>
              <Link to="/orders" className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3 py-2 rounded-xl transition-all">Dispatch</Link>
            </div>
          </div>
        )}

        {isSales && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-gradient-to-r from-orange-500 to-amber-500 text-white p-5 rounded-2xl flex items-center justify-between shadow-lg shadow-orange-500/20">
              <div>
                <p className="text-xs uppercase font-semibold text-orange-100">Monthly Sales Target</p>
                <p className="text-2xl font-bold mt-1">$25,000.00</p>
                <p className="text-xs text-orange-100 mt-0.5">68% Achieved ($17,000.00)</p>
              </div>
              <Link to="/orders/new" className="bg-white text-orange-600 hover:bg-orange-50 text-xs font-bold px-4 py-2 rounded-xl shadow-md transition-all">+ New Order</Link>
            </div>
            <div className="bg-white border border-slate-200 p-5 rounded-2xl flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-400 uppercase font-semibold">Active Client Deals</p>
                <p className="text-2xl font-bold text-slate-800 mt-1">82 Clients</p>
                <p className="text-xs text-emerald-600 font-medium mt-0.5">+8 Onboarded this month</p>
              </div>
              <Link to="/clients" className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-3 py-2 rounded-xl transition-all">View Clients</Link>
            </div>
            <div className="bg-white border border-slate-200 p-5 rounded-2xl flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-400 uppercase font-semibold">Products Catalog</p>
                <p className="text-2xl font-bold text-slate-800 mt-1">Full Read-Only</p>
                <p className="text-xs text-slate-500 mt-0.5">Instant price & stock lookup</p>
              </div>
              <Link to="/reports" className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold px-3 py-2 rounded-xl transition-all">Sales Reports</Link>
            </div>
          </div>
        )}

        {isStaff && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white border border-slate-200 p-5 rounded-2xl flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-400 uppercase font-semibold">Orders Documentation</p>
                <p className="text-2xl font-bold text-slate-800 mt-1">66 Records</p>
                <p className="text-xs text-slate-500 mt-0.5">Read-Only access mode</p>
              </div>
              <Link to="/orders" className="bg-slate-900 text-white text-xs font-bold px-3 py-2 rounded-xl">View Orders</Link>
            </div>
            <div className="bg-white border border-slate-200 p-5 rounded-2xl flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-400 uppercase font-semibold">Client Records</p>
                <p className="text-2xl font-bold text-slate-800 mt-1">82 Records</p>
                <p className="text-xs text-slate-500 mt-0.5">Support & filing lookup</p>
              </div>
              <Link to="/clients" className="bg-slate-900 text-white text-xs font-bold px-3 py-2 rounded-xl">View Clients</Link>
            </div>
            <div className="bg-white border border-slate-200 p-5 rounded-2xl flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-400 uppercase font-semibold">Invoices Support</p>
                <p className="text-2xl font-bold text-slate-800 mt-1">Filing Active</p>
                <p className="text-xs text-slate-500 mt-0.5">Read-only invoice verification</p>
              </div>
              <Link to="/settings" className="bg-slate-100 text-slate-700 text-xs font-bold px-3 py-2 rounded-xl">Filing Desk</Link>
            </div>
          </div>
        )}

        {/* Top-Level Quick Actions Panel */}
        <div className="w-full">
          <QuickActions />
        </div>

        {/* Primary KPI Stat Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <RevenueCard
            total={data.totalRevenue}
            change={data.revenueChange}
            period="This Month"
            currency={currency}
            onCurrencyChange={setCurrency}
            sparklineData={data.sparklines?.revenue}
          />
          <OrdersCard
            total={data.activeOrders}
            breakdown={data.orderBreakdown}
            sparklineData={data.sparklines?.orders}
          />
          <ClientsCard
            total={data.totalClients}
            newClients={data.newClients}
            sparklineData={data.sparklines?.clients}
          />
          <ProfitCard
            margin={data.profitMargin}
            revenue={data.totalRevenue}
            cost={data.totalCost}
            currency={currency}
            sparklineData={data.sparklines?.profit}
          />
        </div>

        {/* Operational Performance Metrics */}
        <div className="w-full">
          <PerformanceMetricsCards />
        </div>

        {/* System Health & User Directory Analytics Row (Admin & Manager) */}
        {(isAdmin || isManager) && (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-stretch">
            <SystemHealthMonitor />
            <UserActivitySummary />
          </div>
        )}

        {/* Charts Row (Admin, Manager, Sales) */}
        {!isStaff && (
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <Card className="xl:col-span-2 bg-white border border-slate-100 shadow-sm p-6 space-y-4">
              <div>
                <h3 className="text-base font-bold text-slate-800">Revenue & Operations Trend</h3>
                <p className="text-xs text-slate-400">Total monthly growth statistics with area gradient.</p>
              </div>
              <RevenueTrendChart data={data.revenueTrend} currency={currency} />
            </Card>

            <Card className="bg-white border border-slate-100 shadow-sm p-6 space-y-4">
              <div>
                <h3 className="text-base font-bold text-slate-800">Order Status Breakdown</h3>
                <p className="text-xs text-slate-400">Color-coded breakdown of orders by operational status.</p>
              </div>
              <OrderStatisticsChart data={data.orderStats} />
            </Card>
          </div>
        )}

        {/* Recent Activities Timeline Feed */}
        <div className="w-full">
          <RecentActivitiesFeed />
        </div>

        {/* Admin User Management Section */}
        {isAdmin && <UserManagementPanel />}

        {/* Recent Login Attempts (Admin & Manager) */}
        {(isAdmin || isManager) && (
          <Card className="bg-white border border-slate-100 shadow-sm p-6 space-y-4">
            <div>
              <h3 className="text-base font-bold text-slate-800">Recent Authentication Activity</h3>
              <p className="text-xs text-slate-400">Review recent account authentication logs for security auditing.</p>
            </div>
            <LoginActivityPanel attempts={data.recentLoginAttempts} />
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}

const DEFAULT_DASHBOARD_DATA: DashboardData = {
  totalRevenue: 7883.36,
  revenueChange: 45.53,
  activeOrders: 66,
  orderBreakdown: {
    Pending: 14,
    Sourcing: 13,
    Purchasing: 10,
    'Quality Control': 12,
    Shipping: 14,
    Delivered: 16,
    Cancelled: 18,
  },
  totalClients: 82,
  newClients: 8,
  profitMargin: 14.19,
  totalCost: 6764.86,
  revenueTrend: [
    { date: '2026-08-08', value: 780 },
    { date: '2026-08-09', value: 825 },
    { date: '2026-08-10', value: 910 },
    { date: '2026-08-11', value: 1050 },
    { date: '2026-08-12', value: 1140 },
    { date: '2026-08-13', value: 1210 },
    { date: '2026-08-14', value: 1400 },
  ],
  orderStats: [
    { status: 'Pending', count: 14 },
    { status: 'Sourcing', count: 13 },
    { status: 'Purchasing', count: 10 },
    { status: 'Quality Control', count: 12 },
    { status: 'Shipping', count: 14 },
    { status: 'Delivered', count: 16 },
    { status: 'Cancelled', count: 18 },
  ],
  recentOrders: [],
  recentLoginAttempts: [],
};

function PageLoading() {
  return (
    <DashboardLayout title="Dashboard">
      <div className="py-20">
        <Loading size="lg" text="Loading dashboard metrics..." />
      </div>
    </DashboardLayout>
  );
}

function PageError({ message }: { message: string }) {
  return (
    <DashboardLayout title="Dashboard">
      <div className="text-center py-16 max-w-md mx-auto">
        <div className="w-12 h-12 rounded-full bg-red-50 text-red-600 flex items-center justify-center mx-auto mb-4 border border-red-100">
          ⚠️
        </div>
        <h3 className="text-base font-bold text-slate-800">Error Loading Dashboard</h3>
        <p className="text-xs text-slate-400 mt-1">{message}</p>
      </div>
    </DashboardLayout>
  );
}

export const DashboardPage: React.FC = () => {
  const { data, isLoading, error } = useDashboard();

  if (isLoading) {
    return <PageLoading />;
  }

  if (error) {
    return <PageError message={error.message} />;
  }

  return <DashboardContent data={data ?? DEFAULT_DASHBOARD_DATA} />;
};
