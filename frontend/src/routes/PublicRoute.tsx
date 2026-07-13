import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
export function PublicRoute() { const { user, ready } = useAuth(); if (!ready) return <p>Loading…</p>; return user ? <Navigate to="/" replace /> : <Outlet /> }
