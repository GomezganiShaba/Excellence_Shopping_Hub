import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useClients } from '../../hooks/useClients';
import { clientApi } from '../../api/clients/clientApi';
import { useAuth } from '../../hooks/useAuth';
import { Table, Thead, Tbody, Tr, Th, Td } from '../common/UI/Table/Table';
import { Badge } from '../common/UI/Badge/Badge';
import { Button } from '../common/UI/Button/Button';
import { Input } from '../common/UI/Input/Input';
import { Select } from '../common/UI/Input/Select';
import { Modal } from '../common/UI/Modal/Modal';
import { DashboardLayout } from '../common/Layout/DashboardLayout';
import { Loading } from '../common/UI/Loading/Loading';
import { toast } from 'react-hot-toast';
import { MagnifyingGlassIcon, PlusIcon, PencilIcon, TrashIcon, EyeIcon } from '@heroicons/react/24/outline';
import { useQueryClient } from '@tanstack/react-query';

interface Client {
  id: string;
  client_code: string;
  company_name?: string;
  contact_person: string;
  email: string;
  phone?: string;
  client_type: string;
  status: string;
  billing_address?: string;
  shipping_address?: string;
  notes?: string;
}

export function ClientList() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const role = user?.role || 'staff';
  const canCreate = ['admin', 'manager', 'sales'].includes(role);
  const canEdit = ['admin', 'manager', 'sales'].includes(role);
  const canDelete = ['admin', 'manager'].includes(role);
  const isReadOnly = role === 'staff';

  // Filter states
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [clientType, setClientType] = useState('');

  // Fetch list with filters
  const { data, isLoading, isError, refetch } = useClients({
    search,
    status,
    client_type: clientType,
  });

  // Modal control states
  const [modalOpen, setModalOpen] = useState(false);
  const [editingClient, setEditingClient] = useState<Client | null>(null);

  // Form states
  const [code, setCode] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [type, setType] = useState('corporate');
  const [clientStatus, setClientStatus] = useState('active');
  const [billingAddress, setBillingAddress] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [notes, setNotes] = useState('');

  const [saving, setSaving] = useState(false);

  const resetForm = () => {
    setEditingClient(null);
    setCode('');
    setCompanyName('');
    setContactPerson('');
    setEmail('');
    setPhone('');
    setType('corporate');
    setClientStatus('active');
    setBillingAddress('');
    setShippingAddress('');
    setNotes('');
  };

  const handleOpenAddModal = () => {
    resetForm();
    setCode('CLI-' + Math.floor(100 + Math.random() * 900));
    setModalOpen(true);
  };

  const handleOpenEditModal = (client: Client) => {
    setEditingClient(client);
    setCode(client.client_code);
    setCompanyName(client.company_name || '');
    setContactPerson(client.contact_person);
    setEmail(client.email);
    setPhone(client.phone || '');
    setType(client.client_type || 'corporate');
    setClientStatus(client.status || 'active');
    setBillingAddress(client.billing_address || '');
    setShippingAddress(client.shipping_address || '');
    setNotes(client.notes || '');
    setModalOpen(true);
  };

  const handleSaveClient = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const payload = {
      client_code: code,
      company_name: companyName,
      contact_person: contactPerson,
      email,
      phone,
      client_type: type,
      status: clientStatus,
      billing_address: billingAddress,
      shipping_address: shippingAddress,
      notes,
    };

    try {
      if (editingClient) {
        await clientApi.update(editingClient.id, payload);
        toast.success('Client updated successfully');
      } else {
        await clientApi.create(payload);
        toast.success('Client created successfully');
      }
      setModalOpen(false);
      resetForm();
      queryClient.invalidateQueries({ queryKey: ['clients'] });
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Error saving client');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteClient = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this client?')) return;

    try {
      await clientApi.remove(id);
      toast.success('Client deleted successfully');
      queryClient.invalidateQueries({ queryKey: ['clients'] });
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Error deleting client');
    }
  };

  const clientsList = (data?.data || []) as Client[];

  return (
    <DashboardLayout title="Client Registry">
      <div className="space-y-6 animate-fade-in">
        {/* Upper Header Control Row */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-xs text-slate-400">
              {isReadOnly ? 'Read-only client registry view for Administrative Staff.' : 'View, search, and manage all registered clients.'}
            </p>
          </div>
          {canCreate && (
            <Button
              variant="brand"
              icon={<PlusIcon className="w-5 h-5" />}
              onClick={handleOpenAddModal}
            >
              Add New Client
            </Button>
          )}
        </div>

        {/* Filter Controls Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
          <Input
            placeholder="Search code, name, email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            icon={<MagnifyingGlassIcon className="w-4 h-4 text-slate-400" />}
          />
          <Select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            options={[
              { value: '', label: 'All Statuses' },
              { value: 'active', label: 'Active Only' },
              { value: 'inactive', label: 'Inactive Only' },
            ]}
          />
          <Select
            value={clientType}
            onChange={(e) => setClientType(e.target.value)}
            options={[
              { value: '', label: 'All Client Types' },
              { value: 'corporate', label: 'Corporate' },
              { value: 'wholesale', label: 'Wholesale' },
              { value: 'retail', label: 'Retail' },
            ]}
          />
        </div>

        {/* Clients Table Container */}
        {isLoading ? (
          <div className="py-12 bg-white rounded-xl border border-slate-100">
            <Loading text="Loading client records..." />
          </div>
        ) : isError ? (
          <div className="text-center py-12 bg-white rounded-xl border border-slate-100">
            <p className="text-red-500 font-medium">Failed to retrieve client records.</p>
            <Button variant="outline" size="sm" onClick={() => refetch()} className="mt-4">
              Retry Load
            </Button>
          </div>
        ) : clientsList.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl border border-slate-100">
            <p className="text-slate-400 font-medium text-sm">No clients match your filter criteria.</p>
            <Button variant="ghost" size="sm" onClick={() => { setSearch(''); setStatus(''); setClientType(''); }} className="mt-2 text-excellence-gold font-bold">
              Reset Filters
            </Button>
          </div>
        ) : (
          <Table>
            <Thead>
              <Tr>
                <Th>Client Code</Th>
                <Th>Name / Company</Th>
                <Th>Contact Email / Phone</Th>
                <Th>Type</Th>
                <Th>Status</Th>
                <Th className="text-center">Actions</Th>
              </Tr>
            </Thead>
            <Tbody>
              {clientsList.map((client) => (
                <Tr key={client.id}>
                  <Td className="font-bold text-slate-800 font-mono text-xs">{client.client_code}</Td>
                  <Td>
                    <div className="font-bold text-slate-800">{client.company_name || client.contact_person}</div>
                    {client.company_name && (
                      <div className="text-xs text-slate-400 font-medium mt-0.5">Contact: {client.contact_person}</div>
                    )}
                  </Td>
                  <Td>
                    <div className="text-slate-700">{client.email}</div>
                    {client.phone && <div className="text-xs text-slate-400 font-mono mt-0.5">{client.phone}</div>}
                  </Td>
                  <Td className="capitalize text-slate-500 font-semibold">{client.client_type}</Td>
                  <Td>
                    <Badge variant={client.status === 'active' ? 'success' : 'error'} size="sm">
                      {client.status}
                    </Badge>
                  </Td>
                  <Td>
                    <div className="flex items-center justify-center space-x-2.5">
                      <Button
                        variant="ghost"
                        size="sm"
                        icon={<EyeIcon className="w-4 h-4 text-slate-500" />}
                        onClick={() => navigate(`/clients/${client.id}`)}
                        title="View Details"
                      >
                        View
                      </Button>
                      {canEdit && (
                        <Button
                          variant="ghost"
                          size="sm"
                          icon={<PencilIcon className="w-4 h-4 text-excellence-gold" />}
                          onClick={() => handleOpenEditModal(client)}
                          title="Edit Client"
                        >
                          Edit
                        </Button>
                      )}
                      {canDelete && (
                        <Button
                          variant="ghost"
                          size="sm"
                          icon={<TrashIcon className="w-4 h-4 text-red-600" />}
                          onClick={() => handleDeleteClient(client.id)}
                          title="Delete Client"
                        >
                          Delete
                        </Button>
                      )}
                    </div>
                  </Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        )}

        {/* Add/Edit Modal */}
        <Modal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          title={editingClient ? 'Edit Client Record' : 'Register New Client'}
          size="lg"
          footer={
            <>
              <Button variant="secondary" onClick={() => setModalOpen(false)}>
                Cancel
              </Button>
              <Button variant="brand" type="submit" form="client-form" isLoading={saving}>
                {editingClient ? 'Update Details' : 'Register Client'}
              </Button>
            </>
          }
        >
          <form id="client-form" onSubmit={handleSaveClient} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Client Code"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                required
                disabled
              />
              <Input
                label="Contact Person Name"
                placeholder="John Doe"
                value={contactPerson}
                onChange={(e) => setContactPerson(e.target.value)}
                required
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Company Name (Optional)"
                placeholder="Acme Corp"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
              />
              <Input
                label="Email Address"
                type="email"
                placeholder="john.doe@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Input
                label="Phone Number"
                placeholder="+1 555-0199"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              <Select
                label="Client Type"
                value={type}
                onChange={(e) => setType(e.target.value)}
                options={[
                  { value: 'corporate', label: 'Corporate' },
                  { value: 'wholesale', label: 'Wholesale' },
                  { value: 'retail', label: 'Retail' },
                ]}
              />
              <Select
                label="Status"
                value={clientStatus}
                onChange={(e) => setClientStatus(e.target.value)}
                options={[
                  { value: 'active', label: 'Active' },
                  { value: 'inactive', label: 'Inactive' },
                ]}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Billing Address"
                placeholder="123 Corporate Blvd, Suite 400"
                value={billingAddress}
                onChange={(e) => setBillingAddress(e.target.value)}
              />
              <Input
                label="Shipping Address"
                placeholder="Same as billing or warehouse location"
                value={shippingAddress}
                onChange={(e) => setShippingAddress(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                Internal Operational Notes
              </label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full text-sm rounded-lg border border-slate-200 bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-excellence-gold focus:border-transparent min-h-24 transition-all duration-200"
                placeholder="Enter client history, billing details, custom discount rates, etc."
              />
            </div>
          </form>
        </Modal>
      </div>
    </DashboardLayout>
  );
}
