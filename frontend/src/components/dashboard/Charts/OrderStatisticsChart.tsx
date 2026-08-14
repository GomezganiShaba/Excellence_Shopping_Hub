import React from 'react'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'
import { Doughnut } from 'react-chartjs-2'
import type { OrderStatistic } from '../../../types/dashboard.types'

ChartJS.register(ArcElement, Tooltip, Legend)

interface OrderStatisticsChartProps {
  data: OrderStatistic[]
}

const STATUS_COLOR_MAP: Record<string, string> = {
  Pending: '#F59E0B',
  Sourcing: '#3B82F6',
  Purchasing: '#6366F1',
  'Quality Control': '#8B5CF6',
  quality_control: '#8B5CF6',
  Shipping: '#06B6D4',
  Delivered: '#10B981',
  Cancelled: '#EF4444',
}

export const OrderStatisticsChart: React.FC<OrderStatisticsChartProps> = ({ data }) => {
  if (!data || data.length === 0) {
    return <p className="text-xs text-slate-400 text-center py-10">No order statistics data available.</p>
  }

  const formattedData = data.map((item) => {
    let label = item.status
    if (label.toLowerCase() === 'quality_control') label = 'Quality Control'
    else label = label.charAt(0).toUpperCase() + label.slice(1).replace('_', ' ')
    return {
      label,
      count: item.count,
      color: STATUS_COLOR_MAP[label] || '#94A3B8',
    }
  })

  const labels = formattedData.map((d) => d.label)
  const counts = formattedData.map((d) => d.count)
  const bgColors = formattedData.map((d) => d.color)

  const chartData = {
    labels,
    datasets: [
      {
        data: counts,
        backgroundColor: bgColors,
        borderWidth: 2,
        borderColor: '#FFFFFF',
        hoverOffset: 6,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right' as const,
        labels: {
          usePointStyle: true,
          boxWidth: 10,
          padding: 14,
          font: {
            size: 11,
            weight: 'bold' as const,
          },
        },
      },
      tooltip: {
        callbacks: {
          label: (context: any) => {
            const val = context.raw || 0
            const total = counts.reduce((a, b) => a + b, 0)
            const pct = total > 0 ? ((val / total) * 100).toFixed(1) : 0
            return ` ${context.label}: ${val} orders (${pct}%)`
          },
        },
      },
    },
    cutout: '72%',
  }

  return (
    <div className="h-64 relative flex items-center justify-center">
      <Doughnut data={chartData} options={options} />
    </div>
  )
}
