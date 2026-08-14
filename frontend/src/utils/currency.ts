import type { CurrencyCode, CurrencyOption } from '../types/dashboard.types'

export const CURRENCIES: Record<CurrencyCode, CurrencyOption> = {
  ZAR: { code: 'ZAR', symbol: 'R', rate: 1.0, label: 'ZAR (R)' },
  USD: { code: 'USD', symbol: '$', rate: 0.054, label: 'USD ($)' },
  EUR: { code: 'EUR', symbol: '€', rate: 0.049, label: 'EUR (€)' },
}

export function formatCurrency(amount: number, currency: CurrencyCode = 'USD'): string {
  const curr = CURRENCIES[currency] || CURRENCIES.USD
  const converted = amount * curr.rate
  return `${curr.symbol}${converted.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}
