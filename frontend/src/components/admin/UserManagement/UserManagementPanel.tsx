import React, { useState, useEffect } from 'react'
import { Card } from '../../common/UI/Card/Card'
import { Badge } from '../../common/UI/Badge/Badge'
<<<<<<< HEAD
import { 
  MagnifyingGlassIcon, 
  UserPlusIcon, 
  CheckCircleIcon, 
  XCircleIcon,
  TrashIcon,
  KeyIcon,
  ClipboardDocumentIcon,
  EnvelopeIcon
} from '@heroicons/react/24/outline'
import { apiClient } from '../../../api/client'
import { settingsApi } from '../../../api/settings/settingsApi'
import { toast } from 'react-hot-toast'
import { FormInput } from '../../common/UI/Input/FormInput'
import { GradientButton } from '../../common/UI/Button/GradientButton'
=======
import { MagnifyingGlassIcon, UserPlusIcon, CheckCircleIcon, XCircleIcon } from '@heroicons/react/24/outline'
import { apiClient } from '../../../api/client'
import { toast } from 'react-hot-toast'
>>>>>>> 09465e87183d1438295740e1002a2606739bd01a

interface AdminUser {
  id: string
  name: string
  email: string
  role: string
<<<<<<< HEAD
  phone?: string
  is_active: boolean
  must_change_password?: boolean
=======
  is_active: boolean
>>>>>>> 09465e87183d1438295740e1002a2606739bd01a
  last_login_at?: string
}

export const UserManagementPanel: React.FC = () => {
  const [users, setUsers] = useState<AdminUser[]>([])
  const [query, setQuery] = useState('')
  const [isLoading, setIsLoading] = useState(true)

<<<<<<< HEAD
  // Create User Modal State
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [formName, setFormName] = useState('')
  const [formEmail, setFormEmail] = useState('')
  const [formRole, setFormRole] = useState('staff')
  const [formPhone, setFormPhone] = useState('')
  const [autoGeneratePassword, setAutoGeneratePassword] = useState(true)
  const [formCustomPassword, setFormCustomPassword] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Success Credential Reveal Modal State
  const [credentialResult, setCredentialResult] = useState<{
    name: string
    email: string
    role: string
    temporary_password?: string
  } | null>(null)

  // Reset Password Modal State
  const [showResetModal, setShowResetModal] = useState(false)
  const [resetTargetUser, setResetTargetUser] = useState<AdminUser | null>(null)
  const [newPasswordVal, setNewPasswordVal] = useState('')
  const [isResetting, setIsResetting] = useState(false)

=======
>>>>>>> 09465e87183d1438295740e1002a2606739bd01a
  const fetchUsers = async () => {
    try {
      setIsLoading(true)
      const { data } = await apiClient.get('/admin/users')
      setUsers(data.data || data || [])
    } catch {
<<<<<<< HEAD
      // Fallback sample users if offline
      setUsers([
        { id: '1', name: 'System Administrator', email: 'admin@excellencehub.com', role: 'admin', is_active: true },
        { id: '2', name: 'Operations Manager', email: 'ops@excellence.com', role: 'manager', is_active: true },
        { id: '3', name: 'Sales Personnel', email: 'sales@excellence.com', role: 'sales', is_active: true },
        { id: '4', name: 'Support Staff', email: 'staff@excellence.com', role: 'staff', is_active: true },
=======
      // Fallback sample users if non-admin or offline
      setUsers([
        { id: '1', name: 'System Administrator', email: 'admin@excellencehub.com', role: 'admin', is_active: true },
        { id: '2', name: 'Operations Manager', email: 'ops@excellence.com', role: 'manager', is_active: true },
        { id: '3', name: 'Sales Staff', email: 'sales@excellence.com', role: 'staff', is_active: true },
        { id: '4', name: 'Demo Staff', email: 'demo@excellencehub.com', role: 'staff', is_active: true },
>>>>>>> 09465e87183d1438295740e1002a2606739bd01a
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

<<<<<<< HEAD
  const handleDeleteUser = async (user: AdminUser) => {
    if (!window.confirm(`Are you sure you want to permanently delete ${user.name} (${user.email})?`)) {
      return
    }
    try {
      await settingsApi.deleteUser(user.id)
      setUsers((prev) => prev.filter((u) => u.id !== user.id))
      toast.success(`User ${user.email} deleted successfully.`)
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to delete user.')
    }
  }

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      const payload: Record<string, any> = {
        name: formName,
        email: formEmail,
        role: formRole,
        phone: formPhone || undefined,
        is_active: true,
      }

      if (!autoGeneratePassword && formCustomPassword.trim()) {
        payload.password = formCustomPassword.trim()
      }

      const res = await settingsApi.createUser(payload)
      const createdUser = res.data.user || res.data
      const tempPass = res.data.temporary_password || payload.password || 'Auto-generated & emailed'

      toast.success(`User ${formEmail} created successfully!`)
      setShowCreateModal(false)
      
      // Show credentials reveal modal
      setCredentialResult({
        name: createdUser.name,
        email: createdUser.email,
        role: createdUser.role,
        temporary_password: tempPass,
      })

      // Reset form
      setFormName('')
      setFormEmail('')
      setFormRole('staff')
      setFormPhone('')
      setFormCustomPassword('')
      setAutoGeneratePassword(true)

      fetchUsers()
    } catch (err: any) {
      const errMsg = err.response?.data?.message || 'Failed to create user account.'
      toast.error(errMsg)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!resetTargetUser) return
    setIsResetting(true)
    try {
      await settingsApi.adminResetPassword(resetTargetUser.id, { password: newPasswordVal })
      toast.success(`Password reset successfully for ${resetTargetUser.name}.`)
      setShowResetModal(false)
      setNewPasswordVal('')
      setResetTargetUser(null)
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to reset password.')
    } finally {
      setIsResetting(false)
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast.success('Credentials copied to clipboard!')
  }

=======
>>>>>>> 09465e87183d1438295740e1002a2606739bd01a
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
<<<<<<< HEAD
          <p className="text-xs text-slate-400">Admin control panel for staff accounts, roles, and automated credential generation.</p>
=======
          <p className="text-xs text-slate-400">Admin control panel for staff accounts, roles, and status toggles.</p>
>>>>>>> 09465e87183d1438295740e1002a2606739bd01a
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
<<<<<<< HEAD
            onClick={() => setShowCreateModal(true)}
=======
            onClick={() => toast.success('Open create user modal from Settings')}
>>>>>>> 09465e87183d1438295740e1002a2606739bd01a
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
<<<<<<< HEAD
              <th className="py-3 px-4">Security Status</th>
=======
>>>>>>> 09465e87183d1438295740e1002a2606739bd01a
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50 text-slate-600 font-medium">
            {isLoading ? (
              <tr>
<<<<<<< HEAD
                <td colSpan={5} className="py-6 text-center text-slate-400">Loading users...</td>
              </tr>
            ) : filteredUsers.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-6 text-center text-slate-400">No users match query.</td>
=======
                <td colSpan={4} className="py-6 text-center text-slate-400">Loading users...</td>
              </tr>
            ) : filteredUsers.length === 0 ? (
              <tr>
                <td colSpan={4} className="py-6 text-center text-slate-400">No users match query.</td>
>>>>>>> 09465e87183d1438295740e1002a2606739bd01a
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
<<<<<<< HEAD
                          : user.role === 'sales'
                          ? 'bg-emerald-100 text-emerald-700'
=======
>>>>>>> 09465e87183d1438295740e1002a2606739bd01a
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
<<<<<<< HEAD
                  <td className="py-3 px-4">
                    {user.must_change_password ? (
                      <span className="text-[11px] font-semibold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-lg border border-amber-200">
                        Temp Password (Pending Change)
                      </span>
                    ) : (
                      <span className="text-[11px] font-medium text-slate-500">
                        Verified Credentials
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-right space-x-2">
                    <button
                      onClick={() => {
                        setResetTargetUser(user)
                        setShowResetModal(true)
                      }}
                      className="text-xs font-semibold text-amber-600 hover:text-amber-800 p-1"
                      title="Reset Password"
                    >
                      <KeyIcon className="w-4 h-4 inline" />
                    </button>
                    <button
                      onClick={() => handleToggleStatus(user)}
                      className="text-xs font-semibold text-slate-600 hover:text-slate-900 p-1"
                      title={user.is_active ? 'Deactivate User' : 'Activate User'}
                    >
                      {user.is_active ? (
                        <XCircleIcon className="w-4 h-4 text-slate-400 hover:text-amber-600 inline" />
                      ) : (
                        <CheckCircleIcon className="w-4 h-4 text-emerald-600 inline" />
                      )}
                    </button>
                    <button
                      onClick={() => handleDeleteUser(user)}
                      className="text-xs font-semibold text-red-500 hover:text-red-700 p-1"
                      title="Delete User"
                    >
                      <TrashIcon className="w-4 h-4 inline" />
                    </button>
=======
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
>>>>>>> 09465e87183d1438295740e1002a2606739bd01a
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
<<<<<<< HEAD

      {/* CREATE USER MODAL */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 w-full max-w-md shadow-2xl space-y-5 border border-slate-100">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-orange-100 text-[#f58926] flex items-center justify-center font-bold">
                  <UserPlusIcon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-800">Add New System User</h3>
              </div>
              <button
                onClick={() => setShowCreateModal(false)}
                className="text-slate-400 hover:text-slate-600 font-bold text-lg"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleCreateUser} className="space-y-4 text-left">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. John Doe"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#f58926]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="e.g. user@excellencehub.com"
                  value={formEmail}
                  onChange={(e) => setFormEmail(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#f58926]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Assigned Role</label>
                <select
                  value={formRole}
                  onChange={(e) => setFormRole(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#f58926]"
                >
                  <option value="manager">Manager (Operations & Reports)</option>
                  <option value="sales">Sales (Orders & Clients)</option>
                  <option value="staff">Staff (Logistics & Support)</option>
                  <option value="admin">Administrator (Full Access)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g. +1 555 123 4567"
                  value={formPhone}
                  onChange={(e) => setFormPhone(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#f58926]"
                />
              </div>

              <div className="bg-orange-50/60 border border-orange-200/60 p-3 rounded-2xl space-y-2">
                <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-800">
                  <input
                    type="checkbox"
                    checked={autoGeneratePassword}
                    onChange={(e) => setAutoGeneratePassword(e.target.checked)}
                    className="rounded text-[#f58926] focus:ring-[#f58926]"
                  />
                  <span>Auto-generate secure temporary password</span>
                </label>
                <p className="text-[11px] text-slate-500 pl-5">
                  The system will generate a strong temporary password and email it directly to the user. They will be prompted to choose their own password on first login.
                </p>

                {!autoGeneratePassword && (
                  <div className="pt-2">
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Custom Temporary Password</label>
                    <input
                      type="password"
                      placeholder="Min. 8 characters (mixed case, numbers, symbol)"
                      value={formCustomPassword}
                      onChange={(e) => setFormCustomPassword(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#f58926]"
                    />
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-800 bg-slate-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-4 py-2 text-xs font-bold text-white bg-[#f58926] hover:bg-[#d97316] rounded-xl shadow-md shadow-[#f58926]/20 transition-all disabled:opacity-50"
                >
                  {isSubmitting ? 'Creating User...' : 'Create Account & Send Email'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CREDENTIAL REVEAL MODAL */}
      {credentialResult && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 w-full max-w-md shadow-2xl space-y-5 border border-slate-100 text-left">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                <CheckCircleIcon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-800">User Account Created!</h3>
                <p className="text-xs text-slate-400">Credentials have been generated and dispatched.</p>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Name:</span>
                <span className="font-semibold text-slate-800">{credentialResult.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Email:</span>
                <span className="font-semibold text-slate-800">{credentialResult.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Role:</span>
                <span className="font-semibold text-slate-800 capitalize">{credentialResult.role}</span>
              </div>
              <div className="pt-2 border-t border-slate-200 flex justify-between items-center">
                <span className="text-slate-400 font-medium">Temporary Password:</span>
                <span className="font-mono font-bold text-[#f58926] bg-orange-50 px-2 py-0.5 rounded border border-orange-200">
                  {credentialResult.temporary_password}
                </span>
              </div>
            </div>

            <div className="text-[11px] text-slate-500 flex items-center gap-1.5 bg-blue-50 text-blue-700 p-3 rounded-xl border border-blue-100">
              <EnvelopeIcon className="w-4 h-4 flex-shrink-0" />
              <span>A welcome email with login instructions was sent to {credentialResult.email}.</span>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => copyToClipboard(`Email: ${credentialResult.email}\nTemporary Password: ${credentialResult.temporary_password}`)}
                className="flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl"
              >
                <ClipboardDocumentIcon className="w-4 h-4" />
                Copy Credentials
              </button>
              <button
                onClick={() => setCredentialResult(null)}
                className="flex-1 py-2 text-xs font-bold text-white bg-[#f58926] hover:bg-[#d97316] rounded-xl"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* RESET PASSWORD MODAL */}
      {showResetModal && resetTargetUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl space-y-4 border border-slate-100 text-left">
            <h3 className="text-base font-bold text-slate-800">Reset Password for {resetTargetUser.name}</h3>
            <form onSubmit={handleResetPassword} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">New Temporary Password</label>
                <input
                  type="password"
                  required
                  placeholder="Min. 8 characters (letters, numbers, symbol)"
                  value={newPasswordVal}
                  onChange={(e) => setNewPasswordVal(e.target.value)}
                  className="w-full px-3 py-2 text-xs border border-slate-200 rounded-xl bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#f58926]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowResetModal(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 bg-slate-100 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isResetting}
                  className="px-4 py-2 text-xs font-bold text-white bg-amber-500 hover:bg-amber-600 rounded-xl shadow-md transition-all disabled:opacity-50"
                >
                  {isResetting ? 'Resetting...' : 'Confirm Reset Password'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
=======
>>>>>>> 09465e87183d1438295740e1002a2606739bd01a
    </Card>
  )
}
