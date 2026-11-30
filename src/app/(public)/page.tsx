'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Baby,
  Calendar,
  Clock,
  HeartHandshake,
  Hospital,
  MapPin,
  MessageCircle,
  ShieldPlus,
  Sparkles,
  Stethoscope,
  Syringe,
} from 'lucide-react';
import { ScallopedDivider } from '@/components/brand/ScallopedDivider';
import { LeadMagnetCard } from '@/components/blog/LeadMagnetCard';
import { BookingSection } from '@/components/booking/BookingSection';
import { AboutDoctorSection } from '@/components/landing/AboutDoctorSection';
import { TestimonialsSection } from '@/components/landing/TestimonialsSection';
import { FaqSection } from '@/components/landing/FaqSection';
import { BLOG_POSTS } from '@/data/blog-posts';

const ORGANIC_EASE = [0.22, 1, 0.36, 1] as const;

type StageKey = 'recien_nacido' | 'lactantes' | 'infancia';

const STAGES: { key: StageKey; label: string }[] = [
  { key: 'recien_nacido', label: 'Recién Nacido' },
  { key: 'lactantes', label: 'Lactantes 1–12m' },
  { key: 'infancia', label: 'Infancia' },
];

const SERVICES_BY_STAGE: Record<
  StageKey,
  {
    title: string;
    description: string;
    frequency: string;
    bgClass: string;
    icon: React.ReactNode;
  }[]
> = {
  recien_nacido: [
    {
      title: 'Control de Niño Sano',
      description:
        'Valoración integral de peso, talla, ictericia, reflejos y tamiz neonatal en sus primeros días.',
      frequency: 'Cada 2–4 semanas',
      bgClass: 'bg-sage-green/35',
      icon: <Stethoscope className="w-5 h-5 text-slate-ink" />,
    },
    {
      title: 'Vacunación',
      description:
        'Revisión y aplicación oportuna de esquema inicial (BCG, Hepatitis B) con registro digital.',
      frequency: 'Al nacer',
      bgClass: 'bg-dusty-blue/30',
      icon: <Syringe className="w-5 h-5 text-slate-ink" />,
    },
    {
      title: 'Lactancia Materna',
      description:
        'Asesoría de agarre, postura, producción de leche y resolución de dudas sin juicios.',
      frequency: 'Primeras 72 h',
      bgClass: 'bg-primary-pink/35',
      icon: <Baby className="w-5 h-5 text-slate-ink" />,
    },
    {
      title: 'Urgencias Pediátricas',
      description:
        'Orientación prioritaria ante fiebre, dificultad respiratoria o signos de alarma.',
      frequency: 'Atención 24/7',
      bgClass: 'bg-warm-sand/45',
      icon: <ShieldPlus className="w-5 h-5 text-slate-ink" />,
    },
  ],
  lactantes: [
    {
      title: 'Control de Niño Sano',
      description:
        'Seguimiento mensual de curvas OMS, hitos del desarrollo motor y alimentación complementaria.',
      frequency: 'Mensual',
      bgClass: 'bg-sage-green/35',
      icon: <Stethoscope className="w-5 h-5 text-slate-ink" />,
    },
    {
      title: 'Vacunación',
      description:
        'Esquema completo de 2, 4, 6 y 12 meses con recordatorios personalizados por WhatsApp.',
      frequency: '2 · 4 · 6 · 12 m',
      bgClass: 'bg-dusty-blue/30',
      icon: <Syringe className="w-5 h-5 text-slate-ink" />,
    },
    {
      title: 'Lactancia y Destete',
      description:
        'Acompañamiento en transición a sólidos, banco de leche y lactancia prolongada.',
      frequency: 'Según necesidad',
      bgClass: 'bg-primary-pink/35',
      icon: <Baby className="w-5 h-5 text-slate-ink" />,
    },
    {
      title: 'Urgencias Pediátricas',
      description:
        'Atención oportuna de cuadros respiratorios, fiebre o infecciones gastrointestinales.',
      frequency: 'Atención 24/7',
      bgClass: 'bg-warm-sand/45',
      icon: <ShieldPlus className="w-5 h-5 text-slate-ink" />,
    },
  ],
  infancia: [
    {
      title: 'Control de Niño Sano',
      description:
        'Evaluación anual de crecimiento, visión, audición, nutrición y salud escolar.',
      frequency: 'Cada 6–12 meses',
      bgClass: 'bg-sage-green/35',
      icon: <Stethoscope className="w-5 h-5 text-slate-ink" />,
    },
    {
      title: 'Vacunación',
      description:
        'Refuerzos de cartilla nacional y vacunas complementarias recomendadas por edad.',
      frequency: 'Refuerzos',
      bgClass: 'bg-dusty-blue/30',
      icon: <Syringe className="w-5 h-5 text-slate-ink" />,
    },
    {
      title: 'Orientación Familiar',
      description:
        'Guía en hábitos de sueño, alimentación selectiva y prevención de accidentes.',
      frequency: 'Orientación',
      bgClass: 'bg-primary-pink/35',
      icon: <HeartHandshake className="w-5 h-5 text-slate-ink" />,
    },
    {
      title: 'Urgencias Pediátricas',
      description:
        'Valoración médica rápida en Hospital MAC ante síntomas agudos o lesiones.',
      frequency: 'Atención 24/7',
      bgClass: 'bg-warm-sand/45',
      icon: <ShieldPlus className="w-5 h-5 text-slate-ink" />,
    },
  ],
};

export default function LandingPage() {
  const [activeStage, setActiveStage] = useState<StageKey>('recien_nacido');

  return (
    <div className="overflow-hidden">
      {/* HERO SECTION */}
      <section
        id="inicio"
        className="relative pt-28 pb-24 md:pt-36 md:pb-32 px-4 sm:px-6 bg-linear-to-br from-[#EEF2EA] via-[#F7F2EA] to-[#F6EAED]"
      >
        {/* Formas pastel flotantes sutiles */}
        <motion.div
          animate={{ y: [0, -14, 0], x: [0, 8, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-10 -left-24 w-80 h-80 rounded-full bg-sage-green/30 blur-3xl pointer-events-none"
        />
        <motion.div
          animate={{ y: [0, 16, 0], x: [0, -10, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-12 -right-24 w-96 h-96 rounded-full bg-primary-pink/30 blur-3xl pointer-events-none"
        />

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          {/* Columna izquierda */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: ORGANIC_EASE }}
            className="lg:col-span-7 space-y-6"
          >
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-slate-ink leading-[1.12] tracking-tight">
              Cuidando el{' '}
              <span className="relative inline-block">
                <span className="relative z-10">crecimiento</span>
                <span className="absolute bottom-1 inset-x-0 h-3 bg-warm-sand/55 -z-0 rounded-full" />
              </span>{' '}
              y{' '}
              <span className="italic text-[#D99AAA]">
                bienestar
              </span>{' '}
              de tu pequeño
            </h1>

            <p className="text-base sm:text-lg text-slate-ink/80 max-w-xl leading-relaxed">
              Consultas pediátricas en Hospital MAC Puebla. Resuelvo tus dudas
              con calma, reviso cada etapa de su desarrollo y te doy un plan
              claro para casa.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="#ubicacion"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-primary-pink text-slate-ink font-medium text-sm shadow-sm hover:brightness-95 active:scale-[0.98] transition-all"
              >
                <span>Agendar Valoración</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="https://wa.me/522214432870"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white border border-slate-ink/15 text-slate-ink font-medium text-sm hover:bg-white/80 transition"
              >
                <MessageCircle className="w-4 h-4 text-sage-green" />
                <span>221 443 2870</span>
              </a>
            </div>

            {/* Badges de confianza */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 max-w-lg">
              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/85 border border-slate-ink/10 shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-dusty-blue/30 flex items-center justify-center shrink-0">
                  <Hospital className="w-5 h-5 text-slate-ink" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-ink">
                    Hospital MAC Torre I
                  </p>
                  <p className="text-xs text-slate-ink/70">Consultorio 819</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white/85 border border-slate-ink/10 shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-primary-pink/35 flex items-center justify-center shrink-0">
                  <HeartHandshake className="w-5 h-5 text-slate-ink" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-ink">
                    Consultas de 45 min
                  </p>
                  <p className="text-xs text-slate-ink/70">
                    Espacio para preguntar todo
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Columna derecha: Marco circular orgánico */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: ORGANIC_EASE }}
            className="lg:col-span-5 relative flex items-center justify-center"
          >
            <div className="relative w-72 h-72 sm:w-88 sm:h-88 rounded-full border-4 border-sage-green/60 bg-white p-3 shadow-[0_20px_60px_rgba(61,74,69,0.08)] flex items-center justify-center">
              <div className="w-full h-full rounded-full overflow-hidden relative bg-bg-bone">
                <img
                  src="/images/hero-pediatra.jpg"
                  alt="Dra. Perla Yareli Núñez García revisando a un bebé en consulta"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Tarjeta flotante superior */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -left-4 sm:-left-8 px-4 py-2.5 rounded-2xl bg-white/95 border border-slate-ink/10 shadow-md"
              >
                <p className="text-xs font-semibold text-slate-ink">
                  ★★★★★ Familias que confían
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      <ScallopedDivider
        fillColor="#FFFFFF"
        className="w-full h-10 md:h-14 -mt-10 md:-mt-14 relative z-20"
      />

      {/* SERVICIOS INTERACTIVOS POR ETAPA */}
      <section id="servicios" className="bg-white py-16 md:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: ORGANIC_EASE }}
            className="text-center max-w-2xl mx-auto space-y-3 mb-10"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-ink/60">
              Servicios
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-slate-ink">
              Qué revisamos según su edad
            </h2>
            <p className="text-sm sm:text-base text-slate-ink/75">
              Selecciona la etapa de tu hijo para ver qué incluye la consulta.
            </p>
          </motion.div>

          {/* Tabs animados */}
          <div className="flex justify-center mb-10">
            <div className="inline-flex p-1.5 rounded-full bg-bg-bone border border-slate-ink/10">
              {STAGES.map((stage) => {
                const isActive = activeStage === stage.key;
                return (
                  <button
                    key={stage.key}
                    type="button"
                    onClick={() => setActiveStage(stage.key)}
                    className={`relative px-4 sm:px-6 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-slate-ink'
                        : 'text-slate-ink/65 hover:text-slate-ink'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeStageTab"
                        transition={{ duration: 0.35, ease: ORGANIC_EASE }}
                        className="absolute inset-0 rounded-full bg-primary-pink shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{stage.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tarjetas de servicio */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: ORGANIC_EASE }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
            >
              {SERVICES_BY_STAGE[activeStage].map((service, idx) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.07,
                    ease: ORGANIC_EASE,
                  }}
                  whileHover={{ y: -6 }}
                  className={`relative overflow-hidden rounded-[1.75rem] p-6 ${service.bgClass} border border-slate-ink/5 flex flex-col justify-between space-y-6 transition-shadow hover:shadow-md`}
                >
                  {/* Círculo decorativo superior derecho */}
                  <div className="absolute -top-8 -right-8 w-28 h-28 rounded-full bg-slate-ink/5 pointer-events-none" />

                  <div className="space-y-3 relative z-10">
                    <div className="w-11 h-11 rounded-2xl bg-white flex items-center justify-center shadow-xs">
                      {service.icon}
                    </div>
                    <h3 className="font-serif text-xl text-slate-ink pt-1">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-ink/80 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="flex flex-col items-start gap-3 pt-2 relative z-10">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/85 text-[11px] font-medium text-slate-ink">
                      <Clock className="w-3 h-3 text-slate-ink/70" />
                      <span>{service.frequency}</span>
                    </span>
                    <Link
                      href="#ubicacion"
                      className="text-xs font-semibold text-slate-ink hover:underline"
                    >
                      Agendar →
                    </Link>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <ScallopedDivider fillColor="#FAF9F6" />

      {/* BLOG EDUCATIVO & LEAD MAGNET */}
      <section className="py-16 md:py-24 px-4 sm:px-6 bg-bg-bone">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: ORGANIC_EASE }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-ink/60">
                Blog Educativo
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-slate-ink mt-1">
                Guías claras para mamás y papás
              </h2>
            </div>
            <Link
              href="/blog"
              className="text-sm font-medium text-slate-ink hover:underline inline-flex items-center gap-1"
            >
              <span>Ver todos los artículos</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, delay: 0.1, ease: ORGANIC_EASE }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
          >
            <div className="lg:col-span-8 space-y-6">
              {/* Tarjeta destacada horizontal */}
              {BLOG_POSTS[0] && (
                <Link
                  href={`/blog/${BLOG_POSTS[0].slug}`}
                  className="group rounded-3xl bg-white border border-slate-ink/10 overflow-hidden shadow-xs hover:shadow-md transition-all grid grid-cols-1 md:grid-cols-2"
                >
                  <div className="h-56 md:h-full w-full overflow-hidden relative">
                    <img
                      src={BLOG_POSTS[0].image}
                      alt={BLOG_POSTS[0].title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 text-[11px] font-medium text-slate-ink">
                      {BLOG_POSTS[0].category} · Destacado
                    </span>
                  </div>
                  <div className="p-6 sm:p-8 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <p className="text-xs text-slate-ink/60">
                        {BLOG_POSTS[0].readTime} · {BLOG_POSTS[0].date}
                      </p>
                      <h3 className="font-serif text-2xl text-slate-ink group-hover:underline">
                        {BLOG_POSTS[0].title}
                      </h3>
                      <p className="text-sm text-slate-ink/75 line-clamp-3">
                        {BLOG_POSTS[0].excerpt}
                      </p>
                    </div>
                    <div>
                      <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary-pink/45 text-slate-ink text-xs font-medium">
                        Leer artículo <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              )}

              {/* 2 tarjetas verticales abajo */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {BLOG_POSTS.slice(1, 3).map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="group rounded-3xl bg-white border border-slate-ink/10 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="h-44 w-full overflow-hidden relative">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 text-[11px] font-medium text-slate-ink">
                          {post.category}
                        </span>
                      </div>
                      <div className="p-6 space-y-2.5">
                        <p className="text-xs text-slate-ink/60">
                          {post.readTime} · {post.date}
                        </p>
                        <h3 className="font-serif text-xl text-slate-ink group-hover:underline">
                          {post.title}
                        </h3>
                      </div>
                    </div>
                    <div className="px-6 pb-6">
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-ink">
                        Leer artículo <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4">
              <LeadMagnetCard compact />
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECCIÓN AGENDA & UBICACIÓN */}
      <section id="ubicacion" className="py-16 md:py-24 px-4 sm:px-6 bg-white">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: ORGANIC_EASE }}
          className="max-w-6xl mx-auto"
        >
          <BookingSection />
        </motion.div>
      </section>

      <AboutDoctorSection />
      <TestimonialsSection />
      <FaqSection />
    </div>
  );
}
