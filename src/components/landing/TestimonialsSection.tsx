'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const ORGANIC_EASE = [0.22, 1, 0.36, 1] as const;

const TESTIMONIALS = [
  {
    parent: 'Mariana López',
    detail: 'Mamá de Emilia · 6 meses',
    quote:
      'La Dra. Perla nos dio muchísima paz desde la primera visita de recién nacida. Se toma el tiempo de explicar todo con paciencia y cariño.',
  },
  {
    parent: 'Carlos & Sofía Méndez',
    detail: 'Papás de Mateo · 4 años',
    quote:
      'Excelente atención en el Hospital MAC. Siempre responde nuestras dudas y Mateo entra feliz a su consulta de control.',
  },
  {
    parent: 'Fernanda Ríos',
    detail: 'Mamá de Lucas · 11 meses',
    quote:
      'Nos ayudó muchísimo con la lactancia y el inicio de alimentación complementaria. Muy actualizada y empática.',
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 bg-white">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7, ease: ORGANIC_EASE }}
        className="max-w-6xl mx-auto space-y-10"
      >
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-ink/60">
            Testimonios
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-slate-ink">
            Familias que confían en nuestro cuidado
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.parent}
              className="rounded-3xl bg-bg-bone border border-slate-ink/10 p-6 sm:p-7 flex flex-col justify-between space-y-5 shadow-xs"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-warm-sand text-warm-sand"
                    />
                  ))}
                </div>
                <p className="text-sm text-slate-ink/85 leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-ink">
                  {item.parent}
                </p>
                <p className="text-xs text-slate-ink/65">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
