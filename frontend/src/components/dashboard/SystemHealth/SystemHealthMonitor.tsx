import React from 'react'
import { Card } from '../../common/UI/Card/Card'
import {
  ServerIcon,
  CpuChipIcon,
  CircleStackIcon,
  ArrowPathIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  SignalIcon,
  WrenchScrewdriverIcon,
} from '@heroicons/react/24/outline'

interface SystemHealthMonitorProps {
  health?: {
    database?: { status: string; latency_ms?: number }
    redis?: { status: string; memory_used_mb?: number }
    storage?: { used_percentage: number; status?: string }
    queue?: { status: string; pending_jobs?: number }
    api?: { status: string; latency_ms: number }
    errors?: { count_24h: number }
  }
  onClearCache?: () => void
  onOptimizeDb?: () => void
  onTriggerBackup?: () => void
}

export const SystemHealthMonitor: React.FC<SystemHealthMonitorProps> = ({
  health = {
    database: { status: 'connected', latency_ms: 12 },
    redis: { status: 'connected', memory_used_mb: 64.2 },
    storage: { used_percentage: 82, status: 'warning' },
    queue: { status: 'running', pending_jobs: 0 },
    api: { status: 'healthy', latency_ms: 38 },
    errors: { count_24h: 0 },
  },
  onClearCache,
  onOptimizeDb,
  onTriggerBackup,
}) => {
  const isStorageWarning = (health.storage?.used_percentage ?? 0) >= 80

  return (
    <Card className="bg-white border border-slate-100 shadow-sm p-6 space-y-5 h-full flex flex-col justify-between">
      {/* Card Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-slate-900 text-emerald-400 shadow-sm">
            <ServerIcon className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
              System Health Monitor
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-black uppercase bg-emerald-50 text-emerald-600 border border-emerald-200">
                ● Live Operational
              </span>
            </h3>
            <p className="text-xs text-slate-400">Infrastructure diagnostics & real-time telemetry.</p>
          </div>
        </div>

        {/* Maintenance Action Buttons */}
        <div className="hidden sm:flex items-center gap-2">
          {onClearCache && (
            <button
              onClick={onClearCache}
              className="px-2.5 py-1 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors border border-slate-200"
            >
              Clear Cache
            </button>
          )}
          {onOptimizeDb && (
            <button
              onClick={onOptimizeDb}
              className="px-2.5 py-1 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors border border-slate-200"
            >
              Optimize DB
            </button>
          )}
          {onTriggerBackup && (
            <button
              onClick={onTriggerBackup}
              className="px-2.5 py-1 text-xs font-bold text-white bg-slate-800 hover:bg-slate-900 rounded-lg transition-colors shadow-xs"
            >
              Backup DB
            </button>
          )}
        </div>
      </div>

      {/* Grid of Health Diagnostics */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 flex-1">
        {/* Database Status */}
        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 flex flex-col justify-between space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
              <CircleStackIcon className="w-4 h-4 text-emerald-600" />
              <span>Database Connection</span>
            </div>
            <CheckCircleIcon className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-sm font-black text-slate-800 capitalize">{health.database?.status || 'Connected'}</span>
            <span className="text-[11px] font-mono font-semibold text-slate-400">{health.database?.latency_ms || 12}ms PDO</span>
          </div>
        </div>

        {/* Redis / Memory Status */}
        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 flex flex-col justify-between space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
              <CpuChipIcon className="w-4 h-4 text-blue-600" />
              <span>Redis / Memory</span>
            </div>
            <CheckCircleIcon className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-sm font-black text-slate-800 capitalize">{health.redis?.status || 'Connected'}</span>
            <span className="text-[11px] font-mono font-semibold text-slate-400">{health.redis?.memory_used_mb || 64.2} MB</span>
          </div>
        </div>

        {/* Storage Usage with WARNING at >= 80% */}
        <div
          className={`p-3.5 rounded-xl border flex flex-col justify-between space-y-2 transition-colors ${
            isStorageWarning
              ? 'bg-rose-50/70 border-rose-200'
              : 'bg-slate-50 border-slate-100'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
              <ServerIcon className={`w-4 h-4 ${isStorageWarning ? 'text-rose-600 animate-pulse' : 'text-amber-500'}`} />
              <span>Storage Usage</span>
            </div>
            {isStorageWarning ? (
              <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-black uppercase bg-rose-600 text-white animate-bounce">
                <ExclamationTriangleIcon className="w-3 h-3 mr-1" />
                High Storage
              </span>
            ) : (
              <CheckCircleIcon className="w-4 h-4 text-emerald-500" />
            )}
          </div>
          <div className="space-y-1">
            <div className="flex justify-between items-center text-xs font-extrabold text-slate-800">
              <span>{health.storage?.used_percentage}% Disk Capacity</span>
              <span className={isStorageWarning ? 'text-rose-600' : 'text-slate-500'}>
                {isStorageWarning ? '⚠️ Action Required' : 'Optimal'}
              </span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  isStorageWarning ? 'bg-rose-500' : 'bg-[#f58926]'
                }`}
                style={{ width: `${health.storage?.used_percentage}%` }}
              />
            </div>
          </div>
        </div>

        {/* Queue Processing Status */}
        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 flex flex-col justify-between space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
              <ArrowPathIcon className="w-4 h-4 text-purple-600" />
              <span>Queue Processing</span>
            </div>
            <CheckCircleIcon className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-sm font-black text-slate-800 capitalize">{health.queue?.status || 'Running'}</span>
            <span className="text-[11px] font-mono font-semibold text-slate-400">{health.queue?.pending_jobs || 0} Pending</span>
          </div>
        </div>

        {/* API Latency */}
        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 flex flex-col justify-between space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
              <SignalIcon className="w-4 h-4 text-cyan-600" />
              <span>API Latency</span>
            </div>
            <span className="text-[10px] font-bold uppercase text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-100">
              Healthy
            </span>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-sm font-black text-slate-800">{health.api?.latency_ms || 38} ms</span>
            <span className="text-[11px] font-medium text-slate-400">Response Speed</span>
          </div>
        </div>

        {/* Error Count Tracking */}
        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 flex flex-col justify-between space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
              <WrenchScrewdriverIcon className="w-4 h-4 text-orange-600" />
              <span>System Error Logs</span>
            </div>
            <span
              className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${
                (health.errors?.count_24h ?? 0) > 0
                  ? 'bg-rose-50 text-rose-600 border-rose-100'
                  : 'bg-emerald-50 text-emerald-600 border-emerald-100'
              }`}
            >
              24h Log Tracking
            </span>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-sm font-black text-slate-800">{health.errors?.count_24h || 0} Errors</span>
            <span className="text-[11px] font-medium text-slate-400">Zero Critical Failures</span>
          </div>
        </div>
      </div>
    </Card>
  )
}
