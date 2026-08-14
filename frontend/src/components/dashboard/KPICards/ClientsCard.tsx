import React from 'react'
import { Card } from '../../common/UI/Card/Card'
import { UserGroupIcon, UserPlusIcon } from '@heroicons/react/24/outline'
import { Sparkline } from '../../common/UI/Sparkline'

interface ClientsCardProps {
  total: number
  newClients?: number
  sparklineData?: number[]
}

export const ClientsCard: React.FC<ClientsCardProps> = ({
  total,
  newClients = 8,
  sparklineData = [45, 48, 52, 55, 60, 64, 70, 75, 78, 80, 82],
}) => {
  return (
    <Card className="bg-white border border-slate-100 shadow-sm p-6 space-y-3 relative overflow-hidden group hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2.5 rounded-xl bg-purple-50 text-purple-600 border border-purple-100">
            <UserGroupIcon className="w-5 h-5" />
          </div>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Active Clients</span>
        </div>
        <span className="inline-flex items-center text-xs font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded-full border border-purple-100">
          <UserPlusIcon className="w-3 h-3 mr-1" />+{newClients} added
        </span>
      </div>

      <div className="flex items-end justify-between pt-1">
        <div>
          <div className="text-2xl font-extrabold text-slate-900 tracking-tight">{total}</div>
          <div className="text-[11px] text-slate-400 font-medium mt-1">Verified Client Accounts</div>
        </div>

        {/* Sparkline Mini Chart */}
        <div className="hidden sm:block">
          <Sparkline data={sparklineData} color="#8B5CF6" width={100} height={32} />
        </div>
      </div>
    </Card>
  )
}
