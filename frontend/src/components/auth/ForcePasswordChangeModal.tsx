import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { settingsApi } from '../../api/settings/settingsApi';
import { authApi } from '../../api/auth/authApi';
import { toast } from 'react-hot-toast';
import { FormInput } from '../common/UI/Input/FormInput';
import { GradientButton } from '../common/UI/Button/GradientButton';
import { KeyIcon, ShieldExclamationIcon, ArrowRightOnRectangleIcon } from '@heroicons/react/24/outline';

export const ForcePasswordChangeModal: React.FC = () => {
  const { user, logout } = useAuth();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // If user is not flagged, do not render
  if (!user || !user.must_change_password) {
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (newPassword.length < 8) {
      toast.error('New password must be at least 8 characters long.');
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error('New password and confirmation do not match.');
      return;
    }

    if (currentPassword === newPassword) {
      toast.error('Your new password cannot be the same as the temporary password.');
      return;
    }

    setIsLoading(true);
    try {
      await settingsApi.updatePassword({
        current_password: currentPassword,
        password: newPassword,
        password_confirmation: confirmPassword,
      });

      toast.success('Password updated successfully! Welcome to your dashboard.');
      
      // Refresh current user session
      const { data } = await authApi.me();
      if (data?.user) {
        window.location.reload();
      }
    } catch (err: any) {
      const errMsg = err.response?.data?.message || 'Failed to update temporary password. Please check your credentials.';
      toast.error(errMsg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-4">
      <div className="bg-slate-900 border border-slate-700/60 rounded-3xl p-6 sm:p-8 w-full max-w-md shadow-2xl space-y-6 animate-in fade-in zoom-in duration-200">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <ShieldExclamationIcon className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight">Security Action Required</h2>
            <p className="text-xs text-slate-400">First-Time Login Security Setup</p>
          </div>
        </div>

        <div className="bg-slate-950/70 border border-slate-800 p-3.5 rounded-2xl text-xs text-slate-300 space-y-1">
          <p className="font-semibold text-amber-400">Hello, {user.name || user.email}!</p>
          <p>
            You are logging in with a temporary password provided by your administrator. To ensure the security of your account, you must set a new personal password before continuing.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <FormInput
            label="Temporary Password"
            type="password"
            placeholder="Enter the password provided in your email"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            required
          />

          <FormInput
            label="Create New Password"
            type="password"
            placeholder="Min. 8 characters with letters & numbers"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
          />

          <FormInput
            label="Confirm New Password"
            type="password"
            placeholder="Re-enter your new password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          <div className="pt-2 space-y-3">
            <GradientButton type="submit" className="w-full py-3 justify-center text-sm font-bold shadow-lg" disabled={isLoading}>
              <KeyIcon className="w-4 h-4 mr-2" />
              {isLoading ? 'Securing Account...' : 'Set New Password & Continue'}
            </GradientButton>

            <button
              type="button"
              onClick={() => logout()}
              className="w-full flex items-center justify-center gap-1.5 text-xs text-slate-400 hover:text-slate-200 py-2 transition-colors"
            >
              <ArrowRightOnRectangleIcon className="w-4 h-4" />
              Sign Out and return to Login
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
