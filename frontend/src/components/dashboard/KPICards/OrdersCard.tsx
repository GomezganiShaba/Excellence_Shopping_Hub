import React from 'react'
import { Card } from '../../common/UI/Card/Card'
import { ShoppingBagIcon, ArrowUpRightIcon } from '@heroicons/react/24/outline'
import { Sparkline } from '../../common/UI/Sparkline'

interface OrdersCardProps {
  total: number
  breakdown?: Record<string, number>
  sparklineData?: number[]
}

export const OrdersCard: React.FC<OrdersCardProps> = ({
  total,
  breakdown = {},
  sparklineData = [12, 14, 18, 15, 22, 25, 20, 28, 32, 30, 35],
}) => {
  const pending = breakdown['Pending'] || breakdown['pending'] || 0
  const shipping = breakdown['Shipping'] || breakdown['shipping'] || 0

  return (
    <Card className="bg-white border border-slate-100 shadow-sm p-6 space-y-3 relative overflow-hidden group hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600 border border-blue-100">
            <ShoppingBagIcon className="w-5 h-5" />
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Active Orders</span>
        </div>
        <span className="inline-flex items-center text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
          <ArrowUpRightIcon className="w-3 h-3 mr-0.5" />
          +12%
        </span>
      </div>

      <div className="flex items-end justify-between pt-1">
        <div>
          <div className="text-2xl font-extrabold text-slate-900 tracking-tight">{total}</div>
          <div className="text-[11px] text-slate-400 font-medium mt-1">
            <span className="text-amber-600 font-bold">{pending}</span> Pending ·{' '}
            <span className="text-cyan-600 font-bold">{shipping}</span> In Transit
          </div>
        </div>

        {/* Sparkline Mini Chart */}
        <div className="hidden sm:block">
          <Sparkline data={sparklineData} color="#3B82F6" width={100} height={32} />
        </div>
      </div>
    </Card>
  )
}
