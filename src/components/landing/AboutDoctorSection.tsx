'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Award, GraduationCap, ShieldCheck } from 'lucide-react';

const ORGANIC_EASE = [0.22, 1, 0.36, 1] as const;

export function AboutDoctorSection() {
  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 bg-bg-bone">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7, ease: ORGANIC_EASE }}
        className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
      >
        {/* Retrato editorial */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-72 sm:w-80 aspect-[4/5] rounded-[2.25rem] overflow-hidden border-4 border-white shadow-[0_20px_50px_rgba(61,74,69,0.08)] bg-white">
            <img
              src="/images/hero-pediatra.jpg"
              alt="Dra. Perla Yareli Núñez García - Pediatra"
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-3 inset-x-3 rounded-2xl bg-white/90 backdrop-blur-sm px-4 py-2.5 border border-slate-ink/10">
              <p className="font-serif text-sm font-medium text-slate-ink">
                Dra. Perla Yareli Núñez García
              </p>
              <p className="text-[11px] text-slate-ink/70">
                Médico Pediatra · Hospital MAC Puebla
              </p>
            </div>
          </div>
        </div>

        {/* Filosofía + Credenciales */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-ink/60">
              Sobre la Dra. Perla
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-slate-ink leading-tight">
              Pediatría basada en evidencia,{' '}
              <span className="italic text-slate-ink/80">
                con tiempo para escuchar a tu familia
              </span>
            </h2>
            <p className="text-sm sm:text-base text-slate-ink/80 leading-relaxed">
              Creo firmemente en una consulta pediátrica sin prisas, donde cada
              duda de mamá y papá es válida. Mi objetivo es acompañarte con
              información clara, trato cálido y seguimiento cercano en cada
              etapa del crecimiento de tu pequeño.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div className="rounded-2xl bg-white border border-slate-ink/10 p-4 space-y-1.5 shadow-xs">
              <GraduationCap className="w-5 h-5 text-dusty-blue" />
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-ink/60">
                Institución
              </p>
              <p className="text-xs font-medium text-slate-ink">
                [Universidad / Institución Educativa]
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-slate-ink/10 p-4 space-y-1.5 shadow-xs">
              <Award className="w-5 h-5 text-primary-pink" />
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-ink/60">
                Cédula Profesional
              </p>
              <p className="text-xs font-medium text-slate-ink">[0000000]</p>
            </div>

            <div className="rounded-2xl bg-white border border-slate-ink/10 p-4 space-y-1.5 shadow-xs">
              <ShieldCheck className="w-5 h-5 text-sage-green" />
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-ink/60">
                Cédula Especialidad
              </p>
              <p className="text-xs font-medium text-slate-ink">[0000000]</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
