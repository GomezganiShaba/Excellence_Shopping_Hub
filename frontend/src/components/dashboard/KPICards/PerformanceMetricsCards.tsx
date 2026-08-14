import React from 'react'
import { Card } from '../../common/UI/Card/Card'
import { Sparkline } from '../../common/UI/Sparkline'
import {
  CurrencyDollarIcon,
  ShoppingBagIcon,
  CheckBadgeIcon,
  BriefcaseIcon,
  ArrowTrendingUpIcon,
  ArrowUpRightIcon,
} from '@heroicons/react/24/outline'

interface PerformanceMetricsCardsProps {
  metrics?: {
    avgOrderValue?: number
    ordersPerDay?: number
    retentionRate?: number
    productivityScore?: number
    conversionRate?: number
  }
}

export const PerformanceMetricsCards: React.FC<PerformanceMetricsCardsProps> = ({
  metrics = {
    avgOrderValue: 119.44,
    ordersPerDay: 9.4,
    retentionRate: 92.4,
    productivityScore: 94,
    conversionRate: 18.6,
  },
}) => {
  const cards = [
    {
      title: 'Average Order Value',
      value: `$${metrics.avgOrderValue?.toFixed(2)}`,
      change: '+5.2%',
      trend: [105, 108, 112, 110, 114, 117, 119.44],
      icon: CurrencyDollarIcon,
      color: 'text-emerald-600 bg-emerald-50 border-emerald-100',
    },
    {
      title: 'Orders Per Day',
      value: `${metrics.ordersPerDay} / day`,
      change: '+1.8%',
      trend: [7.5, 8.0, 8.2, 8.9, 9.1, 9.2, 9.4],
      icon: ShoppingBagIcon,
      color: 'text-blue-600 bg-blue-50 border-blue-100',
    },
    {
      title: 'Client Retention',
      value: `${metrics.retentionRate}%`,
      change: '+2.1%',
      trend: [88, 89, 90, 91, 91.5, 92, 92.4],
      icon: CheckBadgeIcon,
      color: 'text-purple-600 bg-purple-50 border-purple-100',
    },
    {
      title: 'Productivity Score',
      value: `${metrics.productivityScore}/100`,
      change: 'High',
      trend: [85, 87, 88, 90, 92, 93, 94],
      icon: BriefcaseIcon,
      color: 'text-amber-600 bg-amber-50 border-amber-100',
    },
    {
      title: 'Conversion Rate',
      value: `${metrics.conversionRate}%`,
      change: '+1.4%',
      trend: [15.2, 16.0, 16.8, 17.5, 18.0, 18.2, 18.6],
      icon: ArrowTrendingUpIcon,
      color: 'text-cyan-600 bg-cyan-50 border-cyan-100',
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {cards.map((card, idx) => {
        const Icon = card.icon
        return (
          <Card key={idx} className="bg-white border border-slate-100 shadow-sm p-4 space-y-3 hover:shadow-md transition-all duration-200">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 truncate">{card.title}</span>
              <div className={`p-2 rounded-xl border ${card.color}`}>
                <Icon className="w-4 h-4" />
              </div>
            </div>

            <div className="flex items-end justify-between">
              <div>
                <div className="text-xl font-black text-slate-800 tracking-tight">{card.value}</div>
                <div className="flex items-center gap-1 mt-1">
                  <span className="inline-flex items-center text-[10px] font-extrabold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-100">
                    <ArrowUpRightIcon className="w-2.5 h-2.5 mr-0.5" />
                    {card.change}
                  </span>
                </div>
              </div>
              <div className="hidden sm:block opacity-80">
                <Sparkline data={card.trend} color="#f58926" width={60} height={24} />
              </div>
            </div>
          </Card>
        )
      })}
    </div>
  )
}
