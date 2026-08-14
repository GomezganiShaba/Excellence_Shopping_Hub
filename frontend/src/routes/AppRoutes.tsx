import { Route, Routes } from 'react-router-dom'
import { ClientDetailsPage } from '../pages/ClientDetailsPage'
import { ClientsPage } from '../pages/ClientsPage'
import { CreateOrderPage } from '../pages/CreateOrderPage'
import { DashboardPage } from '../pages/DashboardPage'
import { OrderDetailsPage } from '../pages/OrderDetailsPage'
import { OrdersPage } from '../pages/OrdersPage'
import { ReportsPage } from '../pages/ReportsPage'
import { SettingsPage } from '../pages/SettingsPage'
import { ForgotPasswordPage } from '../pages/Auth/ForgotPasswordPage'
import { ResetPasswordPage } from '../pages/Auth/ResetPasswordPage'
import { LoginPage } from '../pages/Auth/LoginPage'
import { AuthPage } from '../pages/AuthPage'
import { PrivateRoute } from './PrivateRoute'
import { PublicRoute } from './PublicRoute'

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicRoute />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
      </Route>

      <Route element={<PrivateRoute />}>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/orders/new" element={<CreateOrderPage />} />
        <Route path="/orders/:id" element={<OrderDetailsPage />} />
        <Route path="/clients" element={<ClientsPage />} />
        <Route path="/clients/:id" element={<ClientDetailsPage />} />
        <Route path="/reports" element={<ReportsPage />} />
        <Route path="/settings" element={<SettingsPage defaultTab="profile" />} />
        <Route path="/users" element={<SettingsPage defaultTab="users" />} />
        <Route path="/system-config" element={<SettingsPage defaultTab="config" />} />
        <Route path="/oversight" element={<SettingsPage defaultTab="oversight" />} />
        <Route path="/security" element={<SettingsPage defaultTab="security" />} />
        <Route path="/system-health" element={<SettingsPage defaultTab="maintenance" />} />
        <Route path="/audit-logs" element={<SettingsPage defaultTab="audit" />} />
      </Route>

      <Route path="*" element={<AuthPage />} />
    </Routes>
  )
}
