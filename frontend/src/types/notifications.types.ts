export interface AppNotification {
  id: string
  user_id: string | null
  type: 'order' | 'inventory' | 'payment' | 'shipping' | 'user' | 'info'
  title: string
  message: string
  is_read: boolean
  link?: string
  created_at: string
}
