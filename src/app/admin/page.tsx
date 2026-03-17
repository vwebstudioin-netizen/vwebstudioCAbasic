'use client';

import { useState, useEffect } from 'react';
import { getCollectionCount } from '@/lib/firestore';
import { FiGrid, FiUsers, FiMessageSquare, FiTrendingUp } from 'react-icons/fi';

export default function AdminDashboard() {
  const [counts, setCounts] = useState({ services: 0, team: 0, testimonials: 0 });

  useEffect(() => {
    Promise.all([
      getCollectionCount('services'),
      getCollectionCount('team'),
      getCollectionCount('testimonials'),
    ]).then(([services, team, testimonials]) => setCounts({ services, team, testimonials }));
  }, []);

  const stats = [
    { label: 'Services', count: counts.services, icon: <FiGrid className="w-6 h-6" />, color: 'bg-blue-100 text-blue-600' },
    { label: 'Team Members', count: counts.team, icon: <FiUsers className="w-6 h-6" />, color: 'bg-emerald-100 text-emerald-600' },
    { label: 'Testimonials', count: counts.testimonials, icon: <FiMessageSquare className="w-6 h-6" />, color: 'bg-amber-100 text-amber-600' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-heading text-2xl text-primary">Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Welcome to the admin panel</p>
      </div>

      <div className="grid sm:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="admin-card flex items-center gap-4">
            <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${stat.color}`}>
              {stat.icon}
            </div>
            <div>
              <div className="font-heading text-2xl text-primary">{stat.count}</div>
              <div className="text-gray-500 text-sm">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 admin-card">
        <h2 className="font-heading text-lg text-primary mb-4">Quick Actions</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { label: 'Manage Services', href: '/admin/services', icon: <FiGrid className="w-5 h-5" /> },
            { label: 'Manage Testimonials', href: '/admin/testimonials', icon: <FiMessageSquare className="w-5 h-5" /> },
            { label: 'Firm Settings', href: '/admin/settings', icon: <FiTrendingUp className="w-5 h-5" /> },
            { label: 'Seed Data', href: '/admin/seed', icon: <FiUsers className="w-5 h-5" /> },
          ].map((action) => (
            <a
              key={action.href}
              href={action.href}
              className="flex items-center gap-3 p-4 rounded-lg border border-gray-100 hover:border-accent hover:bg-accent-light/30 transition-colors"
            >
              <span className="text-accent">{action.icon}</span>
              <span className="text-sm font-medium text-gray-700">{action.label}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
