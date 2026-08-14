import React, { useState, useEffect } from 'react'
import { Card } from '../../common/UI/Card/Card'
import { Badge } from '../../common/UI/Badge/Badge'
import { MagnifyingGlassIcon, UserPlusIcon, CheckCircleIcon, XCircleIcon } from '@heroicons/react/24/outline'
import { apiClient } from '../../../api/client'
import { toast } from 'react-hot-toast'

interface AdminUser {
  id: string
  name: string
  email: string
  role: string
  is_active: boolean
  last_login_at?: string
}

export const UserManagementPanel: React.FC = () => {
  const [users, setUsers] = useState<AdminUser[]>([])
  const [query, setQuery] = useState('')
  const [isLoading, setIsLoading] = useState(true)

  const fetchUsers = async () => {
    try {
      setIsLoading(true)
      const { data } = await apiClient.get('/admin/users')
      setUsers(data.data || data || [])
    } catch {
      // Fallback sample users if non-admin or offline
      setUsers([
        { id: '1', name: 'System Administrator', email: 'admin@excellencehub.com', role: 'admin', is_active: true },
        { id: '2', name: 'Operations Manager', email: 'ops@excellence.com', role: 'manager', is_active: true },
        { id: '3', name: 'Sales Staff', email: 'sales@excellence.com', role: 'staff', is_active: true },
        { id: '4', name: 'Demo Staff', email: 'demo@excellencehub.com', role: 'staff', is_active: true },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  const handleToggleStatus = async (user: AdminUser) => {
    try {
      const updatedStatus = !user.is_active
      await apiClient.put(`/admin/users/${user.id}`, { ...user, is_active: updatedStatus })
      setUsers((prev) =>
        prev.map((u) => (u.id === user.id ? { ...u, is_active: updatedStatus } : u))
      )
      toast.success(`User ${user.email} ${updatedStatus ? 'activated' : 'deactivated'}`)
    } catch {
      toast.error('Failed to update user status')
    }
  }

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(query.toLowerCase()) ||
      u.email.toLowerCase().includes(query.toLowerCase()) ||
      u.role.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <Card className="bg-white border border-slate-100 shadow-sm p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-bold text-slate-800">User Management & Access Control</h3>
          <p className="text-xs text-slate-400">Admin control panel for staff accounts, roles, and status toggles.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search users..."
              className="pl-9 pr-3 py-1.5 text-xs border border-slate-200 rounded-xl bg-slate-50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#f58926]"
            />
            <MagnifyingGlassIcon className="w-4 h-4 text-slate-400 absolute left-3 top-2" />
          </div>
          <button
            onClick={() => toast.success('Open create user modal from Settings')}
            className="flex items-center gap-1.5 bg-[#f58926] hover:bg-[#d97316] text-white text-xs font-bold px-3 py-1.5 rounded-xl transition-all shadow-md shadow-[#f58926]/20"
          >
            <UserPlusIcon className="w-4 h-4" />
            Add User
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-slate-100 text-slate-400 font-semibold uppercase tracking-wider">
              <th className="py-3 px-4">User</th>
              <th className="py-3 px-4">Role</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50 text-slate-600 font-medium">
            {isLoading ? (
              <tr>
                <td colSpan={4} className="py-6 text-center text-slate-400">Loading users...</td>
              </tr>
            ) : filteredUsers.length === 0 ? (
              <tr>
                <td colSpan={4} className="py-6 text-center text-slate-400">No users match query.</td>
              </tr>
            ) : (
              filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="py-3 px-4">
                    <div className="font-bold text-slate-800">{user.name}</div>
                    <div className="text-[11px] text-slate-400 font-normal">{user.email}</div>
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${
                        user.role === 'admin'
                          ? 'bg-purple-100 text-purple-700'
                          : user.role === 'manager'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {user.role}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <Badge variant={user.is_active ? 'success' : 'error'} size="sm">
                      {user.is_active ? 'Active ✅' : 'Inactive ❌'}
                    </Badge>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => handleToggleStatus(user)}
                      className="text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
                    >
                      {user.is_active ? (
                        <span className="flex items-center justify-end gap-1 text-amber-600 hover:text-amber-800">
                          <XCircleIcon className="w-4 h-4" /> Deactivate
                        </span>
                      ) : (
                        <span className="flex items-center justify-end gap-1 text-emerald-600 hover:text-emerald-800">
                          <CheckCircleIcon className="w-4 h-4" /> Activate
                        </span>
                      )}
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
