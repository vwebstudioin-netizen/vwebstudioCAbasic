'use client';

import './globals.css';
import { Toaster } from 'sonner';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/ui/WhatsAppButton';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <title>Kumar & Associates — Chartered Accountants | Hyderabad</title>
        <meta
          name="description"
          content="Leading Chartered Accountancy firm in Hyderabad offering ITR filing, GST registration, audit services, company registration, and financial advisory."
        />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="font-body">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
