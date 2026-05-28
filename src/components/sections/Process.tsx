'use client';

import { motion } from 'framer-motion';
import { PROCESS_STEPS } from '@/lib/constants';
import { fadeInUp, VIEWPORT } from '@/lib/animations';
import { SectionWrapper } from '@/components/ui/SectionWrapper';

export function Process() {
  return (
    <SectionWrapper background="dark">
      {/* Header */}
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
        className="text-center mb-16"
      >
        <p className="text-brand-gold text-xs font-semibold tracking-[0.3em] uppercase mb-4">
          Cómo funciona
        </p>
        <h2
          className="font-bebas text-brand-white leading-tight"
          style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
        >
          TU CAMINO A LA{' '}
          <span className="text-brand-gold">RECUPERACIÓN</span>
        </h2>
      </motion.div>

      {/* Timeline */}
      <div className="relative">
        {/* Horizontal connector — desktop only */}
        <div
          className="hidden lg:block absolute top-[1.75rem] left-[calc(12.5%+1.5rem)] right-[calc(12.5%+1.5rem)] h-px"
          style={{
            background:
              'linear-gradient(to right, transparent, rgba(255,219,1,0.5) 20%, rgba(255,219,1,0.5) 80%, transparent)',
          }}
          aria-hidden="true"
        />

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 lg:gap-6">
          {PROCESS_STEPS.map((step, index) => (
            <motion.div
              key={step.number}
              variants={fadeInUp}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT}
              className="relative flex lg:flex-col gap-5 lg:gap-0 items-start lg:items-center lg:text-center"
            >
              {/* Vertical connector — mobile only */}
              {index < PROCESS_STEPS.length - 1 && (
                <div
                  className="lg:hidden absolute left-[1.375rem] top-12 bottom-[-2.5rem] w-px"
                  style={{ background: 'rgba(255,219,1,0.3)' }}
                  aria-hidden="true"
                />
              )}

              {/* Step circle */}
              <div className="flex-shrink-0 relative z-10">
                <div
                  className="w-11 h-11 rounded-full border-2 border-brand-gold flex items-center justify-center font-bebas text-brand-gold text-lg"
                  style={{ background: '#000000' }}
                >
                  {step.number}
                </div>
              </div>

              {/* Content */}
              <div className="lg:mt-7">
                <h3 className="font-semibold text-brand-white text-base mb-2 leading-snug">
                  {step.title}
                </h3>
                <p className="text-brand-gray text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
