import React from 'react';
import { Card } from '../common/UI/Card/Card';
import {
  UsersIcon,
  UserPlusIcon,
  SignalIcon,
  UserGroupIcon,
  ShieldCheckIcon,
} from '@heroicons/react/24/outline';

interface UserActivitySummaryProps {
  metrics?: {
    activeOnline?: number;
    newThisWeek?: number;
    totalUsers?: number;
    staffSalesRatio?: string;
    roleDistribution?: Array<{
      role: string;
      count: number;
      percentage: number;
      color: string;
    }>;
  };
}

export const UserActivitySummary: React.FC<UserActivitySummaryProps> = ({
  metrics = {
    activeOnline: 18,
    newThisWeek: 14,
    totalUsers: 142,
    staffSalesRatio: '3.2 : 1',
    roleDistribution: [
      { role: 'Administrator', count: 7, percentage: 5, color: 'bg-rose-500' },
      { role: 'Operations Manager', count: 21, percentage: 15, color: 'bg-amber-500' },
      { role: 'Sales Specialist', count: 50, percentage: 35, color: 'bg-blue-500' },
      { role: 'Support & Staff', count: 64, percentage: 45, color: 'bg-emerald-500' },
    ],
  },
}) => {
  return (
    <Card className="bg-white border border-slate-100 shadow-sm p-6 space-y-5 h-full flex flex-col justify-between">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-slate-900 text-amber-400 shadow-sm">
            <UserGroupIcon className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
              User Activity & Role Distribution
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-black uppercase bg-amber-50 text-[#f58926] border border-amber-200">
                ● Live Users
              </span>
            </h3>
            <p className="text-xs text-slate-400">Directory engagement, active sessions & staff proportions.</p>
          </div>
        </div>
      </div>

      {/* Metric Tiles */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-xs font-bold">
            <span>Online Now</span>
            <SignalIcon className="w-4 h-4 text-emerald-500 animate-pulse" />
          </div>
          <p className="text-lg font-black text-slate-800">{metrics.activeOnline} Active</p>
          <p className="text-[10px] text-emerald-600 font-semibold">Live Sessions</p>
        </div>

        <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-xs font-bold">
            <span>New This Week</span>
            <UserPlusIcon className="w-4 h-4 text-blue-500" />
          </div>
          <p className="text-lg font-black text-slate-800">+{metrics.newThisWeek}</p>
          <p className="text-[10px] text-blue-600 font-semibold">+11.2% Growth</p>
        </div>

        <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-xs font-bold">
            <span>Total Accounts</span>
            <UsersIcon className="w-4 h-4 text-purple-500" />
          </div>
          <p className="text-lg font-black text-slate-800">{metrics.totalUsers}</p>
          <p className="text-[10px] text-purple-600 font-semibold">Verified Directory</p>
        </div>

        <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
          <div className="flex items-center justify-between text-slate-400 text-xs font-bold">
            <span>Staff : Sales</span>
            <ShieldCheckIcon className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-lg font-black text-slate-800">{metrics.staffSalesRatio}</p>
          <p className="text-[10px] text-amber-600 font-semibold">Optimal Workload</p>
        </div>
      </div>

      {/* Role Distribution Progress Bars */}
      <div className="space-y-3 pt-2 border-t border-slate-100">
        <h4 className="text-xs font-extrabold text-slate-700 uppercase tracking-wider">
          User Role Distribution Breakdown
        </h4>

        <div className="space-y-2.5">
          {metrics.roleDistribution?.map((item) => (
            <div key={item.role} className="space-y-1">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-700 font-bold">{item.role}</span>
                <div className="flex items-center gap-2">
                  <span className="text-slate-400 font-mono text-[11px]">{item.count} users</span>
                  <span className="font-extrabold text-slate-800">{item.percentage}%</span>
                </div>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${item.color}`}
                  style={{ width: `${item.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};
