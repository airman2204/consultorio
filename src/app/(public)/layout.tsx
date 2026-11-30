import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FloatingWhatsApp } from '@/components/layout/FloatingWhatsApp';

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-bg-bone text-slate-ink">
      <Navbar />
      <main className="flex-1 pt-24">{children}</main>
      <FloatingWhatsApp />
      <Footer />
    </div>
  );
}
