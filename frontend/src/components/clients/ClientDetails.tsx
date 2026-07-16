import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { clientApi } from '../../api/clients/clientApi';
import { DashboardLayout } from '../common/Layout/DashboardLayout';
import { Loading } from '../common/UI/Loading/Loading';
import { Card } from '../common/UI/Card/Card';
import { Badge } from '../common/UI/Badge/Badge';
import { Button } from '../common/UI/Button/Button';
import { Table, Thead, Tbody, Tr, Th, Td } from '../common/UI/Table/Table';
import { formatCurrency } from '../../utils/formatters/currencyFormatter';
import {
  ArrowLeftIcon,
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon,
  BuildingOfficeIcon,
  BriefcaseIcon,
  DocumentTextIcon,
  CalendarIcon,
  CurrencyDollarIcon,
  ShoppingBagIcon,
} from '@heroicons/react/24/outline';
import { toast } from 'react-hot-toast';

interface Order {
  id: string;
  order_number: string;
  total_amount: number;
  status: string;
  order_date: string;
}

interface ClientDetail {
  id: string;
  client_code: string;
  company_name?: string;
  contact_person: string;
  email: string;
  phone?: string;
  alternate_phone?: string;
  client_type: string;
  status: string;
  billing_address?: string;
  shipping_address?: string;
  total_spent: string | number;
  total_orders: number;
  last_order_date?: string;
  notes?: string;
  orders?: Order[];
}

export function ClientDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [client, setClient] = useState<ClientDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'notes'>('overview');

  useEffect(() => {
    async function loadClientDetails() {
      if (!id) return;
      try {
        const response = await clientApi.get(id);
        setClient(response.data.data || response.data);
      } catch (error) {
        toast.error('Failed to load client details');
      } finally {
        setLoading(false);
      }
    }
    loadClientDetails();
  }, [id]);

  if (loading) {
    return (
      <DashboardLayout title="Client Profile">
        <div className="py-20">
          <Loading size="lg" text="Fetching client profile..." />
        </div>
      </DashboardLayout>
    );
  }

  if (!client) {
    return (
      <DashboardLayout title="Client Profile">
        <div className="text-center py-16 max-w-md mx-auto">
          <div className="w-12 h-12 rounded-full bg-red-50 text-red-600 flex items-center justify-center mx-auto mb-4 border border-red-100">
            ⚠️
          </div>
          <h3 className="text-base font-bold text-slate-800">Client Profile Not Found</h3>
          <p className="text-xs text-slate-400 mt-1">The requested client record may have been deleted or archived.</p>
          <Button variant="outline" size="sm" onClick={() => navigate('/clients')} className="mt-4">
            Back to Registry
          </Button>
        </div>
      </DashboardLayout>
    );
  }

  const clientOrders = client.orders || [];

  return (
    <DashboardLayout title="Client Profile">
      <div className="space-y-6 animate-fade-in">
        {/* Back and Action buttons */}
        <div className="flex items-center justify-between">
          <Button
            variant="ghost"
            size="sm"
            icon={<ArrowLeftIcon className="w-4 h-4" />}
            onClick={() => navigate('/clients')}
          >
            Back to Registry
          </Button>
        </div>

        {/* Profile Summary Header */}
        <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-md shadow-slate-900/10">
          <div className="flex items-center space-x-4">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-tr from-excellence-gold to-amber-500 flex items-center justify-center text-2xl font-black shadow-lg">
              {client.company_name?.charAt(0) || client.contact_person.charAt(0)}
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                  {client.company_name || client.contact_person}
                </h1>
                <Badge variant={client.status === 'active' ? 'success' : 'error'} size="sm">
                  {client.status}
                </Badge>
              </div>
              <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider font-mono">
                Code: {client.client_code} · {client.client_type} client
              </p>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 gap-4 border-t border-slate-800/80 pt-4 md:border-t-0 md:pt-0">
            <div className="px-4 py-2 bg-slate-800/40 rounded-xl border border-slate-800/50">
              <p className="text-[10px] uppercase font-bold tracking-wider text-slate-500 flex items-center gap-1.5">
                <CurrencyDollarIcon className="w-3.5 h-3.5 text-excellence-gold" />
                Total Spend
              </p>
              <p className="text-lg font-extrabold text-white mt-0.5">
                {formatCurrency(Number(client.total_spent || 0))}
              </p>
            </div>
            <div className="px-4 py-2 bg-slate-800/40 rounded-xl border border-slate-800/50">
              <p className="text-[10px] uppercase font-bold tracking-wider text-slate-500 flex items-center gap-1.5">
                <ShoppingBagIcon className="w-3.5 h-3.5 text-blue-400" />
                Total Orders
              </p>
              <p className="text-lg font-extrabold text-white mt-0.5">{client.total_orders || 0}</p>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-100 bg-white p-1.5 rounded-xl shadow-sm">
          <button
            onClick={() => setActiveTab('overview')}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded-lg transition-all ${
              activeTab === 'overview'
                ? 'bg-excellence-gold text-white shadow-md shadow-excellence-gold/15'
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
            }`}
          >
            <BuildingOfficeIcon className="w-4 h-4" />
            Company Profile
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded-lg transition-all ${
              activeTab === 'orders'
                ? 'bg-excellence-gold text-white shadow-md shadow-excellence-gold/15'
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
            }`}
          >
            <ShoppingBagIcon className="w-4 h-4" />
            Order History ({clientOrders.length})
          </button>
          <button
            onClick={() => setActiveTab('notes')}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded-lg transition-all ${
              activeTab === 'notes'
                ? 'bg-excellence-gold text-white shadow-md shadow-excellence-gold/15'
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
            }`}
          >
            <DocumentTextIcon className="w-4 h-4" />
            Internal Notes
          </button>
        </div>

        {/* Tab Contents */}
        <div className="grid grid-cols-1 gap-6">
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Contact Info Card */}
              <Card className="bg-white border border-slate-100 shadow-sm md:col-span-1 p-6 space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-wide text-slate-800 border-b border-slate-50 pb-2">
                  Contact Details
                </h3>
                <div className="space-y-3.5 text-slate-600">
                  <div className="flex items-start gap-3">
                    <BriefcaseIcon className="w-5 h-5 text-slate-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Representative</p>
                      <p className="text-sm font-semibold text-slate-800">{client.contact_person}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <EnvelopeIcon className="w-5 h-5 text-slate-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Email Address</p>
                      <p className="text-sm font-semibold text-slate-800 break-all">{client.email}</p>
                    </div>
                  </div>
                  {client.phone && (
                    <div className="flex items-start gap-3">
                      <PhoneIcon className="w-5 h-5 text-slate-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Primary Phone</p>
                        <p className="text-sm font-semibold font-mono text-slate-800">{client.phone}</p>
                      </div>
                    </div>
                  )}
                  {client.alternate_phone && (
                    <div className="flex items-start gap-3">
                      <PhoneIcon className="w-5 h-5 text-slate-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Alternate Phone</p>
                        <p className="text-sm font-semibold font-mono text-slate-800">{client.alternate_phone}</p>
                      </div>
                    </div>
                  )}
                  {client.last_order_date && (
                    <div className="flex items-start gap-3 border-t border-slate-50 pt-3">
                      <CalendarIcon className="w-5 h-5 text-slate-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Last Order Date</p>
                        <p className="text-xs font-semibold text-slate-700">
                          {new Date(client.last_order_date).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </Card>

              {/* Addresses Card */}
              <Card className="bg-white border border-slate-100 shadow-sm md:col-span-2 p-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-3.5">
                  <h3 className="text-sm font-bold uppercase tracking-wide text-slate-800 border-b border-slate-50 pb-2 flex items-center gap-1.5">
                    <MapPinIcon className="w-4 h-4 text-excellence-gold" />
                    Billing Address
                  </h3>
                  {client.billing_address ? (
                    <p className="text-sm text-slate-600 leading-relaxed font-medium bg-slate-50 p-4 rounded-xl border border-slate-100">
                      {client.billing_address}
                    </p>
                  ) : (
                    <p className="text-xs text-slate-400 italic">No billing address saved.</p>
                  )}
                </div>

                <div className="space-y-3.5">
                  <h3 className="text-sm font-bold uppercase tracking-wide text-slate-800 border-b border-slate-50 pb-2 flex items-center gap-1.5">
                    <MapPinIcon className="w-4 h-4 text-blue-500" />
                    Shipping Address
                  </h3>
                  {client.shipping_address ? (
                    <p className="text-sm text-slate-600 leading-relaxed font-medium bg-slate-50 p-4 rounded-xl border border-slate-100">
                      {client.shipping_address}
                    </p>
                  ) : (
                    <p className="text-xs text-slate-400 italic">No shipping address saved.</p>
                  )}
                </div>
              </Card>
            </div>
          )}

          {activeTab === 'orders' && (
            <Card className="bg-white border border-slate-100 shadow-sm p-6 space-y-4">
              <div>
                <h3 className="text-base font-bold text-slate-800">Order Logs</h3>
                <p className="text-xs text-slate-400">All historical orders dispatched to this client.</p>
              </div>

              {clientOrders.length === 0 ? (
                <p className="text-sm text-slate-400 py-6 text-center italic">No order logs found for this client.</p>
              ) : (
                <Table>
                  <Thead>
                    <Tr>
                      <Th>Order ID</Th>
                      <Th>Order Number</Th>
                      <Th>Date</Th>
                      <Th>Total Amount</Th>
                      <Th>Status</Th>
                      <Th className="text-right">Actions</Th>
                    </Tr>
                  </Thead>
                  <Tbody>
                    {clientOrders.map((order) => (
                      <Tr key={order.id}>
                        <Td className="text-xs font-mono text-slate-400">{order.id}</Td>
                        <Td className="font-bold text-slate-800 font-mono text-xs">{order.order_number}</Td>
                        <Td className="text-xs text-slate-600">
                          {new Date(order.order_date).toLocaleDateString()}
                        </Td>
                        <Td className="font-bold text-slate-800">{formatCurrency(order.total_amount)}</Td>
                        <Td>
                          <Badge
                            variant={
                              order.status === 'completed'
                                ? 'success'
                                : order.status === 'processing'
                                ? 'info'
                                : order.status === 'pending'
                                ? 'warning'
                                : 'error'
                            }
                            size="sm"
                          >
                            {order.status}
                          </Badge>
                        </Td>
                        <Td className="text-right">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => navigate(`/orders/${order.id}`)}
                          >
                            View Order
                          </Button>
                        </Td>
                      </Tr>
                    ))}
                  </Tbody>
                </Table>
              )}
            </Card>
          )}

          {activeTab === 'notes' && (
            <Card className="bg-white border border-slate-100 shadow-sm p-6 space-y-4">
              <div>
                <h3 className="text-base font-bold text-slate-800">Internal Remarks & Notes</h3>
                <p className="text-xs text-slate-400">Administrative annotations and historical transaction remarks.</p>
              </div>
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 text-sm text-slate-700 leading-relaxed min-h-32">
                {client.notes ? (
                  <p className="whitespace-pre-line font-medium">{client.notes}</p>
                ) : (
                  <p className="text-slate-400 italic">No notes, comments, or special remarks have been saved for this client.</p>
                )}
              </div>
            </Card>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
