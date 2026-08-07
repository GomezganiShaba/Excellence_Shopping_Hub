import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../hooks/useAuth';
import { Card } from '../../common/UI/Card/Card';
import { Button } from '../../common/UI/Button/Button';
import {
  PlusIcon,
  UserPlusIcon,
  DocumentChartBarIcon,
  CogIcon,
} from '@heroicons/react/24/outline';

export const QuickActions: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const canReport = ['admin', 'manager'].includes(user?.role || '');
  const canConfigure = user?.role === 'admin';

  return (
    <Card className="bg-white border border-slate-100 shadow-sm">
      <div className="flex flex-col space-y-4">
        <div>
          <h3 className="text-base font-bold text-slate-800">Quick Actions</h3>
          <p className="text-xs text-slate-400">Launch standard operational workflows immediately.</p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-1 xl:grid-cols-1">
          {canReport && <Button
            variant="brand"
            size="sm"
            icon={<PlusIcon className="w-4 h-4" />}
            onClick={() => navigate('/orders/new')}
            className="w-full text-xs font-bold"
          >
            Create Order
          </Button>}
          {canConfigure && <Button
            variant="outline"
            size="sm"
            icon={<UserPlusIcon className="w-4 h-4 text-excellence-gold" />}
            onClick={() => navigate('/clients')}
            className="w-full text-xs hover:border-excellence-gold hover:bg-amber-50/20"
          >
            Add Client
          </Button>}
          <Button
            variant="outline"
            size="sm"
            icon={<DocumentChartBarIcon className="w-4 h-4 text-slate-500" />}
            onClick={() => navigate('/reports')}
            className="w-full text-xs"
          >
            View Reports
          </Button>
          <Button
            variant="ghost"
            size="sm"
            icon={<CogIcon className="w-4 h-4 text-slate-500" />}
            onClick={() => navigate('/settings')}
            className="w-full text-xs text-left"
          >
            Settings
          </Button>
        </div>
      </div>
    </Card>
  );
};
