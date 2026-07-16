import React from 'react';
import { Card } from '../../common/UI/Card/Card';
import { ShoppingCartIcon } from '@heroicons/react/24/outline';
import { Badge } from '../../common/UI/Badge/Badge';

interface OrdersCardProps {
  total: number;
  breakdown: Record<string, number>;
}

export const OrdersCard: React.FC<OrdersCardProps> = ({ total, breakdown }) => {
  const getStatusBadgeVariant = (status: string) => {
    switch (status.toLowerCase()) {
      case 'completed':
        return 'success';
      case 'processing':
        return 'info';
      case 'pending':
        return 'warning';
      case 'cancelled':
        return 'error';
      default:
        return 'default';
    }
  };

  return (
    <Card hoverable className="hover-glow bg-white border border-slate-100 shadow-sm">
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Active Orders</p>
            <p className="text-3xl font-extrabold mt-1 text-slate-800">
              {total}
            </p>
          </div>
          <div className="p-3 bg-blue-50 rounded-2xl border border-blue-100/30">
            <ShoppingCartIcon className="w-6 h-6 text-blue-600" />
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-2 mt-2 pt-2 border-t border-slate-50">
          {Object.entries(breakdown).map(([status, count]) => (
            <div key={status} className="flex items-center justify-between p-2 rounded-xl bg-slate-50/50 border border-slate-100/50">
              <span className="text-xs font-semibold text-slate-500 capitalize">{status}</span>
              <Badge variant={getStatusBadgeVariant(status)} size="sm" className="font-bold">
                {count}
              </Badge>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};
