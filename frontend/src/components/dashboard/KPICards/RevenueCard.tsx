import React from 'react';
import { Card } from '../../common/UI/Card/Card';
import { CurrencyDollarIcon } from '@heroicons/react/24/outline';
import { formatCurrency } from '../../../utils/formatters/currencyFormatter';

interface RevenueCardProps {
  total: number;
  change: number;
  period: string;
}

export const RevenueCard: React.FC<RevenueCardProps> = ({ total, change, period }) => {
  const isPositive = change >= 0;

  return (
    <Card hoverable className="hover-glow bg-white border border-slate-100 shadow-sm">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Revenue</p>
          <p className="text-3xl font-extrabold mt-1 text-slate-800">
            {formatCurrency(total)}
          </p>
          <div className="flex items-center gap-1.5 mt-2.5">
            <span
              className={`inline-flex items-center text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                isPositive
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-100/50'
                  : 'bg-rose-50 text-rose-700 border border-rose-100/50'
              }`}
            >
              {isPositive ? '↑' : '↓'} {Math.abs(change)}%
            </span>
            <span className="text-xs text-slate-400 font-medium">vs {period.toLowerCase()}</span>
          </div>
        </div>
        <div className="p-3 bg-indigo-50 rounded-2xl border border-indigo-100/30">
          <CurrencyDollarIcon className="w-6 h-6 text-indigo-600" />
        </div>
      </div>
    </Card>
  );
};