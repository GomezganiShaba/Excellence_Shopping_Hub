import React, { useState } from 'react';
import { useAuth } from '../../../hooks/useAuth';
import { useNavigate, useLocation } from 'react-router-dom';
import { MagnifyingGlassIcon, BellIcon, ArrowRightOnRectangleIcon, Cog6ToothIcon, UserIcon } from '@heroicons/react/24/outline';

interface HeaderProps {
  title?: string;
}

export const Header: React.FC<HeaderProps> = ({ title }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  // Convert current path to readable breadcrumbs
  const getBreadcrumbs = () => {
    const paths = location.pathname.split('/').filter(Boolean);
    if (paths.length === 0) return [{ name: 'Home', href: '/' }];
    
    const breadcrumbs = [{ name: 'Home', href: '/' }];
    let currentHref = '';
    
    paths.forEach((path, index) => {
      currentHref += `/${path}`;
      const name = path.charAt(0).toUpperCase() + path.slice(1).replace('-', ' ');
      breadcrumbs.push({ name, href: currentHref });
    });
    
    return breadcrumbs;
  };

  const breadcrumbs = getBreadcrumbs();

  return (
    <header className="bg-white border-b border-slate-100 px-8 py-4 relative z-30 shadow-sm">
      <div className="flex items-center justify-between">
        {/* Left Side: Title & Breadcrumbs */}
        <div className="space-y-1">
          <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">
            {title || 'Dashboard'}
          </h2>
          <nav className="flex items-center space-x-1.5 text-xs text-slate-400 font-medium">
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={crumb.href}>
                {idx > 0 && <span className="text-slate-300">/</span>}
                {idx === breadcrumbs.length - 1 ? (
                  <span className="text-slate-600 font-semibold">{crumb.name}</span>
                ) : (
                  <button onClick={() => navigate(crumb.href)} className="hover:text-excellence-gold transition-colors">
                    {crumb.name}
                  </button>
                )}
              </React.Fragment>
            ))}
          </nav>
        </div>

        {/* Right Side: Search, Notifications & Profile Dropdown */}
        <div className="flex items-center space-x-5">
          {/* Search bar */}
          <div className="relative hidden md:block">
            <input
              type="text"
              placeholder="Search something... (Ctrl + K)"
              className="w-72 pl-10 pr-4 py-2 text-xs border border-slate-200 rounded-xl bg-slate-50/50 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-excellence-gold focus:bg-white focus:border-transparent transition-all duration-200"
            />
            <MagnifyingGlassIcon className="absolute left-3.5 top-2.5 w-4 h-4 text-slate-400" />
            <kbd className="absolute right-3 top-2 px-1.5 py-0.5 text-[9px] font-bold text-slate-400 bg-slate-100 rounded border border-slate-200">
              /
            </kbd>
          </div>

          {/* Notifications Button */}
          <button className="relative p-2.5 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-xl transition-all duration-200 active:scale-95">
            <BellIcon className="w-5.5 h-5.5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-white"></span>
          </button>

          {/* User Profile Area */}
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center space-x-3 p-1.5 hover:bg-slate-50 rounded-xl transition-all duration-200 active:scale-98"
            >
              <div className="w-9 h-9 rounded-xl bg-excellence-gold flex items-center justify-center shadow-md shadow-excellence-gold/15 text-white font-bold text-sm">
                {user?.name?.charAt(0) || 'U'}
              </div>
              <div className="hidden md:block text-left">
                <p className="text-xs font-bold text-slate-800 leading-tight">{user?.name}</p>
                <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">{user?.role || 'Staff'}</p>
              </div>
              <svg
                className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Profile Dropdown Menu */}
            {dropdownOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setDropdownOpen(false)} />
                <div className="absolute right-0 mt-2 w-48 rounded-xl bg-white border border-slate-100 shadow-xl py-1.5 z-20 animate-fade-in text-sm text-slate-700">
                  <div className="px-4 py-2 border-b border-slate-100">
                    <p className="text-xs text-slate-400 font-medium">Logged in as</p>
                    <p className="text-xs font-bold text-slate-800 truncate">{user?.email}</p>
                  </div>
                  
                  <button
                    onClick={() => {
                      setDropdownOpen(false);
                      navigate('/settings');
                    }}
                    className="flex w-full items-center px-4 py-2 hover:bg-slate-50 text-left gap-2.5 transition-colors"
                  >
                    <UserIcon className="w-4 h-4 text-slate-400" />
                    My Profile
                  </button>
                  <button
                    onClick={() => {
                      setDropdownOpen(false);
                      navigate('/settings');
                    }}
                    className="flex w-full items-center px-4 py-2 hover:bg-slate-50 text-left gap-2.5 transition-colors"
                  >
                    <Cog6ToothIcon className="w-4 h-4 text-slate-400" />
                    Account Settings
                  </button>
                  
                  <hr className="my-1.5 border-slate-100" />
                  
                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center px-4 py-2 hover:bg-red-50 text-red-600 text-left gap-2.5 transition-colors"
                  >
                    <ArrowRightOnRectangleIcon className="w-4 h-4" />
                    Sign Out
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};