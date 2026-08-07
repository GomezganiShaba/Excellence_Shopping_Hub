import React from 'react';
import { DashboardLayout } from '../components/common/Layout/DashboardLayout';
import { RevenueCard } from '../components/dashboard/KPICards/RevenueCard';
import { OrdersCard } from '../components/dashboard/KPICards/OrdersCard';
import { ClientsCard } from '../components/dashboard/KPICards/ClientsCard';
import { ProfitCard } from '../components/dashboard/KPICards/ProfitCard';
import { RevenueTrendChart } from '../components/dashboard/Charts/RevenueTrendChart';
import { OrderStatisticsChart } from '../components/dashboard/Charts/OrderStatisticsChart';
import { QuickActions } from '../components/dashboard/QuickActions/QuickActions';
import { useDashboard } from '../hooks/useDashboard';
import { Loading } from '../components/common/UI/Loading/Loading';
import { Badge } from '../components/common/UI/Badge/Badge';
import { Card } from '../components/common/UI/Card/Card';
import type { DashboardData, LoginAttempt } from '../types/dashboard.types';
import { useAuth } from '../hooks/useAuth';

function LoginActivityPanel({ attempts }: { attempts: LoginAttempt[] }) {
  if (!attempts.length) {
    return <p className="text-sm text-slate-400 py-6 text-center">No recent login activity yet.</p>;
  }

  return (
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
          {attempts.map((attempt) => (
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
          ))}
        </tbody>
      </table>
    </div>
  );
}

function DashboardContent({ data }: { data: DashboardData }) {
  const { user } = useAuth();
  const isOperationsLead = ['admin', 'manager'].includes(user?.role || '');
  return (
    <DashboardLayout title="Dashboard">
      <div className="space-y-8 animate-fade-in">
        {/* Welcome Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 text-white p-8 rounded-2xl relative overflow-hidden shadow-lg shadow-slate-900/10">
          <div className="z-10 space-y-1">
            <h1 className="text-2xl font-extrabold tracking-tight">Welcome to Excellence Hub</h1>
            <p className="text-xs text-slate-400 max-w-md leading-relaxed">
              {user?.role === 'sales' ? 'Create orders, nurture client relationships, and keep every opportunity moving.' : user?.role === 'staff' ? 'Process orders, update fulfilment status, and keep quality and shipping records accurate.' : 'Monitor performance, approve operational work, and keep every customer delivery on track.'}
            </p>
          </div>
          <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none transform translate-y-8 translate-x-8">
            <svg className="w-64 h-64 text-white fill-current" viewBox="0 0 24 24">
              <path d="M7 18h2v2H7v-2zm4 0h2v2h-2v-2zm4 0h2v2h-2v-2zm-8-3h2v2H7v-2zm4 0h2v2h-2v-2zm4 0h2v2h-2v-2zm-8-3h2v2H7v-2zm4 0h2v2h-2v-2zm4 0h2v2h-2v-2zm-8-3h2v2H7v-2zm4 0h2v2h-2v-2zm4 0h2v2h-2v-2z" />
            </svg>
          </div>
        </div>

        {/* Quick Actions and KPI Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
          {/* Quick Actions Panel */}
          <div className="lg:col-span-1 h-full">
            <QuickActions />
          </div>

          {/* KPI Cards Grid */}
          <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <RevenueCard total={data.totalRevenue} change={data.revenueChange} period="This Month" />
            <OrdersCard total={data.activeOrders} breakdown={data.orderBreakdown} />
            <ClientsCard total={data.totalClients} newClients={data.newClients} />
            <ProfitCard margin={data.profitMargin} revenue={data.totalRevenue} cost={data.totalCost} />
          </div>
        </div>

        {/* Charts & Login Activity Row */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Revenue Trend Line Chart */}
          <Card className="xl:col-span-2 bg-white border border-slate-100 shadow-sm p-6 space-y-4">
            <div>
              <h3 className="text-base font-bold text-slate-800">Revenue Trend</h3>
              <p className="text-xs text-slate-400">Total monthly revenue growth statistics.</p>
            </div>
            <RevenueTrendChart data={data.revenueTrend} />
          </Card>

          {/* Order Stats Doughnut Chart */}
          <Card className="bg-white border border-slate-100 shadow-sm p-6 space-y-4">
            <div>
              <h3 className="text-base font-bold text-slate-800">Order Statistics</h3>
              <p className="text-xs text-slate-400">Distribution of orders by operational status.</p>
            </div>
            <OrderStatisticsChart data={data.orderStats} />
          </Card>
        </div>

        {/* Recent Login Attempts */}
        {isOperationsLead && <Card className="bg-white border border-slate-100 shadow-sm p-6 space-y-4">
          <div>
            <h3 className="text-base font-bold text-slate-800">Recent Login Activity</h3>
            <p className="text-xs text-slate-400">Review recent account authentication logs for security auditing.</p>
          </div>
          <LoginActivityPanel attempts={data.recentLoginAttempts} />
        </Card>}
      </div>
    </DashboardLayout>
  );
}

const DEFAULT_DASHBOARD_DATA: DashboardData = {
  totalRevenue: 0,
  revenueChange: 0,
  activeOrders: 0,
  orderBreakdown: {},
  totalClients: 0,
  newClients: 0,
  profitMargin: 0,
  totalCost: 0,
  revenueTrend: [],
  orderStats: [],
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
