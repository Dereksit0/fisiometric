'use client';

import { motion } from 'framer-motion';
import { SERVICES, WHATSAPP_LINKS } from '@/lib/constants';
import { fadeInUp, VIEWPORT } from '@/lib/animations';
import { SectionWrapper } from '@/components/ui/SectionWrapper';

/* ── Professional monoline icons aligned to brand identity ── */
const SERVICE_ICONS: Record<string, React.ReactElement> = {
  deportiva: (
    <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" aria-hidden="true">
      <circle cx="21" cy="5" r="2.5" stroke="#FFDB01" strokeWidth="1.8"/>
      <path d="M18 9c-1.5.5-2.5 2-2 3.5l1 3-3 7" stroke="#FFDB01" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M18 9c1 1 2.5 1.2 3.5.5l2.5 3 3.5 5" stroke="#FFDB01" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M17 15.5h6" stroke="#FFDB01" strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M4 20h5M4 23h3" stroke="#FFDB01" strokeWidth="1.5" strokeLinecap="round" opacity="0.5"/>
    </svg>
  ),
  geriatrica: (
    <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" aria-hidden="true">
      <circle cx="16" cy="5" r="2.5" stroke="#FFDB01" strokeWidth="1.8"/>
      <path d="M16 8v8" stroke="#FFDB01" strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M11 12h10" stroke="#FFDB01" strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M13 16l-2 10" stroke="#FFDB01" strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M19 16l2 10" stroke="#FFDB01" strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M23 19l4 6" stroke="#FFDB01" strokeWidth="1.8" strokeLinecap="round"/>
      <circle cx="27" cy="27" r="1.5" stroke="#FFDB01" strokeWidth="1.5"/>
    </svg>
  ),
  traumatologia: (
    <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" aria-hidden="true">
      <path d="M10 4C7.2 4 5 6.2 5 9c0 1.8.8 3.4 2 4.4L16 22l9-8.6c1.2-1 2-2.6 2-4.4 0-2.8-2.2-5-5-5-1.6 0-3 .7-4 1.8C17 4.7 15.6 4 14 4H10z" stroke="#FFDB01" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M16 22v6" stroke="#FFDB01" strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M13 28h6" stroke="#FFDB01" strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  ),
  funcional: (
    <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" aria-hidden="true">
      <rect x="2"  y="13" width="4" height="6" rx="2" stroke="#FFDB01" strokeWidth="1.8"/>
      <rect x="26" y="13" width="4" height="6" rx="2" stroke="#FFDB01" strokeWidth="1.8"/>
      <rect x="6"  y="10" width="4" height="12" rx="2" stroke="#FFDB01" strokeWidth="1.8"/>
      <rect x="22" y="10" width="4" height="12" rx="2" stroke="#FFDB01" strokeWidth="1.8"/>
      <line x1="10" y1="16" x2="22" y2="16" stroke="#FFDB01" strokeWidth="1.8" strokeLinecap="round"/>
      <circle cx="16" cy="6"  r="2.5" stroke="#FFDB01" strokeWidth="1.5" opacity="0.6"/>
    </svg>
  ),
  quirurgica: (
    <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" aria-hidden="true">
      <path d="M16 3L6 8v8c0 6.6 4.4 12.7 10 14 5.6-1.3 10-7.4 10-14V8L16 3z" stroke="#FFDB01" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M16 11v10M11 16h10" stroke="#FFDB01" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  ),
  dolor: (
    <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" aria-hidden="true">
      <path d="M3 18h4l3-7 4 12 4-14 3 9h3.5l2.5-4H30" stroke="#FFDB01" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
};

export function Services() {
  return (
    <SectionWrapper id="servicios" background="dark">
      {/* Header */}
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
        className="text-center mb-14"
      >
        <p className="text-brand-gold text-xs font-semibold tracking-[0.3em] uppercase mb-4">
          Especialidades
        </p>
        <h2
          className="font-bebas text-brand-white leading-tight"
          style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
        >
          NUESTRAS{' '}
          <span className="text-brand-gold">ESPECIALIDADES</span>
        </h2>
      </motion.div>

      {/* Services grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
        {SERVICES.map((service, index) => (
          <motion.div
            key={service.id}
            variants={fadeInUp}
            custom={index}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
          >
            {/* Card — centered on mobile, left-aligned on md+ */}
            <div className="glass-card service-card rounded-2xl p-7 h-full flex flex-col items-center md:items-start text-center md:text-left">
              {/* Icon container with branded background */}
              <div
                className="w-14 h-14 mb-5 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{
                  background: 'rgba(255,219,1,0.07)',
                  border: '1px solid rgba(255,219,1,0.22)',
                }}
              >
                {SERVICE_ICONS[service.id]}
              </div>

              <h3 className="font-bebas text-brand-white text-xl mb-3 leading-tight">
                {service.name}
              </h3>
              <p className="text-brand-gray text-sm leading-relaxed flex-1">
                {service.description}
              </p>
              <a
                href={WHATSAPP_LINKS.services}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 text-brand-gold text-sm font-semibold hover:text-brand-gold-light transition-colors duration-200 inline-flex items-center gap-1.5 group"
              >
                Agendar cita
                <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
              </a>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom CTA */}
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
        className="text-center p-8 rounded-2xl border border-brand-gold/20 bg-brand-dark-2"
      >
        <p className="text-brand-white text-base mb-5 font-medium">
          ¿No sabes qué servicio necesitas?{' '}
          <span className="text-brand-gold">Agenda una valoración gratuita</span>
        </p>
        <a
          href={WHATSAPP_LINKS.valuation}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold px-7 py-3.5 rounded-lg font-bold text-sm"
        >
          Agenda tu valoración gratuita →
        </a>
      </motion.div>
    </SectionWrapper>
  );
}
