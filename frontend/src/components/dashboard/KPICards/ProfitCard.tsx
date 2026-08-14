import React from 'react'
import { Card } from '../../common/UI/Card/Card'
import { ChartBarIcon, ArrowUpRightIcon } from '@heroicons/react/24/outline'
import { Sparkline } from '../../common/UI/Sparkline'
import type { CurrencyCode } from '../../../types/dashboard.types'
import { formatCurrency } from '../../../utils/currency'

interface ProfitCardProps {
  margin: number
  revenue: number
  cost: number
  currency?: CurrencyCode
  sparklineData?: number[]
}

export const ProfitCard: React.FC<ProfitCardProps> = ({
  margin,
  revenue,
  cost,
  currency = 'USD',
  sparklineData = [12.1, 12.5, 13.0, 12.8, 13.5, 14.0, 13.8, 14.1, 14.5, 14.2, 14.19],
}) => {
  const netProfit = Math.max(0, revenue - cost)

  return (
    <Card className="bg-white border border-slate-100 shadow-sm p-6 space-y-3 relative overflow-hidden group hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100">
            <ChartBarIcon className="w-5 h-5" />
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Profit Metrics</span>
        </div>
        <span className="inline-flex items-center text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
          <ArrowUpRightIcon className="w-3 h-3 mr-0.5" />
          {margin}% Margin
        </span>
      </div>

      <div className="flex items-end justify-between pt-1">
        <div>
          <div className="text-2xl font-extrabold text-slate-900 tracking-tight">
            {formatCurrency(netProfit, currency)}
          </div>
          <div className="text-[11px] text-slate-400 font-medium mt-1">
            Net Operational Profit Margin
          </div>
        </div>

        {/* Sparkline Mini Chart */}
        <div className="hidden sm:block">
          <Sparkline data={sparklineData} color="#10B981" width={100} height={32} />
        </div>
      </div>
    </Card>
  )
}
