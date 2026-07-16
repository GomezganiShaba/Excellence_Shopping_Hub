import React from 'react';
import { Card } from '../../common/UI/Card/Card';
import { formatCurrency } from '../../../utils/formatters/currencyFormatter';
import { ChartBarIcon } from '@heroicons/react/24/outline';

interface ProfitCardProps {
  margin: number;
  revenue: number;
  cost: number;
}

export const ProfitCard: React.FC<ProfitCardProps> = ({ margin, revenue, cost }) => {
  const netProfit = revenue - cost;

  return (
    <Card hoverable className="hover-glow bg-white border border-slate-100 shadow-sm">
      <div className="flex items-start justify-between">
        <div className="flex-1 space-y-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Net Profit</p>
            <p className="text-3xl font-extrabold mt-1 text-slate-800">
              {formatCurrency(netProfit)}
            </p>
          </div>
          <div className="space-y-1.5 mt-2">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span>Profit Margin</span>
              <span className="font-bold text-slate-700">{margin}%</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-1.5">
              <div
                className="bg-emerald-500 h-1.5 rounded-full"
                style={{ width: `${Math.min(Math.max(margin, 0), 100)}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-xs font-medium text-slate-400 pt-1">
              <span>Expenses</span>
              <span>{formatCurrency(cost)}</span>
            </div>
          </div>
        </div>
        <div className="p-3 bg-emerald-50 rounded-2xl border border-emerald-100/30">
          <ChartBarIcon className="w-6 h-6 text-emerald-600" />
        </div>
      </div>
    </Card>
  );
};
