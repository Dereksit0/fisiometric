'use client';

import { motion } from 'framer-motion';
import { PRICING_PLANS } from '@/lib/constants';
import { fadeInUp, scaleIn, VIEWPORT } from '@/lib/animations';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import type { PriceBadgeVariant } from '@/lib/constants';

const MINI_PARTICLES = [
  { left: '5%', top: '15%', size: 3, delay: 0.5 },
  { left: '92%', top: '30%', size: 4, delay: 1.2 },
  { left: '50%', top: '85%', size: 3, delay: 2.0 },
] as const;

const badgeStyles: Record<PriceBadgeVariant, string> = {
  default: 'bg-brand-dark-3 text-brand-gray border border-brand-dark-3',
  popular: 'bg-brand-gold text-brand-black border border-brand-gold',
  premium:
    'bg-transparent text-brand-gold border border-brand-gold/60',
};

const cardBorderStyles: Record<PriceBadgeVariant, string> = {
  default: 'border border-brand-gold/10',
  popular: 'border-2 border-brand-gold',
  premium: 'border border-brand-gold/40',
};

export function Pricing() {
  return (
    <SectionWrapper id="precios" background="dark-2" className="relative overflow-hidden">
      {/* Subtle particles */}
      {MINI_PARTICLES.map((p, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-brand-gold/30 pointer-events-none animate-float"
          style={{
            left: p.left,
            top: p.top,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDelay: `${p.delay}s`,
          }}
          aria-hidden="true"
        />
      ))}

      {/* Header */}
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
        className="text-center mb-4"
      >
        <p className="text-brand-gold text-xs font-semibold tracking-[0.3em] uppercase mb-4">
          Sesiones de recuperación
        </p>
        <h2
          className="font-bebas text-brand-white leading-tight mb-3"
          style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
        >
          DESCARGAS{' '}
          <span className="text-brand-gold">MUSCULARES</span>
        </h2>
        <p className="text-brand-gray max-w-lg mx-auto text-sm leading-relaxed">
          Sesiones de recuperación muscular profunda para deportistas y personas activas.
          También disponemos de masaje relajante y presoterapia.
        </p>
      </motion.div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 mb-8">
        {PRICING_PLANS.map((plan, index) => (
          <motion.div
            key={plan.id}
            variants={scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            style={{ transitionDelay: `${index * 0.1}s` }}
            className={`relative rounded-2xl p-8 flex flex-col ${cardBorderStyles[plan.badgeVariant]} ${
              plan.isPopular ? 'bg-brand-dark-3' : 'bg-brand-dark glass-card'
            } ${plan.isPopular ? 'md:-translate-y-2 md:scale-[1.03]' : ''}`}
          >
            {/* Badge */}
            <span
              className={`self-center md:self-start px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase mb-5 ${badgeStyles[plan.badgeVariant]}`}
            >
              {plan.badge}
            </span>

            {/* Price */}
            <div className="mb-6 text-center md:text-left">
              <span className="text-brand-gray text-sm">desde</span>
              <div className="flex items-baseline gap-1 mt-1 justify-center md:justify-start">
                <span className="font-bebas text-brand-gold" style={{ fontSize: '3rem' }}>
                  ${plan.price}
                </span>
                <span className="text-brand-gray text-sm">MXN</span>
              </div>
              <p className="font-bebas text-brand-white text-xl mt-1">{plan.name}</p>
            </div>

            {/* Features */}
            <ul className="flex-1 space-y-3 mb-8 w-full">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5 text-sm text-brand-gray justify-center md:justify-start">
                  <span className="text-brand-gold mt-0.5 flex-shrink-0">✓</span>
                  {feature}
                </li>
              ))}
            </ul>

            {/* CTA */}
            <a
              href={plan.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className={`py-3.5 rounded-lg font-semibold text-sm text-center transition-all duration-200 ${
                plan.isPopular
                  ? 'btn-gold'
                  : 'border border-brand-gold/60 text-brand-gold hover:bg-brand-gold hover:text-brand-black'
              }`}
            >
              {plan.ctaText}
            </a>
          </motion.div>
        ))}
      </div>

      {/* Footer note */}
      <motion.p
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
        className="text-center text-brand-gray text-sm mt-4"
      >
        💡 Usuarios de Isometric Gym pueden agendar sesiones de presoterapia directamente.
      </motion.p>
    </SectionWrapper>
  );
}
