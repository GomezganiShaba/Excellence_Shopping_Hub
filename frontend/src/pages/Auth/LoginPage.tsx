import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { FormInput } from '../../components/common/UI/Input/FormInput';
import { toast } from 'react-hot-toast';
import { motion } from 'framer-motion';

import {
  EnvelopeIcon,
  LockClosedIcon,
  EyeIcon,
  EyeSlashIcon,
  UserGroupIcon
} from '@heroicons/react/24/outline';

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const { login } = useAuth();
  const navigate = useNavigate();

  // Load remembered email on mount
  useEffect(() => {
    const savedEmail = localStorage.getItem('remembered_email');
    if (savedEmail) {
      setEmail(savedEmail);
      setRememberMe(true);
    }
  }, []);

  const handleQuickLogin = (roleEmail: string, rolePw: string) => {
    setEmail(roleEmail);
    setPassword(rolePw);
  };

  const validate = () => {
    const newErrors: { email?: string; password?: string } = {};
    if (!email) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsLoading(true);

    try {
      await login({ email, password });
      
      if (rememberMe) {
        localStorage.setItem('remembered_email', email);
      } else {
        localStorage.removeItem('remembered_email');
      }

      toast.success('Authentication successful. Welcome back!');
      navigate('/');
    } catch (error: any) {
      const message = error.response?.data?.message || error.message || 'Login failed';
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-[#FAF9F6] via-[#F4F3EF] to-[#EAE6DF] font-sans antialiased text-slate-800 relative overflow-hidden px-4 py-12">
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#f58926]/5 rounded-full blur-3xl pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none animate-pulse-glow" style={{ animationDelay: '-4s' }} />

      <div className="w-full max-w-md flex flex-col items-center relative z-10">
        
        {/* Central Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="w-full"
        >
          <div className="p-8 sm:p-10 bg-white/80 border border-white/50 backdrop-blur-md rounded-2xl shadow-xl flex flex-col gap-6">
            
            {/* Brand Header */}
            <div className="flex flex-col items-center gap-2 text-center border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-400 to-[#f58926] text-white flex items-center justify-center font-black text-xl shadow-lg shadow-amber-500/20">
                  E
                </div>
                <div className="flex flex-col text-left">
                  <h1 className="text-2xl font-black text-slate-900 tracking-tight leading-none">
                    Excellence
                  </h1>
                  <p className="text-[#f58926] text-[11px] font-bold tracking-[0.18em] uppercase mt-0.5">
                    Shopping Hub
                  </p>
                </div>
              </div>
            </div>

            <div className="text-center">
              <h2 className="text-2xl font-extrabold text-slate-800 tracking-tight font-heading">
                Welcome Back
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Sign in to your role-based operations workspace.
              </p>
            </div>

            {/* Quick Role Selectors */}
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 space-y-2">
              <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider text-center flex items-center justify-center gap-1">
                <UserGroupIcon className="w-3.5 h-3.5 text-excellence-gold" /> Demo Role Credentials
              </p>
              <div className="grid grid-cols-2 gap-1.5 text-xs">
                <button
                  type="button"
                  onClick={() => handleQuickLogin('admin@excellencehub.com', 'Admin@123456')}
                  className="bg-white hover:bg-slate-100 border border-slate-200 p-2 rounded-lg text-slate-700 font-semibold text-left transition-colors"
                >
                  👑 Admin
                  <span className="block text-[10px] text-slate-400 font-normal truncate">admin@excellencehub.com</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickLogin('manager@excellencehub.com', 'Manager@123456')}
                  className="bg-white hover:bg-slate-100 border border-slate-200 p-2 rounded-lg text-slate-700 font-semibold text-left transition-colors"
                >
                  📊 Manager
                  <span className="block text-[10px] text-slate-400 font-normal truncate">manager@excellencehub.com</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickLogin('sales@excellencehub.com', 'Sales@123456')}
                  className="bg-white hover:bg-slate-100 border border-slate-200 p-2 rounded-lg text-slate-700 font-semibold text-left transition-colors"
                >
                  💼 Sales
                  <span className="block text-[10px] text-slate-400 font-normal truncate">sales@excellencehub.com</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickLogin('staff@excellencehub.com', 'Staff@123456')}
                  className="bg-white hover:bg-slate-100 border border-slate-200 p-2 rounded-lg text-slate-700 font-semibold text-left transition-colors"
                >
                  📋 Staff
                  <span className="block text-[10px] text-slate-400 font-normal truncate">staff@excellencehub.com</span>
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <FormInput
                label="Email Address"
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors({ ...errors, email: undefined });
                }}
                error={errors.email}
                placeholder="name@excellencehub.com"
                icon={<EnvelopeIcon className="w-5 h-5 text-slate-400" />}
              />

              <FormInput
                label="Password"
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) setErrors({ ...errors, password: undefined });
                }}
                error={errors.password}
                placeholder="••••••••"
                icon={<LockClosedIcon className="w-5 h-5 text-slate-400" />}
                rightElement={
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-slate-400 hover:text-slate-600 transition-colors focus:outline-none"
                  >
                    {showPassword ? (
                      <EyeSlashIcon className="w-5 h-5" />
                    ) : (
                      <EyeIcon className="w-5 h-5" />
                    )}
                  </button>
                }
              />

              <div className="flex items-center justify-between text-xs sm:text-sm">
                <label className="flex items-center gap-2.5 cursor-pointer text-slate-600 hover:text-slate-800 transition-colors select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded border border-slate-300 bg-white text-[#f58926] focus:ring-[#f58926]/50 focus:ring-offset-0 focus:ring-2 w-4 h-4 cursor-pointer accent-[#f58926]"
                  />
                  Remember me
                </label>
                <Link
                  to="/forgot-password"
                  className="font-semibold text-[#f58926] hover:text-[#d97316] transition-colors"
                >
                  Forgot password?
                </Link>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full relative overflow-hidden font-bold rounded-lg text-sm text-white px-5 py-3 transition-all duration-300 transform active:scale-98 shadow-md border-0 bg-[#f58926] hover:bg-[#d97316] hover:shadow-lg hover:shadow-[#f58926]/20 focus:outline-none focus:ring-2 focus:ring-[#f58926]/50 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed disabled:pointer-events-none"
                >
                  <div className="flex items-center justify-center gap-2">
                    {isLoading && (
                      <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                    )}
                    <span>Sign In</span>
                  </div>
                </button>
              </div>
            </form>
          </div>
        </motion.div>

        {/* Footer */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="w-full text-center text-xs text-slate-400 mt-8 border-t border-slate-200/50 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3"
        >
          <p>© 2026 Excellence Hub.</p>
          <div className="flex gap-5">
            <span className="hover:text-slate-600 cursor-pointer transition-colors">Support</span>
            <span className="hover:text-slate-600 cursor-pointer transition-colors">Security Policy</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
