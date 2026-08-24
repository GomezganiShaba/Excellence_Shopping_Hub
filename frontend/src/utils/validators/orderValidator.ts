export function validateOrder(order: { clientId?: string; total?: number }) { return Boolean(order.clientId) && typeof order.total === 'number' && order.total >= 0 }
