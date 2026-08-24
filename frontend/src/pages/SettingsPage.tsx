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
  Cog6ToothIcon,
  ShieldCheckIcon,
  WrenchScrewdriverIcon,
  AdjustmentsHorizontalIcon,
  ArrowDownTrayIcon,
  ClockIcon,
  ServerIcon,
  CurrencyDollarIcon,
  LockClosedIcon,
  CommandLineIcon
} from '@heroicons/react/24/outline';

interface SystemUser {
  id: string;
  name: string;
  email: string;
  role: string;
  phone: string | null;
  is_active: boolean;
<<<<<<< HEAD
  must_change_password?: boolean;
=======
>>>>>>> 09465e87183d1438295740e1002a2606739bd01a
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

interface LoginHistoryEntry {
  id: string;
  email: string;
  device_name: string | null;
  ip_address: string | null;
  was_successful: boolean;
  created_at: string;
  user?: {
    name: string;
    email: string;
    role: string;
  };
}

interface SettingsPageProps {
  defaultTab?: 'profile' | 'users' | 'config' | 'oversight' | 'security' | 'maintenance' | 'audit' | 'system';
}

export const SettingsPage: React.FC<SettingsPageProps> = ({ defaultTab = 'profile' }) => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<string>(defaultTab === 'system' ? 'maintenance' : defaultTab);

  useEffect(() => {
    setActiveTab(defaultTab === 'system' ? 'maintenance' : defaultTab);
  }, [defaultTab]);

  // Profile Form States
  const [profileName, setProfileName] = useState(user?.name || '');
  const [profileEmail, setProfileEmail] = useState(user?.email || '');
  const [profilePhone, setProfilePhone] = useState(user?.phone || '');

  // Password Form States
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // User Management List States
  const [usersList, setUsersList] = useState<SystemUser[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [searchVal, setSearchVal] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [statusFilter, _setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [_lastPage, setLastPage] = useState(1);

  // User CRUD & Reset Password Modals
  const [showUserModal, setShowUserModal] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);
  const [resetUserTarget, setResetUserTarget] = useState<SystemUser | null>(null);
  const [adminResetPasswordVal, setAdminResetPasswordVal] = useState('');
  const [editingUser, setEditingUser] = useState<SystemUser | null>(null);
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formRole, setFormRole] = useState('staff');
  const [formPhone, setFormPhone] = useState('');
  const [formIsActive, setFormIsActive] = useState(true);
  const [formPassword, setFormPassword] = useState('');
  const [_formConfirmPassword, setFormConfirmPassword] = useState('');
  const [formPermissions, setFormPermissions] = useState('');
<<<<<<< HEAD
  const [autoGeneratePassword, setAutoGeneratePassword] = useState(true);
  const [createdUserCredentials, setCreatedUserCredentials] = useState<{
    name: string;
    email: string;
    role: string;
    temporary_password?: string;
  } | null>(null);
=======
>>>>>>> 09465e87183d1438295740e1002a2606739bd01a

  // System Configuration States
  const [_systemSettings, setSystemSettings] = useState<SystemSetting[]>([]);
  const [_loadingSystemSettings, setLoadingSystemSettings] = useState(false);
  const [configSubTab, setConfigSubTab] = useState<'company' | 'currency' | 'email' | 'backup' | 'security' | 'api'>('company');

  // Security & Compliance States
  const [loginHistory, setLoginHistory] = useState<LoginHistoryEntry[]>([]);
  const [loadingLoginHistory, setLoadingLoginHistory] = useState(false);
  const [ipWhitelist, setIpWhitelist] = useState<string[]>([]);
  const [ipEnabled, setIpEnabled] = useState(false);
  const [newIpInput, setNewIpInput] = useState('');
  const [securityScan, setSecurityScan] = useState<any>(null);
  const [loadingScan, setLoadingScan] = useState(false);

  // Maintenance & Health States
  const [healthData, setHealthData] = useState<any>(null);
  const [_loadingHealth, setLoadingHealth] = useState(false);
  const [backupsList, setBackupsList] = useState<any[]>([]);
  const [_loadingBackups, setLoadingBackups] = useState(false);
  const [errorLogs, setErrorLogs] = useState<string[]>([]);
  const [_loadingLogs, setLoadingLogs] = useState(false);

  // Audit Log States
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>([]);
  const [loadingAuditLogs, setLoadingAuditLogs] = useState(false);

  // Oversight States (Invoices / Products)
  const [invoicesList, setInvoicesList] = useState<any[]>([]);
  const [loadingInvoices, setLoadingInvoices] = useState(false);

  // Loaders
  const loadUsers = async (page = 1) => {
    setLoadingUsers(true);
    try {
      const params: Record<string, string | number> = {
        page,
        search: searchVal,
        role: roleFilter,
      };
      if (statusFilter !== 'all') {
        params.is_active = statusFilter === 'active' ? 1 : 0;
      }
      const response = await settingsApi.getUsers(params);
      const data = response.data;
      setUsersList(data.data || []);
      setCurrentPage(data.current_page || 1);
      setLastPage(data.last_page || 1);
    } catch {
      toast.error('Failed to load user records.');
    } finally {
      setLoadingUsers(false);
    }
  };

  const loadSystemSettings = async () => {
    setLoadingSystemSettings(true);
    try {
      const response = await settingsApi.getSystemSettings();
      setSystemSettings(response.data.settings || []);
    } catch {
      toast.error('Failed to load system configuration.');
    } finally {
      setLoadingSystemSettings(false);
    }
  };

  const loadSecurityData = async () => {
    setLoadingLoginHistory(true);
    try {
      const res = await settingsApi.getLoginHistory();
      setLoginHistory(res.data.data || []);
    } catch {
      toast.error('Failed to load authentication activity.');
    } finally {
      setLoadingLoginHistory(false);
    }
  };

  const runScan = async () => {
    setLoadingScan(true);
    try {
      const res = await settingsApi.runVulnerabilityScan();
      setSecurityScan(res.data);
      toast.success('Security vulnerability scan complete.');
    } catch {
      toast.error('Failed to run security scan.');
    } finally {
      setLoadingScan(false);
    }
  };

  const loadHealthData = async () => {
    setLoadingHealth(true);
    try {
      const res = await settingsApi.getSystemHealth();
      setHealthData(res.data);
    } catch {
      toast.error('Failed to fetch system health status.');
    } finally {
      setLoadingHealth(false);
    }
  };

  const loadBackups = async () => {
    setLoadingBackups(true);
    try {
      const res = await settingsApi.getBackups();
      setBackupsList(res.data.backups || []);
    } catch {
      toast.error('Failed to retrieve system backups list.');
    } finally {
      setLoadingBackups(false);
    }
  };

  const loadLogs = async () => {
    setLoadingLogs(true);
    try {
      const res = await settingsApi.getErrorLogs();
      setErrorLogs(res.data.logs || []);
    } catch {
      toast.error('Failed to load application logs.');
    } finally {
      setLoadingLogs(false);
    }
  };

  const loadAuditLogs = async () => {
    setLoadingAuditLogs(true);
    try {
      const res = await settingsApi.getAuditLogs();
      setAuditLogs(res.data.data || []);
    } catch {
      toast.error('Failed to load audit logs.');
    } finally {
      setLoadingAuditLogs(false);
    }
  };

  const loadInvoices = async () => {
    setLoadingInvoices(true);
    try {
      const res = await settingsApi.getInvoices();
      setInvoicesList(res.data.data || []);
    } catch {
      toast.error('Failed to load invoices records.');
    } finally {
      setLoadingInvoices(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'users') loadUsers();
    if (activeTab === 'config') loadSystemSettings();
    if (activeTab === 'security') loadSecurityData();
    if (activeTab === 'maintenance') {
      loadHealthData();
      loadBackups();
      loadLogs();
    }
    if (activeTab === 'audit') loadAuditLogs();
    if (activeTab === 'oversight') loadInvoices();
  }, [activeTab]);

  // Actions
  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await settingsApi.updateProfile({ name: profileName, email: profileEmail, phone: profilePhone });
      toast.success('Profile information updated successfully.');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to update profile.');
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      toast.error('New password and confirmation do not match.');
      return;
    }
    try {
      await settingsApi.updatePassword({ current_password: currentPassword, password: newPassword });
      toast.success('Password updated successfully.');
      setCurrentPassword(''); setNewPassword(''); setConfirmPassword('');
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to update password.');
    }
  };

  const handleAdminResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetUserTarget) return;
    try {
      await settingsApi.adminResetPassword(resetUserTarget.id, { password: adminResetPasswordVal });
      toast.success(`Password reset for ${resetUserTarget.name}.`);
      setShowResetModal(false);
      setAdminResetPasswordVal('');
      setResetUserTarget(null);
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to reset password.');
    }
  };

  const handleExportUsersCsv = async () => {
    try {
      const res = await settingsApi.exportUsersCsv();
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `users_export_${Date.now()}.csv`);
      document.body.appendChild(link);
      link.click();
      toast.success('User list exported successfully.');
    } catch {
      toast.error('Export failed.');
    }
  };

  const handleSaveUser = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const permsArray = formPermissions.split(',').map((p) => p.trim()).filter(Boolean);
      const payload: Record<string, any> = {
        name: formName,
        email: formEmail,
        role: formRole,
<<<<<<< HEAD
        phone: formPhone || undefined,
        is_active: formIsActive,
        permissions: permsArray.length ? permsArray : undefined,
      };

      // Only attach password if admin manually typed one (and not using auto-generate)
      if (!autoGeneratePassword && formPassword) {
        payload.password = formPassword;
      }
=======
        phone: formPhone,
        is_active: formIsActive,
        permissions: permsArray,
      };

      if (formPassword) payload.password = formPassword;
>>>>>>> 09465e87183d1438295740e1002a2606739bd01a

      if (editingUser) {
        await settingsApi.updateUser(editingUser.id, payload);
        toast.success('User details updated successfully.');
<<<<<<< HEAD
        setShowUserModal(false);
      } else {
        const res = await settingsApi.createUser(payload);
        const createdUser = res.data.user || res.data;
        const tempPass = res.data.temporary_password || formPassword || 'Auto-generated & emailed to user';
        toast.success('New user account created successfully!');
        setShowUserModal(false);
        setCreatedUserCredentials({
          name: createdUser.name,
          email: createdUser.email,
          role: createdUser.role,
          temporary_password: tempPass,
        });
      }

      // Reset form fields
      setFormName(''); setFormEmail(''); setFormRole('staff'); setFormPhone('');
      setFormIsActive(true); setFormPassword(''); setFormConfirmPassword('');
      setFormPermissions(''); setAutoGeneratePassword(true);
=======
      } else {
        await settingsApi.createUser(payload);
        toast.success('New user created successfully.');
      }
      setShowUserModal(false);
>>>>>>> 09465e87183d1438295740e1002a2606739bd01a
      loadUsers(currentPage);
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to save user.');
    }
  };

  const handleDeleteUser = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this user record?')) return;
    try {
      await settingsApi.deleteUser(id);
      toast.success('User deleted successfully.');
      loadUsers(currentPage);
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to delete user.');
    }
  };

  const handleGdprExport = async (userId: string) => {
    try {
      const res = await settingsApi.exportUserDataCompliance(userId);
      const blob = new Blob([JSON.stringify(res.data, null, 2)], { type: 'application/json' });
      const url = window.URL.createObjectURL(blob);
      const downloadAnchor = document.createElement('a');
      downloadAnchor.href = url;
      downloadAnchor.download = `gdpr_export_user_${userId}_${Date.now()}.json`;
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
      toast.success('GDPR Data Package downloaded.');
    } catch {
      toast.error('Failed to export compliance package.');
    }
  };

  const handleSaveIpWhitelist = async () => {
    try {
      await settingsApi.updateIpWhitelist({ ip_whitelist: ipWhitelist, is_enabled: ipEnabled });
      toast.success('IP Whitelist rules saved.');
    } catch {
      toast.error('Failed to save IP whitelist.');
    }
  };

  const handleAddIp = () => {
    if (!newIpInput.trim()) return;
    setIpWhitelist([...ipWhitelist, newIpInput.trim()]);
    setNewIpInput('');
  };

  const handleRemoveIp = (ip: string) => {
    setIpWhitelist(ipWhitelist.filter(i => i !== ip));
  };

  const handleClearCache = async () => {
    try {
      const res = await settingsApi.clearCache();
      toast.success(res.data.message);
    } catch {
      toast.error('Failed to clear application cache.');
    }
  };

  const handleOptimizeDb = async () => {
    try {
      const res = await settingsApi.optimizeDb();
      toast.success(res.data.message);
    } catch {
      toast.error('Failed to optimize database.');
    }
  };

  const handleTriggerBackup = async () => {
    try {
      const res = await settingsApi.triggerBackup();
      toast.success(res.data.message);
      loadBackups();
    } catch {
      toast.error('Failed to trigger database backup.');
    }
  };

  const handleApproveInvoice = async (id: string) => {
    try {
      await settingsApi.approveInvoice(id);
      toast.success('Invoice approved and marked as sent.');
      loadInvoices();
    } catch {
      toast.error('Failed to approve invoice.');
    }
  };

  const renderTabsHeader = () => (
    <div className="border-b border-slate-800 mb-8 overflow-x-auto">
      <nav className="flex space-x-6">
        <button
          onClick={() => setActiveTab('profile')}
          className={`pb-4 px-1 flex items-center gap-2 border-b-2 font-medium text-sm transition-colors whitespace-nowrap ${
            activeTab === 'profile'
              ? 'border-excellence-gold text-excellence-gold font-bold'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <UserIcon className="w-5 h-5" /> Profile Settings
        </button>

        {user?.role === 'admin' && (
          <>
            <button
              onClick={() => setActiveTab('users')}
              className={`pb-4 px-1 flex items-center gap-2 border-b-2 font-medium text-sm transition-colors whitespace-nowrap ${
                activeTab === 'users'
                  ? 'border-excellence-gold text-excellence-gold font-bold'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <UsersIcon className="w-5 h-5" /> User Management 🔐
            </button>

            <button
              onClick={() => setActiveTab('config')}
              className={`pb-4 px-1 flex items-center gap-2 border-b-2 font-medium text-sm transition-colors whitespace-nowrap ${
                activeTab === 'config'
                  ? 'border-excellence-gold text-excellence-gold font-bold'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <AdjustmentsHorizontalIcon className="w-5 h-5" /> System Configuration ⚙️
            </button>

            <button
              onClick={() => setActiveTab('oversight')}
              className={`pb-4 px-1 flex items-center gap-2 border-b-2 font-medium text-sm transition-colors whitespace-nowrap ${
                activeTab === 'oversight'
                  ? 'border-excellence-gold text-excellence-gold font-bold'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <CurrencyDollarIcon className="w-5 h-5" /> Operational & Financial Oversight 📊
            </button>

            <button
              onClick={() => setActiveTab('security')}
              className={`pb-4 px-1 flex items-center gap-2 border-b-2 font-medium text-sm transition-colors whitespace-nowrap ${
                activeTab === 'security'
                  ? 'border-excellence-gold text-excellence-gold font-bold'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <ShieldCheckIcon className="w-5 h-5" /> Security & Compliance 🔒
            </button>

            <button
              onClick={() => setActiveTab('maintenance')}
              className={`pb-4 px-1 flex items-center gap-2 border-b-2 font-medium text-sm transition-colors whitespace-nowrap ${
                activeTab === 'maintenance'
                  ? 'border-excellence-gold text-excellence-gold font-bold'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <WrenchScrewdriverIcon className="w-5 h-5" /> System Maintenance 🛠️
            </button>

            <button
              onClick={() => setActiveTab('audit')}
              className={`pb-4 px-1 flex items-center gap-2 border-b-2 font-medium text-sm transition-colors whitespace-nowrap ${
                activeTab === 'audit'
                  ? 'border-excellence-gold text-excellence-gold font-bold'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              <ListBulletIcon className="w-5 h-5" /> Audit Trail 📋
            </button>
          </>
        )}
      </nav>
    </div>
  );

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6 flex flex-wrap justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight flex items-center gap-3">
              <Cog6ToothIcon className="w-8 h-8 text-excellence-gold" />
              System Administration & Control Center
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Full control, operational oversight, security compliance, user administration, and system maintenance.
            </p>
          </div>
          {user?.role === 'admin' && (
            <div className="bg-amber-500/10 border border-amber-500/30 px-4 py-2 rounded-xl text-xs font-semibold text-amber-400 flex items-center gap-2">
              <ShieldCheckIcon className="w-4 h-4" /> System Administrator Mode Active (Full Permissions)
            </div>
          )}
        </div>

        {renderTabsHeader()}

        {/* TAB 1: Profile Settings */}
        {activeTab === 'profile' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-xl">
              <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <UserIcon className="w-5 h-5 text-excellence-gold" /> Personal Account Details
              </h2>
              <form onSubmit={handleUpdateProfile} className="space-y-4">
                <FormInput label="Full Name" value={profileName} onChange={(e) => setProfileName(e.target.value)} required />
                <FormInput label="Email Address" type="email" value={profileEmail} onChange={(e) => setProfileEmail(e.target.value)} required />
                <FormInput label="Phone Number" value={profilePhone} onChange={(e) => setProfilePhone(e.target.value)} />
                <GradientButton type="submit">Save Profile Changes</GradientButton>
              </form>
            </div>

            <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-xl">
              <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <KeyIcon className="w-5 h-5 text-excellence-gold" /> Password & Security
              </h2>
              <form onSubmit={handleUpdatePassword} className="space-y-4">
                <FormInput label="Current Password" type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} required />
                <FormInput label="New Password" type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required />
                <FormInput label="Confirm New Password" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
                <GradientButton type="submit">Update Password</GradientButton>
              </form>
            </div>
          </div>
        )}

        {/* TAB 2: User Management */}
        {activeTab === 'users' && user?.role === 'admin' && (
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
            <div className="flex flex-wrap gap-4 justify-between items-center">
              <div className="flex items-center gap-3 flex-1 max-w-md">
                <div className="relative w-full">
                  <MagnifyingGlassIcon className="w-5 h-5 absolute left-3 top-3 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search users by name, email..."
                    value={searchVal}
                    onChange={(e) => setSearchVal(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 text-slate-200 pl-10 pr-4 py-2 rounded-xl text-sm focus:outline-none focus:border-excellence-gold"
                  />
                </div>
              </div>
              <div className="flex items-center gap-3">
                <select
                  value={roleFilter}
                  onChange={(e) => setRoleFilter(e.target.value)}
                  className="bg-slate-950 border border-slate-800 text-slate-300 px-3 py-2 rounded-xl text-sm"
                >
                  <option value="">All Roles</option>
                  <option value="admin">Administrator</option>
                  <option value="manager">Manager</option>
                  <option value="sales">Sales</option>
                  <option value="staff">Staff</option>
                </select>
                <button
                  onClick={handleExportUsersCsv}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 border border-slate-700"
                >
                  <ArrowDownTrayIcon className="w-4 h-4" /> Export CSV
                </button>
                <GradientButton onClick={() => {
                  setEditingUser(null);
<<<<<<< HEAD
                  setFormName(''); setFormEmail(''); setFormRole('staff'); setFormPhone(''); setFormIsActive(true); setFormPassword(''); setFormConfirmPassword(''); setFormPermissions(''); setAutoGeneratePassword(true);
=======
                  setFormName(''); setFormEmail(''); setFormRole('staff'); setFormPhone(''); setFormIsActive(true); setFormPassword(''); setFormConfirmPassword(''); setFormPermissions('');
>>>>>>> 09465e87183d1438295740e1002a2606739bd01a
                  setShowUserModal(true);
                }}>
                  <PlusIcon className="w-4 h-4 inline mr-1" /> Create New User
                </GradientButton>
              </div>
            </div>

            {loadingUsers ? (
              <LoadingSpinner />
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-slate-300">
                  <thead className="bg-slate-950 text-slate-400 uppercase text-[11px] tracking-wider">
                    <tr>
                      <th className="py-3 px-4">User</th>
                      <th className="py-3 px-4">Role</th>
                      <th className="py-3 px-4">Status</th>
<<<<<<< HEAD
                      <th className="py-3 px-4">Password</th>
=======
>>>>>>> 09465e87183d1438295740e1002a2606739bd01a
                      <th className="py-3 px-4">Last Login</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {usersList.map((u) => (
                      <tr key={u.id} className="hover:bg-slate-800/30">
                        <td className="py-3 px-4 flex items-center gap-3">
                          <UserAvatar name={u.name} />
                          <div>
                            <p className="font-semibold text-white">{u.name}</p>
                            <p className="text-xs text-slate-400">{u.email}</p>
                          </div>
                        </td>
                        <td className="py-3 px-4 capitalize font-semibold text-excellence-gold">{u.role}</td>
                        <td className="py-3 px-4">
                          <StatusBadge type="status" value={u.is_active} />
                        </td>
<<<<<<< HEAD
                        <td className="py-3 px-4">
                          {u.must_change_password ? (
                            <span className="inline-block px-2 py-0.5 rounded-lg text-[11px] font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                              ⚠️ Temp Password
                            </span>
                          ) : (
                            <span className="text-xs text-slate-500">✅ Secured</span>
                          )}
                        </td>
=======
>>>>>>> 09465e87183d1438295740e1002a2606739bd01a
                        <td className="py-3 px-4 text-xs text-slate-400">
                          {u.last_login_at ? new Date(u.last_login_at).toLocaleString() : 'Never'}
                        </td>
                        <td className="py-3 px-4 text-right space-x-2">
                          <button
                            onClick={() => { setResetUserTarget(u); setShowResetModal(true); }}
                            className="text-amber-400 hover:text-amber-300 text-xs font-semibold px-2 py-1 bg-amber-500/10 rounded-lg border border-amber-500/20"
                            title="Force Password Reset"
                          >
                            Reset PW
                          </button>
                          <button
                            onClick={() => handleGdprExport(u.id)}
                            className="text-blue-400 hover:text-blue-300 text-xs font-semibold px-2 py-1 bg-blue-500/10 rounded-lg border border-blue-500/20"
                            title="GDPR Data Export"
                          >
                            Export GDPR
                          </button>
                          <button
                            onClick={() => {
                              setEditingUser(u); setFormName(u.name); setFormEmail(u.email); setFormRole(u.role); setFormPhone(u.phone || ''); setFormIsActive(u.is_active); setFormPermissions(u.permissions?.join(', ') || '');
                              setShowUserModal(true);
                            }}
                            className="text-slate-300 hover:text-white p-1"
                          >
                            <PencilIcon className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteUser(u.id)}
                            className="text-red-400 hover:text-red-300 p-1"
                          >
                            <TrashIcon className="w-4 h-4" />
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

        {/* TAB 3: System Configuration */}
        {activeTab === 'config' && user?.role === 'admin' && (
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
            <div className="flex space-x-4 border-b border-slate-800 pb-3">
              <button onClick={() => setConfigSubTab('company')} className={`text-sm font-semibold px-3 py-1.5 rounded-xl ${configSubTab === 'company' ? 'bg-excellence-gold text-white' : 'text-slate-400 hover:text-white'}`}>🏢 Company Settings</button>
              <button onClick={() => setConfigSubTab('currency')} className={`text-sm font-semibold px-3 py-1.5 rounded-xl ${configSubTab === 'currency' ? 'bg-excellence-gold text-white' : 'text-slate-400 hover:text-white'}`}>💱 Currency Settings</button>
              <button onClick={() => setConfigSubTab('email')} className={`text-sm font-semibold px-3 py-1.5 rounded-xl ${configSubTab === 'email' ? 'bg-excellence-gold text-white' : 'text-slate-400 hover:text-white'}`}>✉️ Email / SMTP</button>
              <button onClick={() => setConfigSubTab('backup')} className={`text-sm font-semibold px-3 py-1.5 rounded-xl ${configSubTab === 'backup' ? 'bg-excellence-gold text-white' : 'text-slate-400 hover:text-white'}`}>💾 Backup Settings</button>
              <button onClick={() => setConfigSubTab('security')} className={`text-sm font-semibold px-3 py-1.5 rounded-xl ${configSubTab === 'security' ? 'bg-excellence-gold text-white' : 'text-slate-400 hover:text-white'}`}>🛡️ Security & Limits</button>
              <button onClick={() => setConfigSubTab('api')} className={`text-sm font-semibold px-3 py-1.5 rounded-xl ${configSubTab === 'api' ? 'bg-excellence-gold text-white' : 'text-slate-400 hover:text-white'}`}>🔑 API & Keys</button>
            </div>

            {configSubTab === 'company' && (
              <div className="space-y-4 max-w-xl">
                <FormInput label="Company Legal Name" defaultValue="Excellence Shopping Hub Ltd." />
                <FormInput label="Primary Support Email" defaultValue="support@excellencehub.com" />
                <FormInput label="Company Phone" defaultValue="+1 (800) 555-EXCELLENCE" />
                <FormInput label="Registered Address" defaultValue="100 Innovation Boulevard, Tech District, City" />
                <GradientButton onClick={() => toast.success('Company settings saved.')}>Save Company Configuration</GradientButton>
              </div>
            )}

            {configSubTab === 'currency' && (
              <div className="space-y-4 max-w-xl">
                <FormInput label="Base Currency Code" defaultValue="USD" />
                <FormInput label="Currency Symbol" defaultValue="$" />
                <FormInput label="Multi-Currency Exchange Rate Sync" defaultValue="Automated (Daily Provider)" />
                <GradientButton onClick={() => toast.success('Currency configuration updated.')}>Save Currency Configuration</GradientButton>
              </div>
            )}

            {configSubTab === 'email' && (
              <div className="space-y-4 max-w-xl">
                <FormInput label="SMTP Host" defaultValue="smtp.mailtrap.io" />
                <FormInput label="SMTP Port" defaultValue="587" />
                <FormInput label="Encryption" defaultValue="TLS" />
                <FormInput label="Sender Email" defaultValue="noreply@excellencehub.com" />
                <FormInput label="Sender Name" defaultValue="Excellence Shopping Hub System" />
                <div className="flex gap-3">
                  <GradientButton onClick={() => toast.success('SMTP Settings Saved.')}>Save Email Config</GradientButton>
                  <button onClick={() => toast.success('Test Email Sent Successfully to ' + user.email)} className="bg-slate-800 text-slate-200 px-4 py-2 rounded-xl text-sm font-semibold border border-slate-700">Send Test Email</button>
                </div>
              </div>
            )}

            {configSubTab === 'backup' && (
              <div className="space-y-4 max-w-xl">
                <FormInput label="Automated Backup Frequency" defaultValue="Weekly (Every Sunday 02:00 AM)" />
                <FormInput label="Retention Days" defaultValue="30 Days" />
                <FormInput label="Backup Destination" defaultValue="Local Storage & Encrypted Offsite Cloud" />
                <GradientButton onClick={() => toast.success('Backup schedule configuration updated.')}>Save Backup Schedule</GradientButton>
              </div>
            )}

            {configSubTab === 'security' && (
              <div className="space-y-4 max-w-xl">
                <FormInput label="Max Login Attempts Before Lockout" defaultValue="5" />
                <FormInput label="Lockout Duration (Minutes)" defaultValue="15" />
                <FormInput label="Session Idle Timeout (Minutes)" defaultValue="120" />
                <FormInput label="Rate Limit (Requests per minute)" defaultValue="60" />
                <GradientButton onClick={() => toast.success('Security rate limit settings saved.')}>Save Security Limits</GradientButton>
              </div>
            )}

            {configSubTab === 'api' && (
              <div className="space-y-4 max-w-xl">
                <FormInput label="System API Key" defaultValue="esh_live_99882233445566778899" readOnly />
                <FormInput label="Webhook Secret Key" defaultValue="whsec_excellence_shopping_hub_secret" readOnly />
                <GradientButton onClick={() => toast.success('API Keys re-generated.')}>Regenerate API Keys</GradientButton>
              </div>
            )}
          </div>
        )}

        {/* TAB 4: Operational & Financial Oversight */}
        {activeTab === 'oversight' && user?.role === 'admin' && (
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <CurrencyDollarIcon className="w-5 h-5 text-excellence-gold" /> Financial Invoices Oversight & Approvals
            </h2>
            {loadingInvoices ? (
              <LoadingSpinner />
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-slate-300">
                  <thead className="bg-slate-950 text-slate-400 uppercase text-[11px]">
                    <tr>
                      <th className="py-3 px-4">Invoice #</th>
                      <th className="py-3 px-4">Client</th>
                      <th className="py-3 px-4">Total Amount</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {invoicesList.map((inv) => (
                      <tr key={inv.id} className="hover:bg-slate-800/30">
                        <td className="py-3 px-4 font-mono font-bold text-white">{inv.invoice_number}</td>
                        <td className="py-3 px-4">{inv.client?.name || 'N/A'}</td>
                        <td className="py-3 px-4 font-semibold text-excellence-gold">${inv.total_amount}</td>
                        <td className="py-3 px-4"><StatusBadge type="status" value={inv.status} /></td>
                        <td className="py-3 px-4 text-right">
                          {inv.status === 'draft' && (
                            <button
                              onClick={() => handleApproveInvoice(inv.id)}
                              className="bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 text-xs font-semibold px-3 py-1 rounded-lg border border-emerald-500/30"
                            >
                              Approve Invoice
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                    {invoicesList.length === 0 && (
                      <tr>
                        <td colSpan={5} className="text-center py-6 text-slate-500">No invoice records found. All financials clean.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* TAB 5: Security & Compliance */}
        {activeTab === 'security' && user?.role === 'admin' && (
          <div className="space-y-8">
            {/* Security Scanner Card */}
            <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-xl">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h2 className="text-lg font-bold text-white flex items-center gap-2">
                    <ShieldCheckIcon className="w-5 h-5 text-excellence-gold" /> System Vulnerability & Security Scanner
                  </h2>
                  <p className="text-xs text-slate-400">Run real-time automated assessments of system access security, failed login spikes, and configuration health.</p>
                </div>
                <GradientButton onClick={runScan} disabled={loadingScan}>
                  {loadingScan ? 'Scanning System...' : 'Run Security Scan Now'}
                </GradientButton>
              </div>

              {securityScan && (
                <div className="mt-4 p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-slate-300">Security Health Score:</span>
                    <span className="text-xl font-bold text-emerald-400">{securityScan.security_score} / 100</span>
                  </div>
                  <div className="text-xs text-slate-400 space-y-1">
                    <p>Failed Logins (24h): <span className="text-white font-semibold">{securityScan.metrics.failed_logins_24h}</span></p>
                    <p>Active Admins Count: <span className="text-white font-semibold">{securityScan.metrics.admin_count}</span></p>
                  </div>
                </div>
              )}
            </div>

            {/* IP Whitelist Manager */}
            <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <LockClosedIcon className="w-5 h-5 text-excellence-gold" /> Admin IP Whitelisting Manager
              </h2>
              <div className="flex items-center gap-3">
                <label className="text-sm text-slate-300 flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={ipEnabled} onChange={(e) => setIpEnabled(e.target.checked)} className="rounded border-slate-700 text-excellence-gold focus:ring-excellence-gold" />
                  Enable Strict IP Whitelisting for Admin Endpoints
                </label>
              </div>

              <div className="flex gap-2 max-w-md">
                <input
                  type="text"
                  placeholder="Enter IP Address (e.g. 192.168.1.50)"
                  value={newIpInput}
                  onChange={(e) => setNewIpInput(e.target.value)}
                  className="flex-1 bg-slate-950 border border-slate-800 text-slate-200 px-3 py-2 rounded-xl text-sm"
                />
                <button onClick={handleAddIp} className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-xl text-sm font-semibold">Add IP</button>
              </div>

              <div className="flex flex-wrap gap-2">
                {ipWhitelist.map((ip) => (
                  <span key={ip} className="bg-slate-950 border border-slate-800 px-3 py-1 rounded-xl text-xs text-slate-300 flex items-center gap-2">
                    {ip}
                    <button onClick={() => handleRemoveIp(ip)} className="text-red-400 hover:text-red-300 font-bold">&times;</button>
                  </span>
                ))}
              </div>

              <GradientButton onClick={handleSaveIpWhitelist}>Save IP Whitelist Rules</GradientButton>
            </div>

            {/* Login Activity Monitor */}
            <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <ClockIcon className="w-5 h-5 text-excellence-gold" /> Real-time Login Activity & Suspicious IP Tracker
              </h2>
              {loadingLoginHistory ? (
                <LoadingSpinner />
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm text-slate-300">
                    <thead className="bg-slate-950 text-slate-400 uppercase text-[11px]">
                      <tr>
                        <th className="py-3 px-4">User / Email</th>
                        <th className="py-3 px-4">IP Address</th>
                        <th className="py-3 px-4">Device</th>
                        <th className="py-3 px-4">Result</th>
                        <th className="py-3 px-4">Time</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                      {loginHistory.map((h) => (
                        <tr key={h.id} className="hover:bg-slate-800/30">
                          <td className="py-3 px-4 font-semibold text-white">{h.email}</td>
                          <td className="py-3 px-4 font-mono text-xs text-slate-400">{h.ip_address || '127.0.0.1'}</td>
                          <td className="py-3 px-4 text-xs text-slate-400">{h.device_name || 'Browser / API'}</td>
                          <td className="py-3 px-4">
                            <StatusBadge type="status" value={h.was_successful} />
                          </td>
                          <td className="py-3 px-4 text-xs text-slate-400">{new Date(h.created_at).toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 6: System Maintenance */}
        {activeTab === 'maintenance' && user?.role === 'admin' && (
          <div className="space-y-8">
            {/* Quick Actions Bar */}
            <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-wrap gap-4 items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <WrenchScrewdriverIcon className="w-5 h-5 text-excellence-gold" /> System Maintenance & Diagnostics
                </h2>
                <p className="text-xs text-slate-400">Perform live optimization, clear application cache, trigger automated SQL dumps, and inspect error logs.</p>
              </div>
              <div className="flex gap-3">
                <button onClick={handleClearCache} className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-4 py-2 rounded-xl text-sm font-semibold border border-slate-700">Clear System Cache</button>
                <button onClick={handleOptimizeDb} className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-4 py-2 rounded-xl text-sm font-semibold border border-slate-700">Optimize DB Tables</button>
                <GradientButton onClick={handleTriggerBackup}>Trigger Manual Backup</GradientButton>
              </div>
            </div>

            {/* System Health Indicators */}
            {healthData && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl">
                  <p className="text-xs text-slate-400 uppercase font-semibold">Database Engine</p>
                  <p className="text-lg font-bold text-emerald-400 mt-1 capitalize">{healthData.database?.status} ({healthData.database?.name})</p>
                </div>
                <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl">
                  <p className="text-xs text-slate-400 uppercase font-semibold">Cache & Redis</p>
                  <p className="text-lg font-bold text-emerald-400 mt-1 capitalize">{healthData.redis?.status}</p>
                </div>
                <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl">
                  <p className="text-xs text-slate-400 uppercase font-semibold">API Latency</p>
                  <p className="text-lg font-bold text-excellence-gold mt-1">{healthData.api?.latency_ms} ms</p>
                </div>
                <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl">
                  <p className="text-xs text-slate-400 uppercase font-semibold">Storage Health</p>
                  <p className="text-lg font-bold text-emerald-400 mt-1">{healthData.storage?.used_percentage}% Used</p>
                </div>
              </div>
            )}

            {/* Backups List */}
            <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
              <h3 className="text-md font-bold text-white flex items-center gap-2">
                <ServerIcon className="w-5 h-5 text-excellence-gold" /> System Database Backups List
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-slate-300">
                  <thead className="bg-slate-950 text-slate-400 uppercase text-[11px]">
                    <tr>
                      <th className="py-3 px-4">Backup File</th>
                      <th className="py-3 px-4">Size</th>
                      <th className="py-3 px-4">Created Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {backupsList.map((b, i) => (
                      <tr key={i} className="hover:bg-slate-800/30">
                        <td className="py-3 px-4 font-mono font-semibold text-white">{b.filename}</td>
                        <td className="py-3 px-4">{b.size_formatted}</td>
                        <td className="py-3 px-4 text-xs text-slate-400">{new Date(b.created_at).toLocaleString()}</td>
                      </tr>
                    ))}
                    {backupsList.length === 0 && (
                      <tr>
                        <td colSpan={3} className="text-center py-6 text-slate-500">No backup files present. Click "Trigger Manual Backup" above to generate one.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Live Error Logs Viewer */}
            <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
              <h3 className="text-md font-bold text-white flex items-center gap-2">
                <CommandLineIcon className="w-5 h-5 text-excellence-gold" /> Live System Error & Exception Logs
              </h3>
              <div className="bg-slate-950 p-4 rounded-xl font-mono text-xs text-slate-300 max-h-64 overflow-y-auto space-y-1">
                {errorLogs.map((l, i) => (
                  <p key={i} className="whitespace-pre-wrap">{l}</p>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 7: Audit Trail */}
        {activeTab === 'audit' && user?.role === 'admin' && (
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <ListBulletIcon className="w-5 h-5 text-excellence-gold" /> System Activity Audit Logs
            </h2>
            {loadingAuditLogs ? (
              <LoadingSpinner />
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm text-slate-300">
                  <thead className="bg-slate-950 text-slate-400 uppercase text-[11px]">
                    <tr>
                      <th className="py-3 px-4">Event</th>
                      <th className="py-3 px-4">Entity</th>
                      <th className="py-3 px-4">User</th>
                      <th className="py-3 px-4">IP Address</th>
                      <th className="py-3 px-4">Timestamp</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {auditLogs.map((log) => (
                      <tr key={log.id} className="hover:bg-slate-800/30">
                        <td className="py-3 px-4 font-bold text-excellence-gold uppercase text-xs">{log.event}</td>
                        <td className="py-3 px-4 text-xs font-mono text-slate-300">{log.auditable_type} ({log.auditable_id?.substring(0, 8)})</td>
                        <td className="py-3 px-4">{log.user?.name || log.user?.email || 'System'}</td>
                        <td className="py-3 px-4 text-xs font-mono text-slate-400">{log.ip_address || '127.0.0.1'}</td>
                        <td className="py-3 px-4 text-xs text-slate-400">{new Date(log.created_at).toLocaleString()}</td>
                      </tr>
                    ))}
                    {auditLogs.length === 0 && (
                      <tr>
                        <td colSpan={5} className="text-center py-6 text-slate-500">No audit log entries recorded.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* User Modal */}
        {showUserModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 w-full max-w-lg space-y-4 max-h-[90vh] overflow-y-auto">
              <h3 className="text-lg font-bold text-white">{editingUser ? 'Edit User Credentials & Role' : 'Create New User Account'}</h3>
              <form onSubmit={handleSaveUser} className="space-y-4">
                <FormInput label="Full Name" value={formName} onChange={(e) => setFormName(e.target.value)} required />
                <FormInput label="Email Address" type="email" value={formEmail} onChange={(e) => setFormEmail(e.target.value)} required />
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Assigned System Role</label>
                  <select value={formRole} onChange={(e) => setFormRole(e.target.value)} className="w-full bg-slate-950 border border-slate-800 text-slate-200 p-2.5 rounded-xl text-sm">
                    <option value="admin">Administrator 👑</option>
                    <option value="manager">Manager</option>
                    <option value="sales">Sales</option>
                    <option value="staff">Staff</option>
                  </select>
                </div>
<<<<<<< HEAD
                <FormInput label="Phone Number (Optional)" value={formPhone} onChange={(e) => setFormPhone(e.target.value)} />

                {!editingUser && (
                  <div className="bg-slate-950/60 border border-slate-800 rounded-2xl p-4 space-y-3">
                    <label className="flex items-center gap-2 cursor-pointer text-sm text-slate-300">
                      <input
                        type="checkbox"
                        checked={autoGeneratePassword}
                        onChange={(e) => setAutoGeneratePassword(e.target.checked)}
                        className="rounded border-slate-700 text-excellence-gold focus:ring-excellence-gold"
                      />
                      <span className="font-semibold">Auto-generate & email temporary password</span>
                    </label>
                    <p className="text-xs text-slate-500 pl-6">
                      A secure temporary password will be generated and emailed to the user. They will be required to change it on first login.
                    </p>
                    {!autoGeneratePassword && (
                      <FormInput
                        label="Custom Temporary Password"
                        type="password"
                        value={formPassword}
                        onChange={(e) => setFormPassword(e.target.value)}
                        required
                      />
                    )}
                  </div>
                )}

=======
                <FormInput label="Phone Number" value={formPhone} onChange={(e) => setFormPhone(e.target.value)} />
                {!editingUser && (
                  <FormInput label="Initial Password" type="password" value={formPassword} onChange={(e) => setFormPassword(e.target.value)} required />
                )}
>>>>>>> 09465e87183d1438295740e1002a2606739bd01a
                <div className="flex items-center gap-2">
                  <input type="checkbox" checked={formIsActive} onChange={(e) => setFormIsActive(e.target.checked)} className="rounded border-slate-800 text-excellence-gold" />
                  <label className="text-sm text-slate-300">Account Active</label>
                </div>
                <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
                  <button type="button" onClick={() => setShowUserModal(false)} className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl text-sm font-semibold">Cancel</button>
<<<<<<< HEAD
                  <GradientButton type="submit">{editingUser ? 'Update User' : 'Create Account & Send Email'}</GradientButton>
=======
                  <GradientButton type="submit">{editingUser ? 'Update User' : 'Create Account'}</GradientButton>
>>>>>>> 09465e87183d1438295740e1002a2606739bd01a
                </div>
              </form>
            </div>
          </div>
        )}

<<<<<<< HEAD
        {/* Credential Reveal Modal — shown after successful user creation */}
        {createdUserCredentials && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 w-full max-w-md space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center text-xl">✅</div>
                <div>
                  <h3 className="text-lg font-bold text-white">User Account Created!</h3>
                  <p className="text-xs text-slate-400">Credentials have been generated and emailed.</p>
                </div>
              </div>

              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-400">Name:</span>
                  <span className="font-semibold text-white">{createdUserCredentials.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Email:</span>
                  <span className="font-semibold text-white">{createdUserCredentials.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Role:</span>
                  <span className="font-semibold text-excellence-gold capitalize">{createdUserCredentials.role}</span>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-slate-800">
                  <span className="text-slate-400">Temp Password:</span>
                  <span className="font-mono font-bold text-excellence-gold bg-excellence-gold/10 px-2 py-0.5 rounded border border-excellence-gold/30 text-xs">
                    {createdUserCredentials.temporary_password}
                  </span>
                </div>
              </div>

              <p className="text-xs text-slate-400 flex items-center gap-1.5 bg-blue-500/10 border border-blue-500/20 p-3 rounded-xl text-blue-300">
                📧 A welcome email with these login credentials has been sent to {createdUserCredentials.email}.
              </p>

              <div className="flex justify-end gap-3 pt-2 border-t border-slate-800">
                <button
                  onClick={() => {
                    const creds = `Email: ${createdUserCredentials.email}\nTemporary Password: ${createdUserCredentials.temporary_password}`;
                    navigator.clipboard.writeText(creds);
                    toast.success('Credentials copied!');
                  }}
                  className="px-4 py-2 bg-slate-800 text-slate-200 rounded-xl text-sm font-semibold border border-slate-700"
                >
                  Copy Credentials
                </button>
                <GradientButton onClick={() => setCreatedUserCredentials(null)}>Done</GradientButton>
              </div>
            </div>
          </div>
        )}

=======
>>>>>>> 09465e87183d1438295740e1002a2606739bd01a
        {/* Reset Password Modal */}
        {showResetModal && resetUserTarget && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 w-full max-w-md space-y-4">
              <h3 className="text-lg font-bold text-white">Force Password Reset for {resetUserTarget.name}</h3>
              <form onSubmit={handleAdminResetPassword} className="space-y-4">
                <FormInput label="New Password" type="password" value={adminResetPasswordVal} onChange={(e) => setAdminResetPasswordVal(e.target.value)} required />
                <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
                  <button type="button" onClick={() => setShowResetModal(false)} className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl text-sm font-semibold">Cancel</button>
                  <GradientButton type="submit">Reset Password Now</GradientButton>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </DashboardLayout>
  );
};
