import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
export function PrivateRoute() { const { user, ready } = useAuth(); if (!ready) return <p>Loading…</p>; return user ? <Outlet /> : <Navigate to="/login" replace /> }
