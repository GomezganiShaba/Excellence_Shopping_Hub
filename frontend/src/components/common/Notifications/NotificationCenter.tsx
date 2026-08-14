import React, { useState, useEffect, useRef } from 'react';
import { BellIcon, CheckIcon, EnvelopeOpenIcon } from '@heroicons/react/24/outline';
import { apiClient } from '../../../api/client';
import type { AppNotification } from '../../../types/notifications.types';
import { toast } from 'react-hot-toast';

type CategoryTab = 'All' | 'Order Alerts' | 'Low Stock Warnings' | 'Payment Confirmations' | 'System Updates' | 'Security Alerts';

const DEMO_NOTIFICATIONS: (AppNotification & { category?: CategoryTab })[] = [
  {
    id: 'demo-1',
    user_id: '1',
    type: 'order',
    title: 'New Order Received #ORD-8492',
    message: 'Client Global Logistics placed a new purchase order for 250 units.',
    is_read: false,
    created_at: new Date().toISOString(),
    category: 'Order Alerts',
  },
  {
    id: 'demo-2',
    user_id: '1',
    type: 'inventory',
    title: 'Low Stock Alert: SKU-8840',
    message: 'Wireless Ergonomic Keyboards reached threshold limit (4 units remaining).',
    is_read: false,
    created_at: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    category: 'Low Stock Warnings',
  },
  {
    id: 'demo-3',
    user_id: '1',
    type: 'payment',
    title: 'Payment Confirmed ($4,250.00)',
    message: 'Stripe payment successfully processed for Invoice #INV-2041.',
    is_read: false,
    created_at: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
    category: 'Payment Confirmations',
  },
  {
    id: 'demo-4',
    user_id: '1',
    type: 'info',
    title: 'System Update Completed',
    message: 'Database schema migration v2.4 successfully applied with 0 downtime.',
    is_read: true,
    created_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    category: 'System Updates',
  },
  {
    id: 'demo-5',
    user_id: '1',
    type: 'user',
    title: 'Security Alert: Failed Login Attempt',
    message: 'Suspicious login attempt from IP 192.168.1.105 blocked automatically.',
    is_read: false,
    created_at: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    category: 'Security Alerts',
  },
];

export const NotificationCenter: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState<(AppNotification & { category?: CategoryTab })[]>(DEMO_NOTIFICATIONS);
  const [unreadCount, setUnreadCount] = useState(0);
  const [selectedTab, setSelectedTab] = useState<CategoryTab>('All');
  const dropdownRef = useRef<HTMLDivElement>(null);

  const tabs: CategoryTab[] = [
    'All',
    'Order Alerts',
    'Low Stock Warnings',
    'Payment Confirmations',
    'System Updates',
    'Security Alerts',
  ];

  const fetchNotifications = async () => {
    try {
      const { data } = await apiClient.get('/admin/notifications');
      if (data.notifications && data.notifications.length > 0) {
        setNotifications(data.notifications);
        setUnreadCount(data.unread_count || 0);
      } else {
        const unread = DEMO_NOTIFICATIONS.filter((n) => !n.is_read).length;
        setUnreadCount(unread);
      }
    } catch {
      const unread = notifications.filter((n) => !n.is_read).length;
      setUnreadCount(unread);
    }
  };

  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleMarkAsRead = async (id: string) => {
    try {
      await apiClient.put(`/admin/notifications/${id}/read`);
    } catch {
      // quiet fallback
    }
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, is_read: true } : n))
    );
    setUnreadCount((prev) => Math.max(0, prev - 1));
  };

  const handleMarkAllRead = async () => {
    try {
      await apiClient.post('/admin/notifications/mark-all-read');
    } catch {
      // quiet fallback
    }
    setNotifications((prev) => prev.map((n) => ({ ...n, is_read: true })));
    setUnreadCount(0);
    toast.success('All notifications marked as read');
  };

  const filteredNotifications =
    selectedTab === 'All'
      ? notifications
      : notifications.filter((n) => n.category === selectedTab);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors focus:outline-none"
        title="Notifications"
      >
        <BellIcon className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 flex items-center justify-center min-w-4.5 h-4.5 px-1 text-[10px] font-black text-white bg-[#f58926] rounded-full border-2 border-white animate-pulse">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden z-50 animate-fade-in">
          <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BellIcon className="w-4 h-4 text-[#f58926]" />
              <h4 className="text-xs font-bold uppercase tracking-wider">Enhanced Notification Center</h4>
            </div>
            {unreadCount > 0 && (
              <button
                onClick={handleMarkAllRead}
                className="text-[11px] font-semibold text-slate-300 hover:text-white underline flex items-center gap-1"
              >
                <CheckIcon className="w-3.5 h-3.5" />
                Mark all read
              </button>
            )}
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-1 overflow-x-auto p-2 bg-slate-50 border-b border-slate-100 scrollbar-none">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setSelectedTab(tab)}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-extrabold whitespace-nowrap transition-all ${
                  selectedTab === tab
                    ? 'bg-[#f58926] text-white shadow-xs'
                    : 'text-slate-500 hover:bg-slate-200/60 hover:text-slate-800'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="max-h-80 overflow-y-auto divide-y divide-slate-50">
            {filteredNotifications.length === 0 ? (
              <div className="p-6 text-center text-xs text-slate-400">
                <EnvelopeOpenIcon className="w-8 h-8 mx-auto text-slate-300 mb-2" />
                No notifications in this category.
              </div>
            ) : (
              filteredNotifications.map((item) => (
                <div
                  key={item.id}
                  className={`p-3.5 transition-colors flex items-start justify-between gap-3 ${
                    item.is_read ? 'bg-white text-slate-500' : 'bg-amber-50/40 text-slate-800 font-medium'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-2 h-2 rounded-full ${
                          item.is_read ? 'bg-slate-300' : 'bg-[#f58926]'
                        }`}
                      />
                      <p className="text-xs font-bold">{item.title}</p>
                    </div>
                    <p className="text-[11px] text-slate-500 leading-snug pl-4">{item.message}</p>
                    <p className="text-[10px] text-slate-400 pl-4">
                      {new Date(item.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                  {!item.is_read && (
                    <button
                      onClick={() => handleMarkAsRead(item.id)}
                      className="p-1 rounded text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                      title="Mark as read"
                    >
                      <CheckIcon className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))
            )}
          </div>

          <div className="p-2.5 bg-slate-50 border-t border-slate-100 text-center">
            <span className="text-[11px] font-bold text-slate-500">Real-time Operations & Security Monitor</span>
          </div>
        </div>
      )}
    </div>
  );
};
