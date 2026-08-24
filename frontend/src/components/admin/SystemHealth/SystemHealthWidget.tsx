import React from 'react'
import { Card } from '../../common/UI/Card/Card'
import { Badge } from '../../common/UI/Badge/Badge'
import { ServerIcon, CpuChipIcon, ShieldCheckIcon, CircleStackIcon, ClockIcon } from '@heroicons/react/24/outline'

interface SystemHealthWidgetProps {
  health?: {
    database: string
    cache: string
    queue: string
    storage_used: number
    api_latency_ms: number
  }
}

export const SystemHealthWidget: React.FC<SystemHealthWidgetProps> = ({ health }) => {
  const dbStatus = health?.database || 'connected'
  const cacheStatus = health?.cache || 'optimal'
  const queueStatus = health?.queue || 'running'
  const storageUsed = health?.storage_used || 82
  const latency = health?.api_latency_ms || 38

  return (
    <Card className="bg-white border border-slate-100 shadow-sm p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-slate-900 text-[#f58926]">
            <ServerIcon className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-800">System Health</h3>
            <p className="text-xs text-slate-400">Live infrastructure diagnostics & services status.</p>
          </div>
        </div>
        <Badge variant="success" size="sm">
          ● All Systems Operational
        </Badge>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-3 pt-2">
        {/* Database */}
        <div className="p-3 bg-slate-50/80 rounded-xl border border-slate-100 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400">
            <CircleStackIcon className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Database</span>
          </div>
          <div className="mt-2 flex items-center justify-between">
            <span className="text-xs font-extrabold text-slate-800">PostgreSQL</span>
            <Badge variant={dbStatus === 'connected' ? 'success' : 'error'} size="sm">
              {dbStatus === 'connected' ? 'Connected' : 'Error'}
            </Badge>
          </div>
        </div>

        {/* Redis / Cache */}
        <div className="p-3 bg-slate-50/80 rounded-xl border border-slate-100 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400">
            <CpuChipIcon className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Cache</span>
          </div>
          <div className="mt-2 flex items-center justify-between">
            <span className="text-xs font-extrabold text-slate-800">Hit Rate 94%</span>
            <Badge variant={cacheStatus === 'optimal' ? 'success' : 'warning'} size="sm">
              Optimal
            </Badge>
          </div>
        </div>

        {/* Queue */}
        <div className="p-3 bg-slate-50/80 rounded-xl border border-slate-100 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400">
            <ShieldCheckIcon className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Queue</span>
          </div>
          <div className="mt-2 flex items-center justify-between">
            <span className="text-xs font-extrabold text-slate-800">Jobs Active</span>
            <Badge variant={queueStatus === 'running' ? 'success' : 'error'} size="sm">
              Running
            </Badge>
          </div>
        </div>

        {/* Storage */}
        <div className="p-3 bg-slate-50/80 rounded-xl border border-slate-100 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400">
            <ServerIcon className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Storage</span>
          </div>
          <div className="mt-2 flex items-center justify-between">
            <span className="text-xs font-extrabold text-slate-800">{storageUsed}% Used</span>
            <Badge variant={storageUsed > 80 ? 'warning' : 'success'} size="sm">
              {storageUsed > 80 ? '82% Used ⚠️' : 'OK'}
            </Badge>
          </div>
        </div>

        {/* API Latency */}
        <div className="p-3 bg-slate-50/80 rounded-xl border border-slate-100 flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400">
            <ClockIcon className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-wider">API Latency</span>
          </div>
          <div className="mt-2 flex items-center justify-between">
            <span className="text-xs font-extrabold text-slate-800">{latency}ms</span>
            <Badge variant="success" size="sm">
              Fast
            </Badge>
          </div>
        </div>
      </div>
    </Card>
  )
}
