import React, { useState } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend,
} from 'chart.js'
import { Line } from 'react-chartjs-2'
import type { RevenueTrendPoint, CurrencyCode } from '../../../types/dashboard.types'
import { formatCurrency } from '../../../utils/currency'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend
)

interface RevenueTrendChartProps {
  data: RevenueTrendPoint[]
  currency?: CurrencyCode
}

export const RevenueTrendChart: React.FC<RevenueTrendChartProps> = ({
  data,
  currency = 'USD',
}) => {
  const [timeframe, setTimeframe] = useState<'daily' | 'weekly' | 'monthly'>('daily')

  if (!data || data.length === 0) {
    return <p className="text-xs text-slate-400 text-center py-10">No revenue trend data available.</p>
  }

  const labels = data.map((d) => d.date)
  const rawValues = data.map((d) => d.value)

  const chartData = {
    labels,
    datasets: [
      {
        label: 'Revenue',
        data: rawValues,
        fill: true,
        borderColor: '#f58926',
        backgroundColor: (context: any) => {
          const ctx = context.chart.ctx
          const gradient = ctx.createLinearGradient(0, 0, 0, 240)
          gradient.addColorStop(0, 'rgba(245, 137, 38, 0.35)')
          gradient.addColorStop(1, 'rgba(245, 137, 38, 0.0)')
          return gradient
        },
        borderWidth: 3,
        tension: 0.35,
        pointBackgroundColor: '#f58926',
        pointBorderColor: '#FFFFFF',
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 7,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: (context: any) => ` Revenue: ${formatCurrency(context.raw || 0, currency)}`,
        },
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          font: {
            size: 10,
          },
          color: '#94A3B8',
        },
      },
      y: {
        grid: {
          color: '#F1F5F9',
        },
        ticks: {
          font: {
            size: 10,
          },
          color: '#94A3B8',
          callback: (value: any) => formatCurrency(Number(value), currency),
        },
      },
    },
  }

  return (
    <div className="space-y-3">
      {/* Header View Filter */}
      <div className="flex items-center justify-between">
        <span className="text-xs text-slate-400 font-medium">Daily Monthly Performance Overview</span>
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
          {(['daily', 'weekly', 'monthly'] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => setTimeframe(mode)}
              className={`px-2.5 py-1 text-[11px] font-bold rounded-lg uppercase tracking-wider transition-all ${
                timeframe === mode
                  ? 'bg-white text-[#f58926] shadow-sm'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      <div className="h-64">
        <Line data={chartData} options={options} />
      </div>
    </div>
  )
}
