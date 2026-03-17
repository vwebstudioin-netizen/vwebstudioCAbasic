'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { FirmInfo, DEFAULT_FIRM } from '@/types';
import { getFirmInfo } from '@/lib/firestore';
import { FiMenu, FiX, FiPhone } from 'react-icons/fi';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Team', href: '#team' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [firm, setFirm] = useState<FirmInfo>(DEFAULT_FIRM);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    getFirmInfo().then((data) => data && setFirm(data));
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (pathname.startsWith('/admin')) return null;

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-lg flex items-center justify-center font-heading text-lg font-bold ${
                scrolled ? 'bg-primary text-white' : 'bg-white text-primary'
              }`}
            >
              K&A
            </div>
            <div>
              <div
                className={`font-heading text-lg leading-tight ${
                  scrolled ? 'text-primary' : 'text-white'
                }`}
              >
                {firm.name}
              </div>
              <div
                className={`text-[10px] tracking-wider uppercase ${
                  scrolled ? 'text-gray-500' : 'text-white/70'
                }`}
              >
                Chartered Accountants
              </div>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  scrolled
                    ? 'text-gray-600 hover:text-primary hover:bg-primary/5'
                    : 'text-white/90 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href={`tel:${firm.phone}`}
              className="ml-3 btn-accent !py-2.5 !px-5 !text-sm"
            >
              <FiPhone className="w-4 h-4" />
              Free Consultation
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`lg:hidden p-2 rounded-lg ${
              scrolled ? 'text-primary' : 'text-white'
            }`}
          >
            {mobileOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t shadow-lg">
          <div className="px-4 py-4 space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-3 text-gray-700 hover:text-primary hover:bg-primary/5 rounded-lg font-medium"
              >
                {link.label}
              </a>
            ))}
            <a
              href={`tel:${firm.phone}`}
              className="block mt-3 btn-accent text-center !py-3"
            >
              <FiPhone className="w-4 h-4 inline mr-2" />
              Free Consultation
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
