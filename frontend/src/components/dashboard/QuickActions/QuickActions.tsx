import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card } from '../../common/UI/Card/Card'
import {
  ShoppingBagIcon,
  UserPlusIcon,
  ChartBarIcon,
  Cog6ToothIcon,
  UsersIcon,
  DocumentTextIcon,
  BoltIcon,
} from '@heroicons/react/24/outline'

export const QuickActions: React.FC = () => {
  const navigate = useNavigate()

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey) {
        const key = e.key.toLowerCase()
        if (key === 'o') {
          e.preventDefault()
          navigate('/orders/new')
        } else if (key === 'c') {
          e.preventDefault()
          navigate('/clients')
        } else if (key === 'r') {
          e.preventDefault()
          navigate('/reports')
        } else if (key === 's') {
          e.preventDefault()
          navigate('/settings')
        } else if (key === 'u') {
          e.preventDefault()
          navigate('/settings')
        } else if (key === 'l') {
          e.preventDefault()
          navigate('/settings')
        }
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [navigate])

  const groups = [
    {
      category: 'Record Actions',
      actions: [
        {
          label: 'New Order',
          shortcut: 'Ctrl+O',
          icon: ShoppingBagIcon,
          onClick: () => navigate('/orders/new'),
          color: 'bg-blue-50/70 hover:bg-blue-100/80 text-blue-700 border-blue-200/60 hover:border-blue-300',
        },
        {
          label: 'Add Client',
          shortcut: 'Ctrl+C',
          icon: UserPlusIcon,
          onClick: () => navigate('/clients'),
          color: 'bg-amber-50/70 hover:bg-amber-100/80 text-[#f58926] border-amber-200/60 hover:border-amber-300',
        },
      ],
    },
    {
      category: 'Data & Insights',
      actions: [
        {
          label: 'View Reports',
          shortcut: 'Ctrl+R',
          icon: ChartBarIcon,
          onClick: () => navigate('/reports'),
          color: 'bg-emerald-50/70 hover:bg-emerald-100/80 text-emerald-700 border-emerald-200/60 hover:border-emerald-300',
        },
        {
          label: 'System Settings',
          shortcut: 'Ctrl+S',
          icon: Cog6ToothIcon,
          onClick: () => navigate('/settings'),
          color: 'bg-purple-50/70 hover:bg-purple-100/80 text-purple-700 border-purple-200/60 hover:border-purple-300',
        },
      ],
    },
    {
      category: 'Administration',
      actions: [
        {
          label: 'Users Manage',
          shortcut: 'Ctrl+U',
          icon: UsersIcon,
          onClick: () => navigate('/settings'),
          color: 'bg-cyan-50/70 hover:bg-cyan-100/80 text-cyan-700 border-cyan-200/60 hover:border-cyan-300',
        },
        {
          label: 'Audit Logs',
          shortcut: 'Ctrl+L',
          icon: DocumentTextIcon,
          onClick: () => navigate('/settings'),
          color: 'bg-orange-50/70 hover:bg-orange-100/80 text-orange-700 border-orange-200/60 hover:border-orange-300',
        },
      ],
    },
  ]

  return (
    <Card className="bg-white border border-slate-100 shadow-sm p-5 space-y-4 w-full">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-slate-900 text-[#f58926] shadow-sm">
            <BoltIcon className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-800 leading-snug">Quick Actions & Operational Triggers</h3>
            <p className="text-xs text-slate-400">Instant system shortcuts & quick operational actions.</p>
          </div>
        </div>
        <div className="hidden lg:flex items-center gap-2 text-[11px] font-medium text-slate-400 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100">
          <span>Keyboard Navigation Enabled</span>
          <kbd className="px-1.5 py-0.5 text-[9px] font-mono font-bold bg-white rounded border border-slate-200 text-slate-600">Ctrl + Key</kbd>
        </div>
      </div>

      {/* Horizontal Actions Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
        {groups.flatMap((g) => g.actions).map((action, idx) => {
          const Icon = action.icon
          return (
            <button
              key={idx}
              onClick={action.onClick}
              className={`p-3.5 rounded-xl border text-left flex flex-col justify-between min-h-[84px] transition-all duration-200 group hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:scale-[0.98] ${action.color}`}
            >
              <div className="flex items-center justify-between w-full">
                <Icon className="w-5 h-5 transition-transform duration-200 group-hover:scale-110" />
                <kbd className="px-1.5 py-0.5 text-[9px] font-mono font-bold bg-white/90 rounded border border-slate-200/80 text-slate-500 shadow-xs">
                  {action.shortcut}
                </kbd>
              </div>
              <span className="text-xs font-extrabold tracking-tight text-slate-800 group-hover:text-slate-900 mt-2 block truncate">
                {action.label}
              </span>
            </button>
          )
        })}
      </div>
    </Card>
  )
}
