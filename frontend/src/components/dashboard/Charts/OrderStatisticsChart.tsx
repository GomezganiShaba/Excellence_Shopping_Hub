import { Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

interface OrderStatisticsChartProps {
  data: Array<{ status: string; count: number }>;
}

export function OrderStatisticsChart({ data }: OrderStatisticsChartProps) {
  if (!data || data.length === 0) {
    return <p className="text-sm text-slate-400 py-6 text-center">No order statistics available.</p>;
  }

  // Map status colors for visual consistency
  const statusColors: Record<string, string> = {
    pending: '#f59e0b',     // Amber
    processing: '#3b82f6',  // Blue
    completed: '#10b981',   // Emerald
    cancelled: '#ef4444',   // Red
  };

  const labels = data.map((stat) => stat.status.charAt(0).toUpperCase() + stat.status.slice(1));
  const counts = data.map((stat) => stat.count);
  const backgroundColors = data.map((stat) => statusColors[stat.status.toLowerCase()] || '#94a3b8');

  const chartData = {
    labels,
    datasets: [
      {
        data: counts,
        backgroundColor: backgroundColors,
        borderWidth: 2,
        borderColor: '#ffffff',
        hoverOffset: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right' as const,
        labels: {
          color: '#475569',
          font: { family: 'Inter', size: 11, weight: 'semibold' as const },
          usePointStyle: true,
          pointStyle: 'circle',
          padding: 16,
        },
      },
      tooltip: {
        backgroundColor: '#0f172a',
        padding: 10,
        cornerRadius: 8,
        titleColor: '#ffffff',
        titleFont: { family: 'Inter', weight: 'bold' as const },
        bodyColor: '#e2e8f0',
        bodyFont: { family: 'Inter' },
        displayColors: true,
      },
    },
    cutout: '65%',
  };

  return (
    <div className="h-64 w-full relative flex items-center justify-center">
      <Doughnut data={chartData} options={options} />
    </div>
  );
}
