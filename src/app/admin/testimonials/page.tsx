'use client';

import { useState, useEffect } from 'react';
import { Testimonial } from '@/types';
import { getTestimonials, addTestimonial, updateTestimonial, deleteTestimonial } from '@/lib/firestore';
import { FiPlus, FiEdit2, FiTrash2, FiEye, FiEyeOff, FiX, FiStar } from 'react-icons/fi';
import { toast } from 'sonner';

const EMPTY: Omit<Testimonial, 'id'> = {
  clientName: '',
  company: '',
  comment: '',
  rating: 5,
  serviceType: '',
  isVisible: true,
};

export default function AdminTestimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState<Testimonial | null>(null);
  const [form, setForm] = useState<Omit<Testimonial, 'id'>>(EMPTY);

  const load = () => getTestimonials().then(setTestimonials);
  useEffect(() => { load(); }, []);

  const openNew = () => { setEditing(null); setForm(EMPTY); setModal(true); };
  const openEdit = (t: Testimonial) => {
    setEditing(t);
    setForm({ clientName: t.clientName, company: t.company, comment: t.comment, rating: t.rating, serviceType: t.serviceType, isVisible: t.isVisible });
    setModal(true);
  };

  const handleSave = async () => {
    if (!form.clientName.trim() || !form.comment.trim()) return toast.error('Name and comment are required');
    try {
      if (editing?.id) {
        await updateTestimonial(editing.id, form);
        toast.success('Testimonial updated');
      } else {
        await addTestimonial(form);
        toast.success('Testimonial added');
      }
      setModal(false);
      load();
    } catch { toast.error('Failed to save'); }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this testimonial?')) return;
    await deleteTestimonial(id);
    toast.success('Testimonial deleted');
    load();
  };

  const toggleVisibility = async (t: Testimonial) => {
    if (!t.id) return;
    await updateTestimonial(t.id, { isVisible: !t.isVisible });
    toast.success(t.isVisible ? 'Hidden' : 'Visible');
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-heading text-2xl text-primary">Testimonials</h1>
          <p className="text-gray-500 text-sm mt-1">{testimonials.length} testimonials</p>
        </div>
        <button onClick={openNew} className="btn-accent !py-2.5 !px-4 !text-sm">
          <FiPlus className="w-4 h-4" /> Add Testimonial
        </button>
      </div>

      <div className="grid gap-4">
        {testimonials.map((t) => (
          <div key={t.id} className={`admin-card ${!t.isVisible ? 'opacity-50' : ''}`}>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-semibold text-primary text-sm">{t.clientName}</span>
                  <span className="text-gray-400 text-xs">— {t.company}</span>
                </div>
                <div className="flex gap-0.5 mb-2">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <FiStar key={j} className={`w-3.5 h-3.5 ${j < t.rating ? 'text-amber-400 fill-amber-400' : 'text-gray-200'}`} />
                  ))}
                </div>
                <p className="text-gray-600 text-sm italic">&ldquo;{t.comment}&rdquo;</p>
                {t.serviceType && <span className="badge-blue mt-2 inline-block">{t.serviceType}</span>}
              </div>
              <div className="flex items-center gap-1 ml-4">
                <button onClick={() => toggleVisibility(t)} className="p-2 rounded-lg hover:bg-gray-100 text-gray-400">
                  {t.isVisible ? <FiEye className="w-4 h-4" /> : <FiEyeOff className="w-4 h-4" />}
                </button>
                <button onClick={() => openEdit(t)} className="p-2 rounded-lg hover:bg-blue-50 text-blue-500">
                  <FiEdit2 className="w-4 h-4" />
                </button>
                <button onClick={() => t.id && handleDelete(t.id)} className="p-2 rounded-lg hover:bg-red-50 text-red-500">
                  <FiTrash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
        {testimonials.length === 0 && (
          <div className="admin-card text-center py-12 text-gray-400">
            No testimonials yet. Add one or seed default data.
          </div>
        )}
      </div>

      {/* Modal */}
      {modal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="font-heading text-lg text-primary">
                {editing ? 'Edit Testimonial' : 'Add Testimonial'}
              </h2>
              <button onClick={() => setModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                <FiX className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label-text">Client Name</label>
                  <input value={form.clientName} onChange={(e) => setForm({ ...form, clientName: e.target.value })} className="input-field" placeholder="Suresh Patel" />
                </div>
                <div>
                  <label className="label-text">Company</label>
                  <input value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="input-field" placeholder="XYZ Enterprises" />
                </div>
              </div>
              <div>
                <label className="label-text">Comment</label>
                <textarea value={form.comment} onChange={(e) => setForm({ ...form, comment: e.target.value })} className="input-field" rows={3} placeholder="Client's testimonial..." />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label-text">Rating (1-5)</label>
                  <div className="flex gap-1 mt-1">
                    {[1, 2, 3, 4, 5].map((r) => (
                      <button key={r} type="button" onClick={() => setForm({ ...form, rating: r })}>
                        <FiStar className={`w-6 h-6 ${r <= form.rating ? 'text-amber-400 fill-amber-400' : 'text-gray-300'}`} />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="label-text">Service Type</label>
                  <input value={form.serviceType} onChange={(e) => setForm({ ...form, serviceType: e.target.value })} className="input-field" placeholder="Income Tax" />
                </div>
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.isVisible} onChange={(e) => setForm({ ...form, isVisible: e.target.checked })} className="w-4 h-4 text-accent rounded" />
                <span className="text-sm text-gray-700">Visible on website</span>
              </label>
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
