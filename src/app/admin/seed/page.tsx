'use client';

import { useState } from 'react';
import { FiDatabase, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';
import { toast } from 'sonner';

export default function AdminSeed() {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<any>(null);

  const handleSeed = async () => {
    if (!confirm('This will seed default data into Firestore. Existing collections will be skipped. Continue?')) return;
    setLoading(true);
    try {
      const res = await fetch('/api/seed', { method: 'POST' });
      const data = await res.json();
      setResults(data);
      toast.success('Seed completed');
    } catch {
      toast.error('Seed failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-heading text-2xl text-primary">Seed Data</h1>
        <p className="text-gray-500 text-sm mt-1">Populate Firestore with default content</p>
      </div>

      <div className="admin-card max-w-lg">
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-accent-light rounded-2xl flex items-center justify-center mx-auto mb-4">
            <FiDatabase className="w-7 h-7 text-accent-dark" />
          </div>
          <h2 className="font-heading text-lg text-primary mb-2">Seed Default Data</h2>
          <p className="text-gray-500 text-sm mb-6 max-w-sm mx-auto">
            This will add default firm info, services, team members, and testimonials. Existing collections will not be overwritten.
          </p>
          <button
            onClick={handleSeed}
            disabled={loading}
            className="btn-accent !py-3 !px-8 disabled:opacity-50"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <FiDatabase className="w-5 h-5" />
                Seed Now
              </>
            )}
          </button>
        </div>

        {results && (
          <div className="border-t mt-6 pt-6 space-y-2">
            {Object.entries(results).filter(([k]) => k !== 'success').map(([key, value]) => (
              <div key={key} className="flex items-center gap-2 text-sm">
                {value === 'seeded' ? (
                  <FiCheckCircle className="w-4 h-4 text-accent" />
                ) : (
                  <FiAlertCircle className="w-4 h-4 text-amber-500" />
                )}
                <span className="font-medium text-gray-700 capitalize">{key}:</span>
                <span className="text-gray-500">{value as string}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
