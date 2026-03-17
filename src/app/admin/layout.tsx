'use client';

import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import {
  FiHome, FiGrid, FiMessageSquare, FiSettings, FiLogOut, FiMenu, FiX, FiDatabase, FiUsers,
} from 'react-icons/fi';

const NAV_ITEMS = [
  { label: 'Dashboard', href: '/admin', icon: <FiHome className="w-5 h-5" /> },
  { label: 'Services', href: '/admin/services', icon: <FiGrid className="w-5 h-5" /> },
  { label: 'Testimonials', href: '/admin/testimonials', icon: <FiMessageSquare className="w-5 h-5" /> },
  { label: 'Settings', href: '/admin/settings', icon: <FiSettings className="w-5 h-5" /> },
  { label: 'Seed Data', href: '/admin/seed', icon: <FiDatabase className="w-5 h-5" /> },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [loading, setLoading] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (!user && pathname !== '/admin/login') {
        router.push('/admin/login');
      }
      setLoading(false);
    });
    return () => unsub();
  }, [pathname, router]);

  if (pathname === '/admin/login') return <>{children}</>;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-64 bg-primary text-white fixed h-full">
        <div className="p-6 border-b border-white/10">
          <h1 className="font-heading text-xl">Admin Panel</h1>
          <p className="text-white/50 text-xs mt-1">CA Management</p>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                pathname === item.href
                  ? 'bg-accent text-white'
                  : 'text-white/70 hover:text-white hover:bg-white/10'
              }`}
            >
              {item.icon}
              {item.label}
            </a>
          ))}
        </nav>
        <div className="p-3 border-t border-white/10">
          <button
            onClick={() => { auth.signOut(); router.push('/admin/login'); }}
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-white/70 hover:text-white hover:bg-white/10 w-full transition-colors"
          >
            <FiLogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-primary text-white h-16 flex items-center px-4 justify-between">
        <h1 className="font-heading text-lg">Admin Panel</h1>
        <button onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-primary text-white pt-16">
          <nav className="px-4 py-4 space-y-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium ${
                  pathname === item.href ? 'bg-accent text-white' : 'text-white/70'
                }`}
              >
                {item.icon}
                {item.label}
              </a>
            ))}
            <button
              onClick={() => { auth.signOut(); router.push('/admin/login'); }}
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-white/70 w-full mt-4"
            >
              <FiLogOut className="w-5 h-5" />
              Sign Out
            </button>
          </nav>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 lg:ml-64 pt-16 lg:pt-0">
        <div className="p-6 lg:p-8">{children}</div>
      </main>
    </div>
  );
}
