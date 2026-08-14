import React, { useState } from 'react';
import { useAuth } from '../../../hooks/useAuth';
import { useNavigate, useLocation } from 'react-router-dom';
import { MagnifyingGlassIcon, ArrowRightOnRectangleIcon, Cog6ToothIcon, UserIcon, SunIcon, MoonIcon } from '@heroicons/react/24/outline';
import { CommandPaletteModal } from '../Navigation/CommandPaletteModal';
import { NotificationCenter } from '../Notifications/NotificationCenter';
import { useTheme } from '../../../context/ThemeContext';

interface HeaderProps {
  title?: string;
}

export const Header: React.FC<HeaderProps> = ({ title }) => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const getBreadcrumbs = () => {
    const paths = location.pathname.split('/').filter(Boolean);
    if (paths.length === 0) return [{ name: 'Home', href: '/' }];
    
    const breadcrumbs = [{ name: 'Home', href: '/' }];
    let currentHref = '';
    
    paths.forEach((path) => {
      currentHref += `/${path}`;
      const name = path.charAt(0).toUpperCase() + path.slice(1).replace('-', ' ');
      breadcrumbs.push({ name, href: currentHref });
    });
    
    return breadcrumbs;
  };

  const breadcrumbs = getBreadcrumbs();

  return (
    <>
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

          {/* Right Side: Quick Search, Theme Toggle, Notifications & Profile */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            {/* Search Trigger */}
            <div className="relative hidden md:block">
              <button
                onClick={() => setCommandPaletteOpen(true)}
                className="w-72 pl-10 pr-4 py-2 text-xs border border-slate-200 rounded-xl bg-slate-50/50 text-slate-400 text-left hover:border-slate-300 hover:bg-white transition-all flex items-center justify-between"
              >
                <span className="flex items-center gap-2">
                  <MagnifyingGlassIcon className="w-4 h-4 text-slate-400" />
                  Search commands...
                </span>
                <kbd className="px-1.5 py-0.5 text-[9px] font-bold text-slate-400 bg-slate-100 rounded border border-slate-200 font-mono">
                  Ctrl + K
                </kbd>
              </button>
            </div>

            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-all border border-slate-200/80 active:scale-95"
              title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
              aria-label="Toggle Theme"
            >
              {theme === 'light' ? (
                <MoonIcon className="w-5 h-5 text-slate-600" />
              ) : (
                <SunIcon className="w-5 h-5 text-amber-500" />
              )}
            </button>

            {/* Notification Center */}
            <NotificationCenter />

            {/* User Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center space-x-3 p-1.5 hover:bg-slate-50 rounded-xl transition-all duration-200 active:scale-98"
              >
                <div className="w-9 h-9 rounded-xl bg-[#f58926] flex items-center justify-center shadow-md shadow-[#f58926]/15 text-white font-bold text-sm">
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

      {/* Global Command Palette Modal */}
      <CommandPaletteModal
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
      />
    </>
  );
};