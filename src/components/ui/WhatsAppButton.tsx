'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { FirmInfo, DEFAULT_FIRM } from '@/types';
import { getFirmInfo } from '@/lib/firestore';
import { FaWhatsapp } from 'react-icons/fa';

export default function WhatsAppButton() {
  const pathname = usePathname();
  const [firm, setFirm] = useState<FirmInfo>(DEFAULT_FIRM);

  useEffect(() => {
    getFirmInfo().then((data) => data && setFirm(data));
  }, []);

  if (pathname.startsWith('/admin')) return null;

  return (
    <a
      href={`https://wa.me/${firm.whatsapp}?text=Hi, I would like to enquire about your CA services.`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 text-white rounded-full
                 flex items-center justify-center shadow-lg hover:bg-green-600 hover:scale-110
                 transition-all duration-300"
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp className="w-7 h-7" />
    </a>
  );
}
