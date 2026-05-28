'use client';

import { motion } from 'framer-motion';
import { VALUE_PROPS } from '@/lib/constants';
import { fadeInUp, scaleIn, VIEWPORT } from '@/lib/animations';
import { SectionWrapper } from '@/components/ui/SectionWrapper';

export function ValueProp() {
  return (
    <SectionWrapper id="por-que" background="dark-2">
      {/* Header */}
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
        className="text-center mb-14"
      >
        <p className="text-brand-gold text-xs font-semibold tracking-[0.3em] uppercase mb-4">
          Por qué elegirnos
        </p>
        <h2
          className="font-bebas text-brand-white leading-tight"
          style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
        >
          RESULTADOS REALES,{' '}
          <span className="text-brand-gold">NO PROMESAS</span>
        </h2>
      </motion.div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {VALUE_PROPS.map((item, index) => (
          <motion.div
            key={item.number}
            variants={scaleIn}
            custom={index}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            transition={{ delay: index * 0.15 }}
            className="glass-card rounded-2xl p-8 text-center md:text-left"
          >
            <span className="font-bebas text-brand-gold text-5xl leading-none block mb-5">
              {item.number}
            </span>
            <h3 className="font-semibold text-brand-white text-lg mb-3">
              {item.title}
            </h3>
            <p className="text-brand-gray text-sm leading-relaxed">
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Quote */}
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
        className="text-center"
      >
        <blockquote className="inline-block max-w-xl">
          <span className="font-bebas text-brand-gold text-5xl leading-none">"</span>
          <p
            className="font-bebas text-brand-white/90 italic mt-1"
            style={{ fontSize: 'clamp(1.2rem, 3vw, 1.75rem)' }}
          >
            La constancia de hoy, es tu libertad de mañana.
          </p>
          <span className="font-bebas text-brand-gold text-5xl leading-none">"</span>
        </blockquote>
      </motion.div>
    </SectionWrapper>
  );
}
