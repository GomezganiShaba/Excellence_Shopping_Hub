import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../hooks/useAuth';
import {
  HomeIcon,
  ShoppingCartIcon,
  UsersIcon,
  ChartBarIcon,
  Cog6ToothIcon,
  UserGroupIcon,
  DocumentTextIcon,
  ShieldCheckIcon,
  WrenchScrewdriverIcon,
  AdjustmentsHorizontalIcon,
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
  { name: 'Reports', href: '/reports', icon: ChartBarIcon, roles: ['admin', 'manager', 'sales'] },
  { name: 'User Directory', href: '/users', icon: UserGroupIcon, roles: ['admin', 'manager'] },
  { name: 'System Config', href: '/system-config', icon: AdjustmentsHorizontalIcon, roles: ['admin'] },
  { name: 'Security & Compliance', href: '/security', icon: ShieldCheckIcon, roles: ['admin'] },
  { name: 'System Health', href: '/system-health', icon: WrenchScrewdriverIcon, roles: ['admin', 'manager'] },
  { name: 'Audit Logs', href: '/audit-logs', icon: DocumentTextIcon, roles: ['admin'] },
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
      <div className="px-5 py-4.5 border-b border-slate-800/60 bg-slate-950/30">
        {!collapsed ? (
          <div className="flex items-center justify-between gap-3 animate-fade-in">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-[#f58926] text-white flex items-center justify-center font-black shadow-md shrink-0">
                E
              </div>
              <div className="flex flex-col min-w-0">
                <h1 className="text-lg font-extrabold text-white tracking-tight leading-none flex items-center gap-1">
                  Excellence <span className="text-[#f58926] font-extrabold text-lg">Hub</span>
                </h1>
                <p className="text-slate-300 text-[10px] font-bold tracking-wider uppercase truncate mt-1">
                  OPERATIONS RBAC
                </p>
              </div>
            </div>

            <button
              onClick={onToggle}
              aria-label="Collapse sidebar"
              className="p-1.5 text-slate-400 hover:text-white bg-slate-800/40 hover:bg-slate-800/80 rounded-lg border border-slate-700/50 transition-all duration-200 active:scale-95 shrink-0"
              title="Collapse Sidebar"
            >
              <ChevronLeftIcon className="w-4 h-4 text-slate-300" />
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3 animate-fade-in py-1">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-[#f58926] text-white flex items-center justify-center font-black shadow-md">
              E
            </div>
            <button
              onClick={onToggle}
              aria-label="Expand sidebar"
              className="p-1.5 text-slate-400 hover:text-white bg-slate-800/40 hover:bg-slate-800/80 rounded-lg border border-slate-700/50 transition-all duration-200 active:scale-95"
              title="Expand Sidebar"
            >
              <ChevronRightIcon className="w-4 h-4 text-slate-300" />
            </button>
          </div>
        )}
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-3 space-y-1 mt-6 overflow-y-auto">
        {visibleNavigation.map((item) => (
          <NavLink
            key={item.name}
            to={item.href}
            className={({ isActive }) =>
              `flex items-center px-3.5 py-2.5 rounded-xl transition-all duration-200 group relative ${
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
                {!collapsed && <span className="text-sm tracking-wide truncate">{item.name}</span>}
                
                {/* Active left bar indicator */}
                {isActive && !collapsed && (
                  <span className="absolute left-0 top-2.5 bottom-2.5 w-1 bg-white rounded-r-full" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Sidebar Footer */}
      <div className="p-4 border-t border-slate-800/60 bg-slate-950/20">
        {!collapsed && (
          <div className="flex items-center space-x-3 mb-4 p-2 rounded-xl bg-slate-900/40 border border-slate-800/40 animate-fade-in">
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
          className={`flex items-center w-full px-3.5 py-2.5 text-sm text-slate-400 hover:text-white hover:bg-red-500/10 hover:border-red-500/20 border border-transparent rounded-xl transition-all duration-200 active:scale-98 ${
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
