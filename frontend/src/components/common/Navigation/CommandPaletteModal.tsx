import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  MagnifyingGlassIcon,
  ShoppingBagIcon,
  UserGroupIcon,
  ChartBarIcon,
  Cog6ToothIcon,
  UsersIcon,
  DocumentTextIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline'

interface CommandPaletteModalProps {
  isOpen: boolean
  onClose: () => void
}

export const CommandPaletteModal: React.FC<CommandPaletteModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        if (isOpen) {
          onClose()
        } else {
          // Open trigger handled by parent, but toggle works here
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const items = [
    { label: 'Dashboard Overview', icon: ChartBarIcon, link: '/', category: 'Navigation' },
    { label: 'Create New Order (Ctrl+O)', icon: ShoppingBagIcon, link: '/orders/new', category: 'Actions' },
    { label: 'Manage Active Orders', icon: ShoppingBagIcon, link: '/orders', category: 'Navigation' },
    { label: 'Add Client Profile (Ctrl+C)', icon: UserGroupIcon, link: '/clients', category: 'Actions' },
    { label: 'View Performance Reports (Ctrl+R)', icon: ChartBarIcon, link: '/reports', category: 'Navigation' },
    { label: 'System Configuration (Ctrl+S)', icon: Cog6ToothIcon, link: '/settings', category: 'Navigation' },
    { label: 'User Access Control (Ctrl+U)', icon: UsersIcon, link: '/settings', category: 'Admin' },
    { label: 'Audit Activity Logs (Ctrl+L)', icon: DocumentTextIcon, link: '/settings', category: 'Admin' },
  ]

  const filtered = items.filter(
    (item) =>
      item.label.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
  )

  const handleSelect = (link: string) => {
    navigate(link)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-slate-950/60 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden flex flex-col transform transition-all">
        {/* Search Header */}
        <div className="flex items-center px-4 py-3.5 border-b border-slate-100 bg-slate-50/50">
          <MagnifyingGlassIcon className="w-5 h-5 text-slate-400 mr-3 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search (e.g. Orders, Users, Reports)..."
            className="w-full bg-transparent border-0 text-sm font-medium text-slate-800 focus:outline-none placeholder-slate-400"
          />
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-200/50 transition-colors"
          >
            <XMarkIcon className="w-5 h-5" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-80 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-xs text-slate-400">
              No matching commands or navigation routes found.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon
              return (
                <button
                  key={idx}
                  onClick={() => handleSelect(item.link)}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl hover:bg-[#f58926]/10 text-left transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-slate-100 text-slate-600 group-hover:bg-[#f58926] group-hover:text-white transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-800 group-hover:text-[#f58926]">
                        {item.label}
                      </p>
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
                        {item.category}
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono">Jump to →</span>
                </button>
              )
            })
          )}
        </div>

        {/* Footer shortcuts helper */}
        <div className="px-4 py-2 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400 font-medium">
          <span>Navigate with ⬆⬇, Select with Enter</span>
          <span className="bg-slate-200 text-slate-600 px-1.5 py-0.5 rounded text-[10px]">ESC to close</span>
        </div>
      </div>
    </div>
  )
}
