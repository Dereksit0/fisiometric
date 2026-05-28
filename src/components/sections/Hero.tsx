'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { TRUST_BADGES, WHATSAPP_LINKS } from '@/lib/constants';
import { fadeInUp } from '@/lib/animations';

const PARTICLES = [
  { delay: 0,   duration: 7,   left: '8%',  top: '20%', size: 4 },
  { delay: 1.5, duration: 5,   left: '82%', top: '14%', size: 6 },
  { delay: 0.8, duration: 9,   left: '23%', top: '68%', size: 3 },
  { delay: 2.2, duration: 6,   left: '67%', top: '58%', size: 5 },
  { delay: 0.4, duration: 8,   left: '45%', top: '22%', size: 4 },
  { delay: 3.0, duration: 7,   left: '12%', top: '48%', size: 3 },
  { delay: 1.8, duration: 5.5, left: '91%', top: '38%', size: 6 },
  { delay: 0.3, duration: 8.5, left: '55%', top: '78%', size: 4 },
  { delay: 2.7, duration: 6.5, left: '33%', top: '10%', size: 5 },
  { delay: 1.2, duration: 7.5, left: '72%', top: '32%', size: 3 },
  { delay: 3.5, duration: 5.5, left: '4%',  top: '83%', size: 4 },
  { delay: 2.0, duration: 9,   left: '87%', top: '72%', size: 5 },
] as const;

/* Professional SVG icons for trust badges */
const BADGE_SVG_ICONS = [
  /* Tratamiento personalizado — shield */
  <svg key="shield" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" aria-hidden="true">
    <path d="M12 2L4 6v6c0 5.5 3.5 10.7 8 12 4.5-1.3 8-6.5 8-12V6l-8-4z" stroke="#FFDB01" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M9 12l2 2 4-4" stroke="#FFDB01" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>,
  /* Equipo profesional — users */
  <svg key="users" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" aria-hidden="true">
    <circle cx="9" cy="7" r="3" stroke="#FFDB01" strokeWidth="1.7"/>
    <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="#FFDB01" strokeWidth="1.7" strokeLinecap="round"/>
    <circle cx="17" cy="7" r="2.5" stroke="#FFDB01" strokeWidth="1.5" opacity="0.7"/>
    <path d="M21 20c0-2.8-2-5-4.5-5.5" stroke="#FFDB01" strokeWidth="1.5" strokeLinecap="round" opacity="0.7"/>
  </svg>,
  /* Tecnología avanzada — zap */
  <svg key="zap" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" aria-hidden="true">
    <path d="M13 2L4.5 13.5H12L11 22l8.5-11.5H12L13 2z" stroke="#FFDB01" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>,
  /* Enfoque humano — heart */
  <svg key="heart" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" aria-hidden="true">
    <path d="M12 21C12 21 3 15 3 8.5A4.5 4.5 0 0112 6a4.5 4.5 0 019 2.5C21 15 12 21 12 21z" stroke="#FFDB01" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>,
];

export function Hero() {
  const handleServicesClick = () => {
    document.querySelector('#servicios')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-svh flex flex-col overflow-hidden bg-black">
      {/* Background image */}
      <Image
        src="/imgs/banner.png"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center z-0"
      />

      {/* Dark overlay */}
      <div
        className="absolute inset-0 z-[1]"
        style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.60) 60%, rgba(0,0,0,0.85) 100%)' }}
        aria-hidden="true"
      />

      {/* Yellow radial glow */}
      <div
        className="absolute inset-0 pointer-events-none z-[2]"
        style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 40%, rgba(255,219,1,0.08) 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      {/* Bokeh particles */}
      {PARTICLES.map((p, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-brand-gold pointer-events-none animate-float z-[3]"
          style={{
            left: p.left, top: p.top,
            width: `${p.size}px`, height: `${p.size}px`,
            animationDelay: `${p.delay}s`, animationDuration: `${p.duration}s`,
            filter: 'blur(1px)',
          }}
          aria-hidden="true"
        />
      ))}

      {/* Main content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-5 pt-28 pb-20">

        {/* Eyebrow badge */}
        <motion.div variants={fadeInUp} custom={0} initial="hidden" animate="visible" className="mb-7">
          <span
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-brand-gold/70 text-brand-gold text-sm font-semibold tracking-wider"
            style={{ background: 'rgba(0,0,0,0.35)', backdropFilter: 'blur(8px)' }}
          >
            ✦ Fisioterapia Premium en Puebla
          </span>
        </motion.div>

        {/* H1 */}
        <motion.h1
          variants={fadeInUp} custom={2} initial="hidden" animate="visible"
          className="font-bebas leading-[1.05] mb-7"
          style={{ fontSize: 'clamp(2.8rem, 9vw, 6rem)' }}
        >
          <span className="text-brand-white block">TU RECUPERACIÓN</span>
          <span className="text-brand-white block">ES NUESTRA</span>
          <span className="text-shimmer block">PRIORIDAD</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={fadeInUp} custom={4} initial="hidden" animate="visible"
          className="text-white/80 font-light text-lg max-w-lg mb-10 leading-relaxed"
        >
          Fisioterapia profesional, personalizada y con tecnología avanzada.
          Recupera tu movilidad, elimina el dolor y vuelve a ser tú.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={fadeInUp} custom={6} initial="hidden" animate="visible"
          className="flex flex-col sm:flex-row gap-4 mb-16 w-full sm:w-auto"
        >
          <a
            href={WHATSAPP_LINKS.valuation}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold px-7 py-4 rounded-lg font-bold text-base"
          >
            Agenda tu valoración →
          </a>
          <button
            onClick={handleServicesClick}
            className="px-7 py-4 rounded-lg font-bold text-base border border-brand-gold/70 text-brand-gold hover:bg-brand-gold hover:text-black transition-colors duration-200 cursor-pointer"
            style={{ background: 'rgba(0,0,0,0.35)', backdropFilter: 'blur(4px)' }}
          >
            Ver servicios ↓
          </button>
        </motion.div>

        {/* Trust badges strip with SVG icons */}
        <motion.div
          variants={fadeInUp} custom={8} initial="hidden" animate="visible"
          className="pt-8 w-full max-w-2xl"
          style={{ borderTop: '1px solid rgba(255,219,1,0.25)' }}
        >
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {TRUST_BADGES.map(({ text }, i) => (
              <div key={text} className="flex flex-col items-center gap-2.5">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: 'rgba(255,219,1,0.10)', border: '1px solid rgba(255,219,1,0.25)' }}
                >
                  {BADGE_SVG_ICONS[i]}
                </div>
                <span className="text-white/75 text-xs font-medium tracking-wide text-center leading-tight">
                  {text}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bounce arrow */}
      <div className="absolute bottom-8 left-1/2 animate-bounce-arrow pointer-events-none z-10" aria-hidden="true">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 5v14M5 12l7 7 7-7" stroke="#FFDB01" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </section>
  );
}
