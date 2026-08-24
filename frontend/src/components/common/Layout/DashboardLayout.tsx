import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
<<<<<<< HEAD
import { ForcePasswordChangeModal } from '../../auth/ForcePasswordChangeModal';
=======
>>>>>>> 09465e87183d1438295740e1002a2606739bd01a

interface DashboardLayoutProps {
  children: React.ReactNode;
  title?: string;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children, title }) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="flex h-screen bg-gray-50">
<<<<<<< HEAD
      <ForcePasswordChangeModal />
=======
>>>>>>> 09465e87183d1438295740e1002a2606739bd01a
      <Sidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title={title} />
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
};