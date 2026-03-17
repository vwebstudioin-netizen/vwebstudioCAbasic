'use client';

import { useState, useEffect } from 'react';
import { Service } from '@/types';
import { getServices, addService, updateService, deleteService } from '@/lib/firestore';
import { FiPlus, FiEdit2, FiTrash2, FiEye, FiEyeOff, FiX } from 'react-icons/fi';
import { toast } from 'sonner';

const CATEGORIES = ['Tax', 'GST', 'Audit', 'Registration', 'Advisory'];
const ICONS = ['Calculator', 'TrendingUp', 'FileText', 'ClipboardCheck', 'Building', 'Shield', 'Rocket', 'Briefcase'];

const EMPTY: Omit<Service, 'id'> = {
  name: '',
  description: '',
  icon: 'FileText',
  category: 'Tax',
  isAvailable: true,
  sortOrder: 0,
};

export default function AdminServices() {
  const [services, setServices] = useState<Service[]>([]);
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState<Service | null>(null);
  const [form, setForm] = useState<Omit<Service, 'id'>>(EMPTY);

  const load = () => getServices().then(setServices);
  useEffect(() => { load(); }, []);

  const openNew = () => { setEditing(null); setForm(EMPTY); setModal(true); };
  const openEdit = (s: Service) => {
    setEditing(s);
    setForm({ name: s.name, description: s.description, icon: s.icon, category: s.category, isAvailable: s.isAvailable, sortOrder: s.sortOrder });
    setModal(true);
  };

  const handleSave = async () => {
    if (!form.name.trim()) return toast.error('Name is required');
    try {
      if (editing?.id) {
        await updateService(editing.id, form);
        toast.success('Service updated');
      } else {
        await addService(form);
        toast.success('Service added');
      }
      setModal(false);
      load();
    } catch { toast.error('Failed to save'); }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this service?')) return;
    await deleteService(id);
    toast.success('Service deleted');
    load();
  };

  const toggleVisibility = async (s: Service) => {
    if (!s.id) return;
    await updateService(s.id, { isAvailable: !s.isAvailable });
    toast.success(s.isAvailable ? 'Service hidden' : 'Service visible');
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-heading text-2xl text-primary">Services</h1>
          <p className="text-gray-500 text-sm mt-1">{services.length} services</p>
        </div>
        <button onClick={openNew} className="btn-accent !py-2.5 !px-4 !text-sm">
          <FiPlus className="w-4 h-4" /> Add Service
        </button>
      </div>

      <div className="grid gap-4">
        {services.map((s) => (
          <div key={s.id} className="admin-card flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold ${s.isAvailable ? 'bg-accent-light text-accent-dark' : 'bg-gray-100 text-gray-400'}`}>
                {s.icon.charAt(0)}
              </div>
              <div>
                <h3 className="font-semibold text-primary text-sm">{s.name}</h3>
                <div className="flex items-center gap-2 mt-1">
                  <span className="badge-blue">{s.category}</span>
                  <span className="text-gray-400 text-xs">Order: {s.sortOrder}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => toggleVisibility(s)} className="p-2 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600">
                {s.isAvailable ? <FiEye className="w-4 h-4" /> : <FiEyeOff className="w-4 h-4" />}
              </button>
              <button onClick={() => openEdit(s)} className="p-2 rounded-lg hover:bg-blue-50 text-blue-500">
                <FiEdit2 className="w-4 h-4" />
              </button>
              <button onClick={() => s.id && handleDelete(s.id)} className="p-2 rounded-lg hover:bg-red-50 text-red-500">
                <FiTrash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
        {services.length === 0 && (
          <div className="admin-card text-center py-12 text-gray-400">
            No services yet. Add your first service or seed default data.
          </div>
        )}
      </div>

      {/* Modal */}
      {modal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="font-heading text-lg text-primary">
                {editing ? 'Edit Service' : 'Add Service'}
              </h2>
              <button onClick={() => setModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <FiX className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="label-text">Service Name</label>
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" placeholder="Income Tax Return Filing" />
              </div>
              <div>
                <label className="label-text">Description</label>
                <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input-field" rows={3} placeholder="Brief description of the service..." />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label-text">Category</label>
                  <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as any })} className="input-field">
                    {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="label-text">Icon</label>
                  <select value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} className="input-field">
                    {ICONS.map((ic) => <option key={ic} value={ic}>{ic}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label-text">Sort Order</label>
                  <input type="number" value={form.sortOrder} onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })} className="input-field" />
                </div>
                <div className="flex items-end">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={form.isAvailable} onChange={(e) => setForm({ ...form, isAvailable: e.target.checked })} className="w-4 h-4 text-accent rounded" />
                    <span className="text-sm text-gray-700">Available / Visible</span>
                  </label>
                </div>
              </div>
            </div>
            <div className="p-6 border-t flex justify-end gap-3">
              <button onClick={() => setModal(false)} className="btn-ghost">Cancel</button>
              <button onClick={handleSave} className="btn-accent !py-2.5 !px-6">Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
