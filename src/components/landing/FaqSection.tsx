'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const ORGANIC_EASE = [0.22, 1, 0.36, 1] as const;

const FAQS = [
  {
    question: '¿Cuánto dura la consulta pediátrica?',
    answer:
      'Cada consulta tiene una duración aproximada de 45 minutos para revisar con calma a tu pequeño, evaluar su crecimiento y resolver todas tus dudas sin prisas.',
  },
  {
    question: '¿Atienden a recién nacidos y realizan tamiz?',
    answer:
      'Sí, acompañamos a tu bebé desde sus primeros días de vida (idealmente entre el 3.º y 5.º día tras el alta hospitalaria), revisando peso, lactancia, ictericia y orientación sobre tamiz neonatal y auditivo.',
  },
  {
    question: '¿Emiten factura o trabajan con aseguradoras?',
    answer:
      'Sí, emitimos factura fiscal (CFDI) por cada consulta para que puedas solicitar reembolso con tu seguro de gastos médicos mayores.',
  },
  {
    question: '¿Cómo llego al Consultorio 819 en Hospital MAC Puebla?',
    answer:
      'Nos ubicamos en Torre I, Piso 8, Consultorio 819 del Hospital MAC Puebla. Contamos con estacionamiento en el hospital y elevadores directos a la torre de consultorios.',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 bg-bg-bone">
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-ink/60">
            Preguntas Frecuentes
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-slate-ink">
            Resolvemos tus dudas antes de tu visita
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className="rounded-3xl bg-white border border-slate-ink/10 overflow-hidden shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4"
                >
                  <span className="font-medium text-sm sm:text-base text-slate-ink">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-ink/70 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: ORGANIC_EASE }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-sm text-slate-ink/80 leading-relaxed">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
