import React, { useState, useEffect } from 'react';
import { DashboardLayout } from '../components/common/Layout/DashboardLayout';
import { useAuth } from '../hooks/useAuth';
import { settingsApi } from '../api/settings/settingsApi';
import { toast } from 'react-hot-toast';
import { FormInput } from '../components/common/UI/Input/FormInput';
import { GradientButton } from '../components/common/UI/Button/GradientButton';
import { StatusBadge } from '../components/common/UI/Badge/StatusBadge';
import { UserAvatar } from '../components/common/UI/UserAvatar';
import { LoadingSpinner } from '../components/common/UI/Loading/LoadingSpinner';
import { 
  UserIcon, 
  KeyIcon, 
  UsersIcon, 
  ListBulletIcon, 
  TrashIcon, 
  PencilIcon,
  PlusIcon,
  MagnifyingGlassIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  Cog6ToothIcon
} from '@heroicons/react/24/outline';

interface SystemUser {
  id: string;
  name: string;
  email: string;
  role: string;
  phone: string | null;
  is_active: boolean;
  last_login_at: string | null;
  permissions: string[] | null;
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

interface SystemSetting {
  id: string;
  group: string;
  key: string;
  value: string | null;
  type: string;
  description: string | null;
  is_public: boolean;
}

export const SettingsPage: React.FC = () => {
  const { user, ready } = useAuth();
  const [activeTab, setActiveTab] = useState<'profile' | 'users' | 'system' | 'audit'>('profile');

  // Profile Form States
  const [profileName, setProfileName] = useState('');
  const [profileEmail, setProfileEmail] = useState('');
  const [profilePhone, setProfilePhone] = useState('');

  // Password Form States
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // User Management List States
  const [usersList, setUsersList] = useState<SystemUser[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(false);

  // Search & Filter States
  const [searchVal, setSearchVal] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // Pagination States
  const [currentPage, setCurrentPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);

  // User CRUD Modal States
  const [showUserModal, setShowUserModal] = useState(false);
  const [editingUser, setEditingUser] = useState<SystemUser | null>(null);
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formRole, setFormRole] = useState('staff');
  const [formPhone, setFormPhone] = useState('');
  const [formIsActive, setFormIsActive] = useState(true);
  const [formPassword, setFormPassword] = useState('');
  const [formConfirmPassword, setFormConfirmPassword] = useState('');
  const [formPermissions, setFormPermissions] = useState('');

  // Audit Logs States
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>([]);
  const [loadingLogs, setLoadingLogs] = useState(false);
  const [expandedLogId, setExpandedLogId] = useState<string | null>(null);
  const [systemSettings, setSystemSettings] = useState<SystemSetting[]>([]);
  const [loadingSystemSettings, setLoadingSystemSettings] = useState(false);

  // Set Profile Fields once authenticated user is loaded
  useEffect(() => {
    if (user) {
      setProfileName(user.name || '');
      setProfileEmail(user.email || '');
      setProfilePhone(user.phone || '');
    }
  }, [user]);

  // Load Users List
  const loadUsers = async (page = 1) => {
    setLoadingUsers(true);
    try {
      const params: Record<string, any> = { page };
      if (searchVal.trim()) params.search = searchVal.trim();
      if (roleFilter) params.role = roleFilter;
      if (statusFilter !== 'all') params.is_active = statusFilter === 'active';

      const response = await settingsApi.getUsers(params);
      
      if (response.data && response.data.data) {
        setUsersList(response.data.data);
        setCurrentPage(response.data.current_page || 1);
        setLastPage(response.data.last_page || 1);
      } else {
        setUsersList(response.data || []);
      }
    } catch (error: any) {
      toast.error('Failed to load user accounts.');
    } finally {
      setLoadingUsers(false);
    }
  };

  // Load Audit Logs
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

  const loadSystemSettings = async () => {
    setLoadingSystemSettings(true);
    try {
      const response = await settingsApi.getSystemSettings();
      setSystemSettings(response.data.settings || []);
    } catch {
      toast.error('Failed to load system settings.');
    } finally {
      setLoadingSystemSettings(false);
    }
  };

  const saveSystemSetting = async (setting: SystemSetting) => {
    try {
      await settingsApi.updateSystemSetting(setting.id, { value: setting.value });
      toast.success(`${setting.key.replaceAll('_', ' ')} updated.`);
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to update system setting.');
    }
  };

  // Refresh tab data
  useEffect(() => {
    if (activeTab === 'users' && user?.role === 'admin') {
      loadUsers(1);
    } else if (activeTab === 'system' && user?.role === 'admin') {
      loadSystemSettings();
    } else if (activeTab === 'audit' && user?.role === 'admin') {
      loadAuditLogs();
    }
  }, [activeTab, user, roleFilter, statusFilter]);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await settingsApi.updateProfile({
        name: profileName,
        email: profileEmail,
        phone: profilePhone,
      });
      toast.success('Profile settings updated.');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to update profile.');
    }
  };

  const validatePassword = (pw: string) => {
    if (pw.length < 8) return 'Password must be at least 8 characters long.';
    if (!/[a-z]/.test(pw) || !/[A-Z]/.test(pw)) return 'Password must contain both uppercase and lowercase letters.';
    if (!/[0-9]/.test(pw)) return 'Password must contain at least one number.';
    if (!/[!@#$%^&*(),.?":{}|<>]/.test(pw)) return 'Password must contain at least one special character.';
    return null;
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      toast.error('New passwords do not match.');
      return;
    }

    const pwError = validatePassword(newPassword);
    if (pwError) {
      toast.error(pwError);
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

    // Password validation for new users
    if (!editingUser) {
      const pwErr = validatePassword(formPassword);
      if (pwErr) {
        toast.error(pwErr);
        return;
      }
      if (formPassword !== formConfirmPassword) {
        toast.error('Passwords do not match.');
        return;
      }
    } else if (formPassword) {
      const pwErr = validatePassword(formPassword);
      if (pwErr) {
        toast.error(pwErr);
        return;
      }
      if (formPassword !== formConfirmPassword) {
        toast.error('Passwords do not match.');
        return;
      }
    }

    // Safety checks for self-editing
    if (editingUser && editingUser.id === user?.id) {
      if (formRole !== 'admin') {
        toast.error('You cannot demote yourself from the Administrator role.');
        return;
      }
      if (!formIsActive) {
        toast.error('You cannot deactivate your own account.');
        return;
      }
    }

    const payload: Record<string, any> = {
      name: formName,
      email: formEmail,
      role: formRole,
      phone: formPhone,
      is_active: formIsActive,
      permissions: formPermissions.split(',').map((permission) => permission.trim()).filter(Boolean),
    };

    if (formPassword) {
      payload.password = formPassword;
    }

    try {
      if (editingUser) {
        await settingsApi.updateUser(editingUser.id, payload);
        toast.success('User updated successfully.');
      } else {
        await settingsApi.createUser(payload);
        toast.success('User registered successfully.');
      }
      setShowUserModal(false);
      loadUsers(currentPage);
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
    setFormPermissions(targetUser.permissions?.join(', ') || '');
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
    setFormPermissions('');
    setShowUserModal(true);
  };

  const handleDeleteUser = async (id: string) => {
    if (id === user?.id) {
      toast.error('You cannot delete your own account.');
      return;
    }
    if (!window.confirm('Are you sure you want to delete this user? This action is permanent.')) return;
    try {
      await settingsApi.deleteUser(id);
      toast.success('User account deleted.');
      loadUsers(currentPage);
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to delete user.');
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loadUsers(1);
  };

  if (!ready || !user) {
    return (
      <DashboardLayout title="Settings">
        <div className="flex items-center justify-center min-h-[300px]">
          <LoadingSpinner size="lg" />
        </div>
      </DashboardLayout>
    );
  }

  const isAdmin = user.role === 'admin';

  return (
    <DashboardLayout title="Settings">
      <div className="max-w-6xl mx-auto space-y-6 font-sans">
        
        {/* Tab Controls */}
        <div className="flex border border-slate-200/60 bg-white p-1.5 rounded-xl shadow-sm">
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200 ${
              activeTab === 'profile'
                ? 'bg-excellence-gold text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            <UserIcon className="w-5 h-5" />
            Profile Settings
          </button>
          
          {isAdmin && (
            <button
              onClick={() => setActiveTab('users')}
              className={`flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200 ${
                activeTab === 'users'
                  ? 'bg-excellence-gold text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <UsersIcon className="w-5 h-5" />
              User Management
            </button>
          )}

          {isAdmin && (
            <button
              onClick={() => setActiveTab('system')}
              className={`flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200 ${
                activeTab === 'system' ? 'bg-excellence-gold text-white shadow-sm' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Cog6ToothIcon className="w-5 h-5" />
              System Settings
            </button>
          )}

          {isAdmin && (
            <button
              onClick={() => setActiveTab('audit')}
              className={`flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200 ${
                activeTab === 'audit'
                  ? 'bg-excellence-gold text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <ListBulletIcon className="w-5 h-5" />
              System Audit Logs
            </button>
          )}
        </div>

        {/* Tab Contents: Profile */}
        {activeTab === 'profile' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Update Profile Details */}
            <div className="bg-white p-6 border border-slate-100 rounded-xl shadow-sm space-y-6">
              <div>
                <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                  <UserIcon className="w-5 h-5 text-excellence-gold" />
                  Personal Information
                </h3>
                <p className="text-xs text-slate-400 mt-1">Configure your personal profile details.</p>
              </div>

              <form onSubmit={handleUpdateProfile} className="space-y-4">
                <FormInput
                  label="Full Name"
                  required
                  value={profileName}
                  onChange={(e) => setProfileName(e.target.value)}
                />

                <FormInput
                  label="Email Address"
                  type="email"
                  required
                  value={profileEmail}
                  onChange={(e) => setProfileEmail(e.target.value)}
                />

                <FormInput
                  label="Phone Number"
                  value={profilePhone}
                  onChange={(e) => setProfilePhone(e.target.value)}
                  placeholder="+27 82 123 4567"
                />

                <GradientButton type="submit">
                  Save Profile Info
                </GradientButton>
              </form>
            </div>

            {/* Change Password */}
            <div className="bg-white p-6 border border-slate-100 rounded-xl shadow-sm space-y-6">
              <div>
                <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                  <KeyIcon className="w-5 h-5 text-excellence-gold" />
                  Change Password
                </h3>
                <p className="text-xs text-slate-400 mt-1">Keep your account secure by modifying your password regularly.</p>
              </div>

              <form onSubmit={handleUpdatePassword} className="space-y-4">
                <FormInput
                  label="Current Password"
                  type="password"
                  required
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                />

                <FormInput
                  label="New Password"
                  type="password"
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Min 8 chars, mixed case & symbol"
                />

                <FormInput
                  label="Confirm New Password"
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />

                <GradientButton type="submit">
                  Update Account Password
                </GradientButton>
              </form>
            </div>
          </div>
        )}

        {/* Tab Contents: User Management */}
        {activeTab === 'users' && isAdmin && (
          <div className="bg-white p-6 border border-slate-100 rounded-xl shadow-sm space-y-6">
            
            {/* Header controls */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                  <UsersIcon className="w-5 h-5 text-excellence-gold" />
                  Team User Accounts
                </h3>
                <p className="text-xs text-slate-400 mt-1">Manage team members, roles, and status configurations.</p>
              </div>

              <button
                onClick={handleAddUserClick}
                className="flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-white bg-excellence-gold hover:bg-excellence-gold/90 rounded-lg shadow-sm transition-all duration-200"
              >
                <PlusIcon className="w-5 h-5" />
                Register New User
              </button>
            </div>

            {/* Filter Bar */}
            <form onSubmit={handleSearchSubmit} className="flex flex-col md:flex-row gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
              <div className="flex-1 relative">
                <MagnifyingGlassIcon className="absolute left-3 top-3 w-5 h-5 text-slate-400 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search by name or email..."
                  value={searchVal}
                  onChange={(e) => setSearchVal(e.target.value)}
                  className="w-full text-sm rounded-lg border border-slate-200 bg-white pl-10 pr-3 py-2.5 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-excellence-gold/50 focus:border-excellence-gold"
                />
              </div>

              <div className="flex gap-4">
                <div className="w-40">
                  <select
                    value={roleFilter}
                    onChange={(e) => setRoleFilter(e.target.value)}
                    className="w-full text-sm rounded-lg border border-slate-200 bg-white px-3 py-2.5 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-excellence-gold/50 focus:border-excellence-gold"
                  >
                    <option value="">All Roles</option>
                    <option value="admin">Admin</option>
                    <option value="manager">Manager</option>
                    <option value="staff">Staff</option>
                  </select>
                </div>

                <div className="w-40">
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="w-full text-sm rounded-lg border border-slate-200 bg-white px-3 py-2.5 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-excellence-gold/50 focus:border-excellence-gold"
                  >
                    <option value="all">All Statuses</option>
                    <option value="active">Active Only</option>
                    <option value="inactive">Inactive Only</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="px-5 py-2.5 bg-slate-800 text-white font-semibold text-sm rounded-lg hover:bg-slate-700 transition-colors shadow-sm"
                >
                  Apply
                </button>
              </div>
            </form>

            {/* List Content */}
            {loadingUsers ? (
              <div className="flex items-center justify-center py-12">
                <LoadingSpinner size="md" />
              </div>
            ) : usersList.length === 0 ? (
              <div className="text-center py-12 border border-dashed border-slate-200 rounded-xl">
                <p className="text-sm text-slate-400">No matching user accounts found.</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="overflow-x-auto border border-slate-100 rounded-xl">
                  <table className="w-full text-left text-sm text-slate-600">
                    <thead className="bg-slate-50/50 text-slate-700 uppercase font-semibold text-xs border-b border-slate-100">
                      <tr>
                        <th className="px-6 py-4">User</th>
                        <th className="px-6 py-4">Role</th>
                        <th className="px-6 py-4">Phone</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4">Last Activity</th>
                        <th className="px-6 py-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 bg-white">
                      {usersList.map((usr) => (
                        <tr key={usr.id} className="hover:bg-slate-50/30 transition-colors">
                          <td className="px-6 py-4 flex items-center gap-3">
                            <UserAvatar name={usr.name} size="sm" />
                            <div>
                              <p className="font-bold text-slate-800">{usr.name}</p>
                              <p className="text-xs text-slate-400">{usr.email}</p>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <StatusBadge type="role" value={usr.role} />
                          </td>
                          <td className="px-6 py-4 text-slate-500 font-mono text-xs">{usr.phone || '-'}</td>
                          <td className="px-6 py-4">
                            <StatusBadge type="status" value={usr.is_active} />
                          </td>
                          <td className="px-6 py-4 text-xs text-slate-400">
                            {usr.last_login_at ? new Date(usr.last_login_at).toLocaleString() : 'Never logged in'}
                          </td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex justify-end gap-3">
                              <button
                                onClick={() => handleEditUserClick(usr)}
                                className="p-1 text-slate-400 hover:text-excellence-gold transition-colors focus:outline-none"
                                title="Edit User"
                              >
                                <PencilIcon className="w-5 h-5" />
                              </button>
                              <button
                                onClick={() => handleDeleteUser(usr.id)}
                                className="p-1 text-slate-400 hover:text-red-600 transition-colors focus:outline-none disabled:opacity-30 disabled:pointer-events-none"
                                disabled={usr.id === user.id}
                                title={usr.id === user.id ? 'Cannot delete your own account' : 'Delete User'}
                              >
                                <TrashIcon className="w-5 h-5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination Controls */}
                {lastPage > 1 && (
                  <div className="flex items-center justify-between border-t border-slate-100 pt-4 text-sm text-slate-500">
                    <p>Showing page <span className="font-semibold text-slate-700">{currentPage}</span> of <span className="font-semibold text-slate-700">{lastPage}</span></p>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => loadUsers(currentPage - 1)}
                        disabled={currentPage === 1}
                        className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none transition-colors"
                      >
                        <ChevronLeftIcon className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => loadUsers(currentPage + 1)}
                        disabled={currentPage === lastPage}
                        className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none transition-colors"
                      >
                        <ChevronRightIcon className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {activeTab === 'system' && isAdmin && (
          <div className="bg-white p-6 border border-slate-100 rounded-xl shadow-sm space-y-5">
            <div>
              <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2"><Cog6ToothIcon className="w-5 h-5 text-excellence-gold" /> System Configuration</h3>
              <p className="text-xs text-slate-400 mt-1">Update organisation-wide settings. Changes are recorded in the audit trail.</p>
            </div>
            {loadingSystemSettings ? <div className="flex justify-center py-10"><LoadingSpinner size="md" /></div> : (
              <div className="space-y-4">
                {systemSettings.map((setting, index) => (
                  <div key={setting.id} className="grid grid-cols-1 md:grid-cols-[1fr_2fr_auto] items-end gap-3 border-b border-slate-100 pb-4 last:border-0">
                    <div><p className="text-sm font-semibold text-slate-700">{setting.key.replaceAll('_', ' ')}</p><p className="text-xs text-slate-400">{setting.description || setting.group}</p></div>
                    <input value={setting.value || ''} onChange={(event) => setSystemSettings((current) => current.map((item, itemIndex) => itemIndex === index ? { ...item, value: event.target.value } : item))} className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-excellence-gold/50" />
                    <GradientButton type="button" onClick={() => saveSystemSetting(setting)}>Save</GradientButton>
                  </div>
                ))}
                {!systemSettings.length && <p className="py-6 text-center text-sm text-slate-400">No system settings are configured.</p>}
              </div>
            )}
          </div>
        )}

        {/* Tab Contents: System Audit Logs */}
        {activeTab === 'audit' && isAdmin && (
          <div className="bg-white p-6 border border-slate-100 rounded-xl shadow-sm space-y-6">
            <div>
              <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <ListBulletIcon className="w-5 h-5 text-excellence-gold" />
                Operations Audit Trail
              </h3>
              <p className="text-xs text-slate-400 mt-1">Audit administrative operations and settings modifications.</p>
            </div>

            {loadingLogs ? (
              <div className="flex items-center justify-center py-12">
                <LoadingSpinner size="md" />
              </div>
            ) : (
              <div className="overflow-x-auto border border-slate-100 rounded-xl">
                <table className="w-full text-left text-sm text-slate-600">
                  <thead className="bg-slate-50/50 text-slate-700 uppercase font-semibold text-xs border-b border-slate-100">
                    <tr>
                      <th className="px-6 py-4">Timestamp</th>
                      <th className="px-6 py-4">Audited User</th>
                      <th className="px-6 py-4">Event</th>
                      <th className="px-6 py-4">Model Class</th>
                      <th className="px-6 py-4">IP Address</th>
                      <th className="px-6 py-4 text-right">Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white">
                    {auditLogs.map((log) => (
                      <React.Fragment key={log.id}>
                        <tr className="hover:bg-slate-50/30 transition-colors">
                          <td className="px-6 py-4 text-slate-500 font-mono text-xs">
                            {new Date(log.created_at).toLocaleString()}
                          </td>
                          <td className="px-6 py-4 flex items-center gap-2.5">
                            <UserAvatar name={log.user?.name || 'System / Guest'} size="sm" />
                            <div>
                              <p className="font-bold text-slate-800">{log.user?.name || 'System / Guest'}</p>
                              <p className="text-xs text-slate-400">{log.user?.email || '-'}</p>
                            </div>
                          </td>
                          <td className="px-6 py-4 uppercase text-xs font-semibold">
                            <span className={`inline-flex px-2 py-0.5 rounded ${
                              log.event === 'created' 
                                ? 'bg-emerald-50 text-emerald-700' 
                                : log.event === 'updated' 
                                  ? 'bg-amber-50 text-amber-700' 
                                  : 'bg-rose-50 text-rose-700'
                            }`}>
                              {log.event}
                            </span>
                          </td>
                          <td className="px-6 py-4 font-mono text-xs">
                            {log.auditable_type.split('\\').pop()}
                            <p className="text-[10px] text-slate-400">ID: {log.auditable_id}</p>
                          </td>
                          <td className="px-6 py-4 text-xs font-mono text-slate-500">
                            {log.ip_address || '-'}
                          </td>
                          <td className="px-6 py-4 text-right">
                            <button
                              onClick={() => setExpandedLogId(expandedLogId === log.id ? null : log.id)}
                              className="text-xs font-semibold text-excellence-gold hover:text-excellence-gold-light transition-colors"
                            >
                              {expandedLogId === log.id ? 'Hide Changes' : 'View Changes'}
                            </button>
                          </td>
                        </tr>
                        {expandedLogId === log.id && (
                          <tr className="bg-slate-50/50">
                            <td colSpan={6} className="px-8 py-4 border-t border-slate-100">
                              <div className="grid grid-cols-2 gap-6 text-xs font-mono">
                                <div>
                                  <p className="font-bold text-slate-500 mb-2 uppercase tracking-wider">Before Change</p>
                                  <pre className="p-3 bg-white border border-slate-200/60 rounded-lg overflow-x-auto text-slate-600 max-h-48">
                                    {JSON.stringify(log.old_values, null, 2)}
                                  </pre>
                                </div>
                                <div>
                                  <p className="font-bold text-slate-500 mb-2 uppercase tracking-wider">After Change</p>
                                  <pre className="p-3 bg-white border border-slate-200/60 rounded-lg overflow-x-auto text-slate-600 max-h-48">
                                    {JSON.stringify(log.new_values, null, 2)}
                                  </pre>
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
            )}
          </div>
        )}
      </div>

      {/* User Create & Edit Modal */}
      {showUserModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl border border-slate-200/60 shadow-xl max-w-md w-full p-6 space-y-5 animate-in fade-in zoom-in-95 duration-200">
            <h3 className="text-lg font-bold text-slate-800">
              {editingUser ? 'Update Account Settings' : 'Register Team Account'}
            </h3>

            <form onSubmit={handleSaveUser} className="space-y-4">
              <FormInput
                label="Full Name"
                required
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
              />

              <FormInput
                label="Email Address"
                type="email"
                required
                value={formEmail}
                onChange={(e) => setFormEmail(e.target.value)}
              />

              <FormInput
                label="Phone Number"
                value={formPhone}
                onChange={(e) => setFormPhone(e.target.value)}
                placeholder="+27 82 123 4567"
              />

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">Role</label>
                  <select
                    value={formRole}
                    onChange={(e) => setFormRole(e.target.value)}
                    className="w-full text-sm rounded-lg border border-slate-200 bg-white px-3 py-2.5 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-excellence-gold/50 focus:border-excellence-gold"
                  >
                    <option value="staff">Staff</option>
                    <option value="manager">Manager</option>
                    <option value="sales">Sales</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
                
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">Status</label>
                  <select
                    value={formIsActive ? '1' : '0'}
                    onChange={(e) => setFormIsActive(e.target.value === '1')}
                    className="w-full text-sm rounded-lg border border-slate-200 bg-white px-3 py-2.5 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-excellence-gold/50 focus:border-excellence-gold"
                  >
                    <option value="1">Active</option>
                    <option value="0">Inactive</option>
                  </select>
                </div>
              </div>

              <FormInput
                label="Permissions"
                value={formPermissions}
                onChange={(e) => setFormPermissions(e.target.value)}
                placeholder="orders.view, reports.export"
                helperText="Optional comma-separated permissions. Administrators retain full access."
              />

              <FormInput
                label={editingUser ? 'Change Password' : 'Password'}
                type="password"
                required={!editingUser}
                value={formPassword}
                onChange={(e) => setFormPassword(e.target.value)}
                placeholder={editingUser ? 'Leave blank to keep current' : '••••••••'}
                helperText="Password must be at least 8 chars with mixed case, number & symbol"
              />

              <FormInput
                label="Confirm Password"
                type="password"
                required={!editingUser && !!formPassword}
                value={formConfirmPassword}
                onChange={(e) => setFormConfirmPassword(e.target.value)}
                placeholder="••••••••"
              />

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowUserModal(false)}
                  className="px-4 py-2 border border-slate-200 hover:bg-slate-50 rounded-lg text-sm font-semibold text-slate-600 transition-colors"
                >
                  Cancel
                </button>
                <GradientButton type="submit">
                  {editingUser ? 'Save Updates' : 'Register User'}
                </GradientButton>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
};
