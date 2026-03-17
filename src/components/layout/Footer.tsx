'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { FirmInfo, DEFAULT_FIRM } from '@/types';
import { getFirmInfo } from '@/lib/firestore';
import { FiPhone, FiMail, FiMapPin, FiLinkedin, FiFacebook, FiTwitter } from 'react-icons/fi';

export default function Footer() {
  const pathname = usePathname();
  const [firm, setFirm] = useState<FirmInfo>(DEFAULT_FIRM);

  useEffect(() => {
    getFirmInfo().then((data) => data && setFirm(data));
  }, []);

  if (pathname.startsWith('/admin')) return null;

  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Firm Info */}
          <div>
            <h3 className="font-heading text-2xl mb-2">{firm.name}</h3>
            <p className="text-white/60 text-sm mb-1">Chartered Accountants</p>
            <p className="text-white/50 text-xs mb-4">{firm.firmRegNo}</p>
            <p className="text-white/70 text-sm leading-relaxed">{firm.tagline}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['Home', 'Services', 'About', 'Team', 'Testimonials', 'Contact'].map(
                (item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase()}`}
                      className="text-white/70 hover:text-accent text-sm transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-lg mb-4">Contact Us</h4>
            <div className="space-y-3">
              <a
                href={`tel:${firm.phone}`}
                className="flex items-center gap-3 text-white/70 hover:text-accent text-sm transition-colors"
              >
                <FiPhone className="w-4 h-4 flex-shrink-0" />
                {firm.phone}
              </a>
              <a
                href={`mailto:${firm.email}`}
                className="flex items-center gap-3 text-white/70 hover:text-accent text-sm transition-colors"
              >
                <FiMail className="w-4 h-4 flex-shrink-0" />
                {firm.email}
              </a>
              <div className="flex items-start gap-3 text-white/70 text-sm">
                <FiMapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                {firm.address}
              </div>
              <div className="pt-3">
                <p className="text-white/50 text-xs mb-2">Working Hours</p>
                <p className="text-white/70 text-sm">Mon–Fri: {firm.workingHours.weekdays}</p>
                <p className="text-white/70 text-sm">Saturday: {firm.workingHours.saturday}</p>
              </div>
            </div>
            {/* Social Links */}
            <div className="flex gap-3 mt-4">
              {firm.socialLinks.linkedin && (
                <a
                  href={firm.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-accent transition-colors"
                >
                  <FiLinkedin className="w-4 h-4" />
                </a>
              )}
              {firm.socialLinks.facebook && (
                <a
                  href={firm.socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-accent transition-colors"
                >
                  <FiFacebook className="w-4 h-4" />
                </a>
              )}
              {firm.socialLinks.twitter && (
                <a
                  href={firm.socialLinks.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-accent transition-colors"
                >
                  <FiTwitter className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/50 text-xs text-center md:text-left">
              © {new Date().getFullYear()} {firm.name}. All rights reserved.
            </p>
            <p className="text-white/40 text-[10px] text-center md:text-right max-w-xl">
              This website is for informational purposes only and does not constitute financial
              or tax advice. Please consult a qualified Chartered Accountant for personalized
              guidance.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
