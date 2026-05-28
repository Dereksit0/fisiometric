'use client';

import { motion } from 'framer-motion';
import { BRAND, WHATSAPP_LINKS } from '@/lib/constants';
import { scaleIn, VIEWPORT } from '@/lib/animations';

export function CtaFinal() {
  return (
    <section
      className="py-20 lg:py-28 relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #FFDB01 0%, #CCB000 100%)',
      }}
    >
      {/* Subtle texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-10"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.3) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.2) 0%, transparent 40%)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-4xl mx-auto px-5 lg:px-8 text-center relative z-10">
        <motion.div
          variants={scaleIn}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="flex flex-col items-center gap-6"
        >
          <h2
            className="font-bebas text-brand-black leading-tight"
            style={{ fontSize: 'clamp(2.2rem, 6vw, 4rem)' }}
          >
            ¿LISTO PARA RECUPERAR
            <br />
            TU BIENESTAR?
          </h2>

          <p className="text-brand-black/80 text-lg font-medium max-w-md leading-relaxed">
            Agenda hoy tu valoración inicial.
            <br />
            Tu cuerpo tiene el poder de sanar.
          </p>

          <a
            href={WHATSAPP_LINKS.valuation}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-brand-black text-brand-gold font-bold px-8 py-4 rounded-lg text-base hover:bg-brand-dark-2 transition-colors duration-200"
            style={{ boxShadow: '0 4px 24px rgba(0,0,0,0.3)' }}
          >
            AGENDA TU CITA AHORA → {BRAND.phoneFormatted}
          </a>

          <p className="text-brand-black/60 text-sm">
            Sin compromisos. Primera valoración personalizada.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
