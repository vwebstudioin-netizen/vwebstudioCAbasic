'use client';

import { useState, useEffect } from 'react';
import { FirmInfo, DEFAULT_FIRM } from '@/types';
import { getFirmInfo, updateFirmInfo } from '@/lib/firestore';
import { FiSave } from 'react-icons/fi';
import { toast } from 'sonner';

export default function AdminSettings() {
  const [firm, setFirm] = useState<FirmInfo>(DEFAULT_FIRM);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getFirmInfo().then((d) => d && setFirm(d));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateFirmInfo(firm);
      toast.success('Settings saved');
    } catch {
      toast.error('Failed to save');
    } finally {
      setSaving(false);
    }
  };

  const update = (key: string, value: any) => setFirm({ ...firm, [key]: value });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-heading text-2xl text-primary">Firm Settings</h1>
          <p className="text-gray-500 text-sm mt-1">Update your firm information</p>
        </div>
        <button onClick={handleSave} disabled={saving} className="btn-accent !py-2.5 !px-6 !text-sm disabled:opacity-50">
          <FiSave className="w-4 h-4" />
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </div>

      <div className="space-y-6">
        {/* Basic Info */}
        <div className="admin-card">
          <h2 className="font-heading text-lg text-primary mb-4">Basic Information</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="label-text">Firm Name</label>
              <input value={firm.name} onChange={(e) => update('name', e.target.value)} className="input-field" />
            </div>
            <div>
              <label className="label-text">FRN Number</label>
              <input value={firm.firmRegNo} onChange={(e) => update('firmRegNo', e.target.value)} className="input-field" />
            </div>
            <div className="md:col-span-2">
              <label className="label-text">Tagline</label>
              <input value={firm.tagline} onChange={(e) => update('tagline', e.target.value)} className="input-field" />
            </div>
            <div className="md:col-span-2">
              <label className="label-text">Description</label>
              <textarea value={firm.description} onChange={(e) => update('description', e.target.value)} className="input-field" rows={4} />
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="admin-card">
          <h2 className="font-heading text-lg text-primary mb-4">Contact Information</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="label-text">Phone</label>
              <input value={firm.phone} onChange={(e) => update('phone', e.target.value)} className="input-field" />
            </div>
            <div>
              <label className="label-text">WhatsApp (digits only)</label>
              <input value={firm.whatsapp} onChange={(e) => update('whatsapp', e.target.value)} className="input-field" placeholder="919876543210" />
            </div>
            <div>
              <label className="label-text">Email</label>
              <input value={firm.email} onChange={(e) => update('email', e.target.value)} className="input-field" />
            </div>
            <div>
              <label className="label-text">Address</label>
              <input value={firm.address} onChange={(e) => update('address', e.target.value)} className="input-field" />
            </div>
            <div className="md:col-span-2">
              <label className="label-text">Google Maps Embed URL</label>
              <input value={firm.mapUrl} onChange={(e) => update('mapUrl', e.target.value)} className="input-field" />
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="admin-card">
          <h2 className="font-heading text-lg text-primary mb-4">Statistics</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="label-text">Years Experience</label>
              <input type="number" value={firm.yearsExperience} onChange={(e) => update('yearsExperience', Number(e.target.value))} className="input-field" />
            </div>
            <div>
              <label className="label-text">Clients Served</label>
              <input type="number" value={firm.clientsServed} onChange={(e) => update('clientsServed', Number(e.target.value))} className="input-field" />
            </div>
            <div>
              <label className="label-text">Returns Filed / Year</label>
              <input type="number" value={firm.returnsFiledYearly} onChange={(e) => update('returnsFiledYearly', Number(e.target.value))} className="input-field" />
            </div>
            <div>
              <label className="label-text">Audits Conducted</label>
              <input type="number" value={firm.auditsConducted} onChange={(e) => update('auditsConducted', Number(e.target.value))} className="input-field" />
            </div>
          </div>
        </div>

        {/* Working Hours */}
        <div className="admin-card">
          <h2 className="font-heading text-lg text-primary mb-4">Working Hours</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="label-text">Weekdays</label>
              <input value={firm.workingHours.weekdays} onChange={(e) => setFirm({ ...firm, workingHours: { ...firm.workingHours, weekdays: e.target.value } })} className="input-field" />
            </div>
            <div>
              <label className="label-text">Saturday</label>
              <input value={firm.workingHours.saturday} onChange={(e) => setFirm({ ...firm, workingHours: { ...firm.workingHours, saturday: e.target.value } })} className="input-field" />
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="admin-card">
          <h2 className="font-heading text-lg text-primary mb-4">Social Links</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="label-text">LinkedIn</label>
              <input value={firm.socialLinks.linkedin} onChange={(e) => setFirm({ ...firm, socialLinks: { ...firm.socialLinks, linkedin: e.target.value } })} className="input-field" />
            </div>
            <div>
              <label className="label-text">Facebook</label>
              <input value={firm.socialLinks.facebook} onChange={(e) => setFirm({ ...firm, socialLinks: { ...firm.socialLinks, facebook: e.target.value } })} className="input-field" />
            </div>
            <div>
              <label className="label-text">Twitter</label>
              <input value={firm.socialLinks.twitter} onChange={(e) => setFirm({ ...firm, socialLinks: { ...firm.socialLinks, twitter: e.target.value } })} className="input-field" />
            </div>
          </div>
        </div>

        {/* Images */}
        <div className="admin-card">
          <h2 className="font-heading text-lg text-primary mb-4">Images</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="label-text">Hero Image URL</label>
              <input value={firm.heroImage} onChange={(e) => update('heroImage', e.target.value)} className="input-field" />
            </div>
            <div>
              <label className="label-text">Logo URL</label>
              <input value={firm.logo} onChange={(e) => update('logo', e.target.value)} className="input-field" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
