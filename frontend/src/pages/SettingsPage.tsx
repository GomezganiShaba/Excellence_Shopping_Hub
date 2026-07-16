import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '../components/common/Layout/DashboardLayout';
import { useAuth } from '../hooks/useAuth';
import { settingsApi } from '../api/settings/settingsApi';
import { toast } from 'react-hot-toast';
import { 
  UserIcon, 
  KeyIcon, 
  UsersIcon, 
  ListBulletIcon, 
  TrashIcon, 
  PencilIcon,
  PlusIcon
} from '@heroicons/react/24/outline';

interface SystemUser {
  id: string;
  name: string;
  email: string;
  role: string;
  phone: string | null;
  is_active: boolean;
  last_login_at: string | null;
}

interface AuditLogEntry {
  id: string;
  event: string;
  auditable_type: string;
  auditable_id: string;
  ip_address: string | null;
  user_agent: string | null;
  old_values: Record<string, any> | null;
  new_values: Record<string, any> | null;
  created_at: string;
  user: {
    name: string;
    email: string;
  } | null;
}

export const SettingsPage: React.FC = () => {
  const { user, ready } = useAuth();
  const [activeTab, setActiveTab] = useState<'profile' | 'users' | 'audit'>('profile');
  
  // Profile state
  const [profileName, setProfileName] = useState('');
  const [profileEmail, setProfileEmail] = useState('');
  const [profilePhone, setProfilePhone] = useState('');
  
  // Password state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  // Users state
  const [usersList, setUsersList] = useState<SystemUser[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [showUserModal, setShowUserModal] = useState(false);
  const [editingUser, setEditingUser] = useState<SystemUser | null>(null);
  
  // User Form state
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formPassword, setFormPassword] = useState('');
  const [formConfirmPassword, setFormConfirmPassword] = useState('');
  const [formRole, setFormRole] = useState('staff');
  const [formPhone, setFormPhone] = useState('');
  const [formIsActive, setFormIsActive] = useState(true);

  // Audit Logs state
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>([]);
  const [loadingLogs, setLoadingLogs] = useState(false);
  const [expandedLogId, setExpandedLogId] = useState<string | null>(null);

  // Load Profile Details
  useEffect(() => {
    if (user) {
      setProfileName(user.name || '');
      setProfileEmail(user.email || '');
      setProfilePhone(user.phone || '');
    }
  }, [user]);

  // Load Users List if tab changes to Users
  const loadUsers = async () => {
    setLoadingUsers(true);
    try {
      const response = await settingsApi.getUsers();
      setUsersList(response.data.data || response.data);
    } catch (error: any) {
      toast.error('Failed to load users.');
    } finally {
      setLoadingUsers(false);
    }
  };

  // Load Audit Logs if tab changes to Audit
  const loadAuditLogs = async () => {
    setLoadingLogs(true);
    try {
      const response = await settingsApi.getAuditLogs();
      setAuditLogs(response.data.data || response.data);
    } catch (error: any) {
      toast.error('Failed to load audit logs.');
    } finally {
      setLoadingLogs(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'users' && user?.role === 'admin') {
      loadUsers();
    } else if (activeTab === 'audit' && (user?.role === 'admin' || user?.role === 'manager')) {
      loadAuditLogs();
    }
  }, [activeTab, user]);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await settingsApi.updateProfile({
        name: profileName,
        email: profileEmail,
        phone: profilePhone,
      });
      toast.success('Profile updated successfully.');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to update profile.');
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      toast.error('Passwords do not match.');
      return;
    }
    try {
      await settingsApi.updatePassword({
        current_password: currentPassword,
        password: newPassword,
        password_confirmation: confirmPassword,
      });
      toast.success('Password updated successfully.');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to update password.');
    }
  };

  const handleSaveUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser && formPassword !== formConfirmPassword) {
      toast.error('Passwords do not match.');
      return;
    }

    const payload: Record<string, any> = {
      name: formName,
      email: formEmail,
      role: formRole,
      phone: formPhone,
      is_active: formIsActive,
    };

    if (formPassword) {
      payload.password = formPassword;
      payload.password_confirmation = formConfirmPassword;
    }

    try {
      if (editingUser) {
        await settingsApi.updateUser(editingUser.id, payload);
        toast.success('User updated successfully.');
      } else {
        await settingsApi.createUser(payload);
        toast.success('User created successfully.');
      }
      setShowUserModal(false);
      loadUsers();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to save user.');
    }
  };

  const handleEditUserClick = (targetUser: SystemUser) => {
    setEditingUser(targetUser);
    setFormName(targetUser.name);
    setFormEmail(targetUser.email);
    setFormRole(targetUser.role);
    setFormPhone(targetUser.phone || '');
    setFormIsActive(targetUser.is_active);
    setFormPassword('');
    setFormConfirmPassword('');
    setShowUserModal(true);
  };

  const handleAddUserClick = () => {
    setEditingUser(null);
    setFormName('');
    setFormEmail('');
    setFormRole('staff');
    setFormPhone('');
    setFormIsActive(true);
    setFormPassword('');
    setFormConfirmPassword('');
    setShowUserModal(true);
  };

  const handleDeleteUser = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    try {
      await settingsApi.deleteUser(id);
      toast.success('User deleted successfully.');
      loadUsers();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to delete user.');
    }
  };

  if (!ready || !user) {
    return (
      <DashboardLayout title="Settings">
        <p className="text-gray-600">Loading settings...</p>
      </DashboardLayout>
    );
  }

  const isAdmin = user.role === 'admin';
  const isManager = user.role === 'manager';

  return (
    <DashboardLayout title="Settings">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Tabs navigation */}
        <div className="flex border-b border-gray-200 bg-white p-2 rounded-xl shadow-card">
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg transition-colors ${
              activeTab === 'profile'
                ? 'bg-excellence-gold text-white shadow-sm'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <UserIcon className="w-5 h-5" />
            Profile Settings
          </button>
          
          {isAdmin && (
            <button
              onClick={() => setActiveTab('users')}
              className={`flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg transition-colors ${
                activeTab === 'users'
                  ? 'bg-excellence-gold text-white shadow-sm'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <UsersIcon className="w-5 h-5" />
              User Management
            </button>
          )}

          {(isAdmin || isManager) && (
            <button
              onClick={() => setActiveTab('audit')}
              className={`flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg transition-colors ${
                activeTab === 'audit'
                  ? 'bg-excellence-gold text-white shadow-sm'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <ListBulletIcon className="w-5 h-5" />
              System Audit Logs
            </button>
          )}
        </div>

        {/* Profile Settings Tab */}
        {activeTab === 'profile' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Update Info */}
            <div className="bg-white p-6 rounded-xl shadow-card border border-gray-100">
              <h3 className="text-lg font-bold mb-4 text-excellence-dark flex items-center gap-2">
                <UserIcon className="w-5 h-5 text-excellence-gold" />
                Personal Information
              </h3>
              <form onSubmit={handleUpdateProfile} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Full Name</label>
                  <input
                    type="text"
                    required
                    value={profileName}
                    onChange={(e) => setProfileName(e.target.value)}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-excellence-gold focus:border-transparent text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Email Address</label>
                  <input
                    type="email"
                    required
                    value={profileEmail}
                    onChange={(e) => setProfileEmail(e.target.value)}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-excellence-gold focus:border-transparent text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Phone Number</label>
                  <input
                    type="text"
                    value={profilePhone}
                    onChange={(e) => setProfilePhone(e.target.value)}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-excellence-gold focus:border-transparent text-sm"
                    placeholder="+27 82 123 4567"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white bg-excellence-gold hover:bg-excellence-gold/90 transition-colors"
                >
                  Save Profile
                </button>
              </form>
            </div>

            {/* Change Password */}
            <div className="bg-white p-6 rounded-xl shadow-card border border-gray-100">
              <h3 className="text-lg font-bold mb-4 text-excellence-dark flex items-center gap-2">
                <KeyIcon className="w-5 h-5 text-excellence-gold" />
                Change Password
              </h3>
              <form onSubmit={handleUpdatePassword} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Current Password</label>
                  <input
                    type="password"
                    required
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-excellence-gold focus:border-transparent text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">New Password</label>
                  <input
                    type="password"
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-excellence-gold focus:border-transparent text-sm"
                    placeholder="Min 8 characters"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Confirm New Password</label>
                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-excellence-gold focus:border-transparent text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white bg-excellence-gold hover:bg-excellence-gold/90 transition-colors"
                >
                  Update Password
                </button>
              </form>
            </div>
          </div>
        )}

        {/* User Management Tab */}
        {activeTab === 'users' && isAdmin && (
          <div className="bg-white p-6 rounded-xl shadow-card border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-excellence-dark flex items-center gap-2">
                <UsersIcon className="w-5 h-5 text-excellence-gold" />
                Team Accounts
              </h3>
              <button
                onClick={handleAddUserClick}
                className="flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-excellence-gold hover:bg-excellence-gold/90 rounded-lg shadow-sm transition-colors"
              >
                <PlusIcon className="w-5 h-5" />
                Register User
              </button>
            </div>

            {loadingUsers ? (
              <p className="text-gray-500 text-sm">Loading accounts...</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-gray-600">
                  <thead className="bg-gray-50 text-gray-700 uppercase font-semibold text-xs border-b border-gray-100">
                    <tr>
                      <th className="px-6 py-3">Name</th>
                      <th className="px-6 py-3">Email</th>
                      <th className="px-6 py-3">Role</th>
                      <th className="px-6 py-3">Phone</th>
                      <th className="px-6 py-3">Status</th>
                      <th className="px-6 py-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {usersList.map((usr) => (
                      <tr key={usr.id} className="hover:bg-gray-50/50">
                        <td className="px-6 py-4 font-medium text-excellence-dark">{usr.name}</td>
                        <td className="px-6 py-4">{usr.email}</td>
                        <td className="px-6 py-4 capitalize">
                          <span className={`inline-flex px-2 py-0.5 rounded text-xs font-semibold ${
                            usr.role === 'admin' 
                              ? 'bg-purple-100 text-purple-800' 
                              : usr.role === 'manager' 
                                ? 'bg-blue-100 text-blue-800' 
                                : 'bg-gray-100 text-gray-800'
                          }`}>
                            {usr.role}
                          </span>
                        </td>
                        <td className="px-6 py-4">{usr.phone || '-'}</td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                            usr.is_active 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-red-100 text-red-800'
                          }`}>
                            {usr.is_active ? 'Active' : 'Inactive'}
                          </span>
                        </td>
                        <td className="px-6 py-4 flex gap-2">
                          <button
                            onClick={() => handleEditUserClick(usr)}
                            className="p-1 text-gray-400 hover:text-excellence-gold transition-colors"
                          >
                            <PencilIcon className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => handleDeleteUser(usr.id)}
                            className="p-1 text-gray-400 hover:text-red-600 transition-colors"
                            disabled={usr.id === user.id}
                          >
                            <TrashIcon className="w-5 h-5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Audit Logs Tab */}
        {activeTab === 'audit' && (isAdmin || isManager) && (
          <div className="bg-white p-6 rounded-xl shadow-card border border-gray-100">
            <h3 className="text-lg font-bold mb-6 text-excellence-dark flex items-center gap-2">
              <ListBulletIcon className="w-5 h-5 text-excellence-gold" />
              Operation Audit Trail
            </h3>

            {loadingLogs ? (
              <p className="text-gray-500 text-sm">Loading logs...</p>
            ) : (
              <div className="space-y-4">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm text-gray-600">
                    <thead className="bg-gray-50 text-gray-700 uppercase font-semibold text-xs border-b border-gray-100">
                      <tr>
                        <th className="px-6 py-3">Timestamp</th>
                        <th className="px-6 py-3">User</th>
                        <th className="px-6 py-3">Event</th>
                        <th className="px-6 py-3">Model</th>
                        <th className="px-6 py-3">IP Address</th>
                        <th className="px-6 py-3">Details</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {auditLogs.map((log) => (
                        <React.Fragment key={log.id}>
                          <tr className="hover:bg-gray-50/50">
                            <td className="px-6 py-4 white-space-nowrap">
                              {new Date(log.created_at).toLocaleString()}
                            </td>
                            <td className="px-6 py-4 font-medium text-excellence-dark">
                              {log.user?.name || 'System / Guest'}
                              <p className="text-xs text-gray-400 font-normal">{log.user?.email}</p>
                            </td>
                            <td className="px-6 py-4 uppercase font-semibold text-xs">
                              <span className={`inline-flex px-2 py-0.5 rounded ${
                                log.event === 'created' 
                                  ? 'bg-green-50 text-green-700' 
                                  : log.event === 'updated' 
                                    ? 'bg-yellow-50 text-yellow-700' 
                                    : 'bg-red-50 text-red-700'
                              }`}>
                                {log.event}
                              </span>
                            </td>
                            <td className="px-6 py-4 font-mono text-xs">
                              {log.auditable_type.split('\\').pop()}
                              <p className="text-[10px] text-gray-400 font-normal">{log.auditable_id}</p>
                            </td>
                            <td className="px-6 py-4 text-xs text-gray-500 font-mono">
                              {log.ip_address || '-'}
                            </td>
                            <td className="px-6 py-4">
                              <button
                                onClick={() => setExpandedLogId(expandedLogId === log.id ? null : log.id)}
                                className="text-xs font-semibold text-excellence-gold hover:underline"
                              >
                                {expandedLogId === log.id ? 'Hide Details' : 'View Changes'}
                              </button>
                            </td>
                          </tr>

                          {/* Expanded Changes View */}
                          {expandedLogId === log.id && (
                            <tr className="bg-gray-50/30">
                              <td colSpan={6} className="px-6 py-4">
                                <div className="grid grid-cols-2 gap-4 text-xs font-mono bg-slate-900 text-slate-100 p-4 rounded-lg overflow-x-auto shadow-inner border border-slate-800">
                                  <div>
                                    <h4 className="font-bold text-slate-400 mb-1">Old Values:</h4>
                                    <pre>{log.old_values ? JSON.stringify(log.old_values, null, 2) : 'None'}</pre>
                                  </div>
                                  <div>
                                    <h4 className="font-bold text-yellow-400 mb-1">New Values:</h4>
                                    <pre>{log.new_values ? JSON.stringify(log.new_values, null, 2) : 'None'}</pre>
                                  </div>
                                </div>
                              </td>
                            </tr>
                          )}
                        </React.Fragment>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* User Registration & Edit Modal */}
      {showUserModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6 space-y-4 animate-in fade-in zoom-in duration-200">
            <h3 className="text-lg font-bold text-excellence-dark">
              {editingUser ? 'Edit Account' : 'Register New User'}
            </h3>

            <form onSubmit={handleSaveUser} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Full Name</label>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-excellence-gold focus:border-transparent text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Email Address</label>
                <input
                  type="email"
                  required
                  value={formEmail}
                  onChange={(e) => setFormEmail(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-excellence-gold focus:border-transparent text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Phone</label>
                <input
                  type="text"
                  value={formPhone}
                  onChange={(e) => setFormPhone(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-excellence-gold focus:border-transparent text-sm"
                  placeholder="+27 82 123 4567"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Role</label>
                  <select
                    value={formRole}
                    onChange={(e) => setFormRole(e.target.value)}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-excellence-gold focus:border-transparent text-sm"
                  >
                    <option value="staff">Staff</option>
                    <option value="manager">Manager</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Status</label>
                  <select
                    value={formIsActive ? '1' : '0'}
                    onChange={(e) => setFormIsActive(e.target.value === '1')}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-excellence-gold focus:border-transparent text-sm"
                  >
                    <option value="1">Active</option>
                    <option value="0">Inactive</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  {editingUser ? 'Change Password (Leave blank to keep current)' : 'Password'}
                </label>
                <input
                  type="password"
                  required={!editingUser}
                  value={formPassword}
                  onChange={(e) => setFormPassword(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-excellence-gold focus:border-transparent text-sm"
                  placeholder="••••••••"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Confirm Password</label>
                <input
                  type="password"
                  required={!editingUser && !!formPassword}
                  value={formConfirmPassword}
                  onChange={(e) => setFormConfirmPassword(e.target.value)}
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-excellence-gold focus:border-transparent text-sm"
                  placeholder="••••••••"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowUserModal(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white bg-excellence-gold hover:bg-excellence-gold/90 transition-colors"
                >
                  {editingUser ? 'Save Changes' : 'Register User'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};
