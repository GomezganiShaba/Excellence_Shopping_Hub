import React from 'react';
import { Card } from '../../common/UI/Card/Card';
import { UsersIcon } from '@heroicons/react/24/outline';

interface ClientsCardProps {
  total: number;
  newClients: number;
}

export const ClientsCard: React.FC<ClientsCardProps> = ({ total, newClients }) => {
  return (
    <Card hoverable className="hover-glow bg-white border border-slate-100 shadow-sm">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Active Clients</p>
          <p className="text-3xl font-extrabold mt-1 text-slate-800">
            {total}
          </p>
          <div className="flex items-center gap-1.5 mt-2.5">
            <span className="inline-flex items-center text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-100/50">
              +{newClients}
            </span>
            <span className="text-xs text-slate-400 font-medium">added this month</span>
          </div>
        </div>
        <div className="p-3 bg-amber-50 rounded-2xl border border-amber-100/30">
          <UsersIcon className="w-6 h-6 text-excellence-gold" />
        </div>
      </div>
    </Card>
  );
};
