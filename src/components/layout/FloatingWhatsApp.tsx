'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';

export function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/522214432870?text=Hola%20Dra.%20Perla,%20me%20gustar%C3%ADa%20agendar%20una%20consulta%20pedi%C3%A1trica."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-sage-green text-slate-ink text-xs sm:text-sm font-medium shadow-lg border border-slate-ink/10 hover:brightness-95 active:scale-[0.98] transition-all"
    >
      <MessageCircle className="w-4 h-4 shrink-0" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
