export interface RevenueTrendPoint {
  date: string
  value: number
}

export interface OrderStatistic {
  status: string
  raw_status?: string
  count: number
}

export interface LoginAttempt {
  id: string
  email: string
  device_name: string
  ip_address: string
  user_agent: string
  was_successful: boolean
  created_at: string
}

export interface SparklineData {
  revenue: number[]
  orders: number[]
  clients: number[]
  profit: number[]
}

export interface SystemHealthData {
  database: string
  cache: string
  queue: string
  storage_used: number
  api_latency_ms: number
}

export interface DashboardData {
  totalRevenue: number
  revenueChange: number
  activeOrders: number
  orderBreakdown: Record<string, number>
  totalClients: number
  newClients: number
  profitMargin: number
  totalCost: number
  revenueTrend: RevenueTrendPoint[]
  orderStats: OrderStatistic[]
  sparklines?: SparklineData
  recentOrders: Array<Record<string, unknown>>
  recentLoginAttempts: LoginAttempt[]
  systemHealth?: SystemHealthData
}

export type CurrencyCode = 'ZAR' | 'USD' | 'EUR'

export interface CurrencyOption {
  code: CurrencyCode
  symbol: string
  rate: number // Rate relative to ZAR/base
  label: string
}
