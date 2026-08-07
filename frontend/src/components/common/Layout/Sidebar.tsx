import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../hooks/useAuth';
import {
  HomeIcon,
  ShoppingCartIcon,
  UsersIcon,
  ChartBarIcon,
  Cog6ToothIcon,
  ArrowRightOnRectangleIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from '@heroicons/react/24/outline';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const navigation = [
  { name: 'Dashboard', href: '/', icon: HomeIcon, roles: ['admin', 'manager', 'sales', 'staff'] },
  { name: 'Orders', href: '/orders', icon: ShoppingCartIcon, roles: ['admin', 'manager', 'sales', 'staff'] },
  { name: 'Clients', href: '/clients', icon: UsersIcon, roles: ['admin', 'manager', 'sales', 'staff'] },
  { name: 'Reports', href: '/reports', icon: ChartBarIcon, roles: ['admin', 'manager'] },
  { name: 'Settings', href: '/settings', icon: Cog6ToothIcon, roles: ['admin', 'manager', 'sales', 'staff'] },
];

export const Sidebar: React.FC<SidebarProps> = ({ collapsed, onToggle }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const visibleNavigation = navigation.filter((item) => item.roles.includes(user?.role || 'staff'));

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div
      className={`bg-excellence-dark text-slate-300 flex flex-col transition-all duration-300 relative border-r border-slate-800 shadow-xl ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Sidebar Header */}
      <div className="p-5 flex items-center justify-between border-b border-slate-800/60 bg-slate-950/20">
        {!collapsed && (
          <div className="animate-fade-in">
            <h1 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-excellence-gold animate-pulse"></span>
              Excellence <span className="text-excellence-gold">Hub</span>
            </h1>
            <p className="text-[10px] uppercase tracking-wider font-semibold text-slate-500">Internal Operations</p>
          </div>
        )}
        {collapsed && (
          <div className="w-8 h-8 rounded-lg bg-excellence-gold flex items-center justify-center font-bold text-white text-base shadow-lg shadow-excellence-gold/25 mx-auto">
            E
          </div>
        )}
        <button
          onClick={onToggle}
          className="absolute -right-3 top-6 bg-excellence-gold hover:bg-excellence-gold-hover text-white p-1 rounded-full border-2 border-excellence-dark transition-all duration-200 shadow-md active:scale-95"
        >
          {collapsed ? (
            <ChevronRightIcon className="w-3.5 h-3.5" />
          ) : (
            <ChevronLeftIcon className="w-3.5 h-3.5" />
          )}
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-3 space-y-1.5 mt-8">
        {visibleNavigation.map((item) => (
          <NavLink
            key={item.name}
            to={item.href}
            className={({ isActive }) =>
              `flex items-center px-3.5 py-3 rounded-xl transition-all duration-200 group relative ${
                isActive
                  ? 'bg-excellence-gold text-white font-semibold shadow-lg shadow-excellence-gold/20'
                  : 'hover:bg-slate-800/50 hover:text-slate-100'
              } ${collapsed ? 'justify-center' : ''}`
            }
            title={collapsed ? item.name : undefined}
          >
            {({ isActive }) => (
              <>
                <item.icon className={`w-5 h-5 transition-transform duration-200 group-hover:scale-110 ${collapsed ? '' : 'mr-3'}`} />
                {!collapsed && <span className="text-sm tracking-wide">{item.name}</span>}
                
                {/* Active left bar indicator */}
                {isActive && !collapsed && (
                  <span className="absolute left-0 top-3 bottom-3 w-1 bg-white rounded-r-full" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Sidebar Footer */}
      <div className="p-4 border-t border-slate-800/60 bg-slate-950/20">
        {!collapsed && (
          <div className="flex items-center space-x-3 mb-5 p-2 rounded-xl bg-slate-900/40 border border-slate-800/40 animate-fade-in">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-excellence-gold to-amber-500 flex items-center justify-center shadow-md">
              <span className="text-white font-bold text-base shadow-sm">
                {user?.name?.charAt(0) || 'U'}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-white truncate leading-snug">{user?.name}</p>
              <p className="text-[10px] text-slate-500 capitalize truncate font-medium">{user?.role || 'Staff'}</p>
            </div>
          </div>
        )}
        <button
          onClick={handleLogout}
          className={`flex items-center w-full px-3.5 py-3 text-sm text-slate-400 hover:text-white hover:bg-red-500/10 hover:border-red-500/20 border border-transparent rounded-xl transition-all duration-200 active:scale-98 ${
            collapsed ? 'justify-center' : ''
          }`}
          title={collapsed ? 'Sign Out' : undefined}
        >
          <ArrowRightOnRectangleIcon className={`w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5 ${collapsed ? '' : 'mr-3'}`} />
          {!collapsed && <span className="font-medium tracking-wide">Sign Out</span>}
        </button>
      </div>
    </div>
  );
};
