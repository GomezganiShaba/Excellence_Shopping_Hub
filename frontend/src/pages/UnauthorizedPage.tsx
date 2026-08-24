import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldExclamationIcon, ArrowLeftIcon } from '@heroicons/react/24/outline';
import { useAuth } from '../hooks/useAuth';

export const UnauthorizedPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6 text-white">
      <div className="max-w-md w-full text-center space-y-6 bg-slate-800/80 p-8 rounded-2xl border border-slate-700 shadow-2xl">
        <div className="w-16 h-16 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-500 flex items-center justify-center mx-auto">
          <ShieldExclamationIcon className="w-10 h-10" />
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl font-black text-white tracking-tight">Access Denied</h1>
          <p className="text-xs text-slate-400 leading-relaxed">
            Your user account role (<span className="text-[#f58926] font-bold uppercase">{user?.role || 'Staff'}</span>) does not have permission to access this module.
          </p>
        </div>

        <div className="p-3.5 bg-slate-900/60 rounded-xl border border-slate-700 text-xs text-slate-300 font-mono">
          Required permissions for target module restricted by RBAC rules.
        </div>

        <button
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#f58926] hover:bg-amber-600 text-white font-bold text-xs transition-all shadow-md active:scale-95"
        >
          <ArrowLeftIcon className="w-4 h-4" />
          Return to Dashboard
        </button>
      </div>
    </div>
  );
};
