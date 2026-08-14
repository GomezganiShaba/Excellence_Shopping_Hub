import React, { useState } from 'react';
import { Card } from '../common/UI/Card/Card';
import { Badge } from '../common/UI/Badge/Badge';
import {
  UserIcon,
  CogIcon,
  ShoppingCartIcon,
  CreditCardIcon,
  ShieldExclamationIcon,
  FunnelIcon,
  ClockIcon,
} from '@heroicons/react/24/outline';

type Category = 'All' | 'User Actions' | 'System Events' | 'Order Status Changes' | 'Payment Activities' | 'Security Events';

interface ActivityItem {
  id: string;
  category: Category;
  user: string;
  avatarLetter: string;
  action: string;
  details: string;
  timestamp: string;
  status: 'success' | 'warning' | 'info' | 'error';
}

const DEFAULT_ACTIVITIES: ActivityItem[] = [
  {
    id: '1',
    category: 'Order Status Changes',
    user: 'Sarah Jenkins',
    avatarLetter: 'S',
    action: 'Updated Order #ORD-8492 to Quality Control',
    details: 'Inspection verified with 4 QC item photos attached.',
    timestamp: '10 minutes ago',
    status: 'success',
  },
  {
    id: '2',
    category: 'User Actions',
    user: 'Alexander Wright',
    avatarLetter: 'A',
    action: 'Created new client profile "Global Logistics Ltd"',
    details: 'Assigned account manager & configured tier discounts.',
    timestamp: '25 minutes ago',
    status: 'info',
  },
  {
    id: '3',
    category: 'Security Events',
    user: 'System Guardian',
    avatarLetter: 'S',
    action: 'Failed login attempt blocked',
    details: 'IP 192.168.1.105 flagged after 3 invalid attempts.',
    timestamp: '1 hour ago',
    status: 'warning',
  },
  {
    id: '4',
    category: 'Payment Activities',
    user: 'Accounting Desk',
    avatarLetter: 'A',
    action: 'Payment confirmed for Invoice #INV-2041 ($4,250.00)',
    details: 'Stripe webhook received & account balance updated.',
    timestamp: '2 hours ago',
    status: 'success',
  },
  {
    id: '5',
    category: 'System Events',
    user: 'System Cron',
    avatarLetter: 'S',
    action: 'Automated Database Backup Completed',
    details: 'Snapshots generated & archived to S3 bucket.',
    timestamp: '3 hours ago',
    status: 'info',
  },
  {
    id: '6',
    category: 'User Actions',
    user: 'Elena Rostova',
    avatarLetter: 'E',
    action: 'Updated system security permissions',
    details: 'Role permissions granted for Operations Manager role.',
    timestamp: '5 hours ago',
    status: 'success',
  },
];

export const RecentActivitiesFeed: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');

  const categories: Category[] = [
    'All',
    'User Actions',
    'System Events',
    'Order Status Changes',
    'Payment Activities',
    'Security Events',
  ];

  const filteredActivities =
    selectedCategory === 'All'
      ? DEFAULT_ACTIVITIES
      : DEFAULT_ACTIVITIES.filter((a) => a.category === selectedCategory);

  const getCategoryIcon = (category: Category) => {
    switch (category) {
      case 'User Actions':
        return <UserIcon className="w-4 h-4 text-blue-500" />;
      case 'System Events':
        return <CogIcon className="w-4 h-4 text-purple-500" />;
      case 'Order Status Changes':
        return <ShoppingCartIcon className="w-4 h-4 text-amber-500" />;
      case 'Payment Activities':
        return <CreditCardIcon className="w-4 h-4 text-emerald-500" />;
      case 'Security Events':
        return <ShieldExclamationIcon className="w-4 h-4 text-rose-500" />;
      default:
        return <ClockIcon className="w-4 h-4 text-slate-500" />;
    }
  };

  return (
    <Card className="bg-white border border-slate-100 shadow-sm p-6 space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div>
          <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
            Recent Activities & Operational Timeline
          </h3>
          <p className="text-xs text-slate-400">Live audit log stream across system modules.</p>
        </div>

        <div className="flex items-center gap-1 text-xs font-semibold text-slate-500">
          <FunnelIcon className="w-4 h-4 text-slate-400" />
          <span>Filter Stream</span>
        </div>
      </div>

      {/* Category Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-200 border ${
              selectedCategory === cat
                ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Timeline Feed */}
      <div className="space-y-4 pt-1">
        {filteredActivities.length === 0 ? (
          <div className="text-center py-8 text-xs text-slate-400">
            No recent activities for this category.
          </div>
        ) : (
          filteredActivities.map((item) => (
            <div
              key={item.id}
              className="flex items-start gap-3.5 p-3 rounded-xl hover:bg-slate-50/80 transition-colors border border-slate-100/60"
            >
              <div className="w-9 h-9 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center font-bold text-slate-700 shrink-0 text-sm">
                {item.avatarLetter}
              </div>

              <div className="flex-1 min-w-0 space-y-1">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-800">{item.user}</span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-600">
                      {getCategoryIcon(item.category)}
                      {item.category}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Badge variant={item.status} size="sm">
                      {item.status.toUpperCase()}
                    </Badge>
                    <span className="text-[11px] font-medium text-slate-400">{item.timestamp}</span>
                  </div>
                </div>

                <p className="text-xs font-semibold text-slate-700">{item.action}</p>
                <p className="text-[11px] text-slate-500 leading-snug">{item.details}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </Card>
  );
};
