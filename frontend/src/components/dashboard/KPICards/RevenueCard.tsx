import React from 'react'
import { Card } from '../../common/UI/Card/Card'
import { BanknotesIcon, ArrowUpRightIcon } from '@heroicons/react/24/outline'
import { Sparkline } from '../../common/UI/Sparkline'
import type { CurrencyCode } from '../../../types/dashboard.types'
import { CURRENCIES, formatCurrency } from '../../../utils/currency'

interface RevenueCardProps {
  total: number
  change: number
  period?: string
  currency?: CurrencyCode
  onCurrencyChange?: (curr: CurrencyCode) => void
  sparklineData?: number[]
}

export const RevenueCard: React.FC<RevenueCardProps> = ({
  total,
  change,
  period = 'This Month',
  currency = 'USD',
  onCurrencyChange,
  sparklineData = [420, 580, 510, 690, 720, 850, 940, 1100, 1050, 1280, 1400],
}) => {
  return (
    <Card className="bg-white border border-slate-100 shadow-sm p-6 space-y-3 relative overflow-hidden group hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2.5 rounded-xl bg-amber-50 text-[#f58926] border border-amber-100">
            <BanknotesIcon className="w-5 h-5" />
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Revenue</span>
        </div>

        {/* Currency Selector */}
        {onCurrencyChange && (
          <select
            value={currency}
            onChange={(e) => onCurrencyChange(e.target.value as CurrencyCode)}
            className="text-[11px] font-bold text-slate-600 bg-slate-100 border border-slate-200 rounded-lg px-2 py-1 focus:outline-none focus:ring-1 focus:ring-[#f58926] cursor-pointer"
          >
            {Object.values(CURRENCIES).map((c) => (
              <option key={c.code} value={c.code}>
                💱 {c.code}
              </option>
            ))}
          </select>
        )}
      </div>

      <div className="flex items-end justify-between pt-1">
        <div>
          <div className="text-2xl font-extrabold text-slate-900 tracking-tight">
            {formatCurrency(total, currency)}
          </div>
          <div className="flex items-center gap-1.5 mt-1">
            <span className="inline-flex items-center text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
              <ArrowUpRightIcon className="w-3 h-3 mr-0.5" />
              {change >= 0 ? `+${change}%` : `${change}%`}
            </span>
            <span className="text-[11px] text-slate-400 font-medium">vs last month ({period})</span>
          </div>
        </div>

        {/* Sparkline Mini Chart */}
        <div className="hidden sm:block">
          <Sparkline data={sparklineData} color="#f58926" width={100} height={32} />
        </div>
      </div>
    </Card>
  )
}