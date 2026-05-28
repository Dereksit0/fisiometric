'use client';

import { motion } from 'framer-motion';
import { TESTIMONIALS, BRAND } from '@/lib/constants';
import { scaleIn, VIEWPORT } from '@/lib/animations';
import { SectionWrapper } from '@/components/ui/SectionWrapper';

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5 justify-center md:justify-start" aria-label={`${rating} estrellas`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          viewBox="0 0 16 16"
          className={`w-4 h-4 ${i < rating ? 'fill-brand-gold' : 'fill-brand-dark-3'}`}
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path d="M8 1l2.163 4.279 4.837.69-3.5 3.326.826 4.705L8 11.75 3.674 14 4.5 9.295 1 5.969l4.837-.69z" />
        </svg>
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <SectionWrapper background="dark-2">
      {/* Header */}
      <motion.div
        variants={scaleIn}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
        className="text-center mb-14"
      >
        <p className="text-brand-gold text-xs font-semibold tracking-[0.3em] uppercase mb-4">
          Testimonios
        </p>
        <h2
          className="font-bebas text-brand-white leading-tight"
          style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
        >
          LO QUE DICEN{' '}
          <span className="text-brand-gold">NUESTROS PACIENTES</span>
        </h2>
      </motion.div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {TESTIMONIALS.map((t, index) => (
          <motion.div
            key={t.author}
            variants={scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            style={{ transitionDelay: `${index * 0.15}s` }}
            className="glass-card rounded-2xl p-7 flex flex-col gap-5 items-center md:items-start text-center md:text-left"
          >
            {/* Rating */}
            <StarRating rating={t.rating} />

            {/* Quote text */}
            <blockquote className="text-brand-white/90 text-sm leading-relaxed flex-1">
              &ldquo;{t.text}&rdquo;
            </blockquote>

            {/* Author */}
            <div
              className="flex items-center gap-3 pt-4 w-full justify-center md:justify-start"
              style={{ borderTop: '1px solid rgba(255,219,1,0.1)' }}
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm text-brand-black flex-shrink-0"
                style={{ background: 'linear-gradient(135deg, #FFDB01, #FFE840)' }}
                aria-hidden="true"
              >
                {t.initials}
              </div>
              <div className="text-left">
                <p className="text-brand-white text-sm font-semibold">{t.author}</p>
                <p className="text-brand-gray text-xs">{t.service}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Social proof footnote */}
      <motion.p
        variants={scaleIn}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
        className="text-center text-brand-gray text-sm"
      >
        Comparte tu experiencia en nuestro Instagram{' '}
        <a
          href={BRAND.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-brand-gold hover:text-brand-gold-light transition-colors duration-200"
        >
          {BRAND.instagram}
        </a>
      </motion.p>
    </SectionWrapper>
  );
}
