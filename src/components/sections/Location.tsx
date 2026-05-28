'use client';

import { motion } from 'framer-motion';
import { BRAND, WHATSAPP_LINKS } from '@/lib/constants';
import { slideInLeft, slideInRight, fadeInUp, VIEWPORT } from '@/lib/animations';
import { SectionWrapper } from '@/components/ui/SectionWrapper';

const CONTACT_ITEMS = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-brand-gold flex-shrink-0 mt-0.5" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1112 6a2.5 2.5 0 010 5.5z" fill="currentColor" />
      </svg>
    ),
    label: 'Dirección',
    value: BRAND.address,
    href: BRAND.mapsUrl,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-brand-gold flex-shrink-0 mt-0.5" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.62 21 3 13.38 3 4c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.24 1.02l-2.21 2.2z" fill="currentColor" />
      </svg>
    ),
    label: 'Teléfono / WhatsApp',
    value: BRAND.phoneFormatted,
    href: WHATSAPP_LINKS.generic,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-brand-gold flex-shrink-0 mt-0.5" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" fill="currentColor" />
      </svg>
    ),
    label: 'Instagram',
    value: BRAND.instagram,
    href: BRAND.instagramUrl,
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-brand-gold flex-shrink-0 mt-0.5" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm.5 5v5.25l4.5 2.67-.75 1.23L11 13V7h1.5z" fill="currentColor" />
      </svg>
    ),
    label: 'Horario',
    value: BRAND.schedule,
    href: null,
  },
] as const;

export function Location() {
  return (
    <SectionWrapper id="contacto" background="dark">
      {/* Header */}
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT}
        className="text-center mb-14"
      >
        <p className="text-brand-gold text-xs font-semibold tracking-[0.3em] uppercase mb-4">
          Contacto
        </p>
        <h2
          className="font-bebas text-brand-white leading-tight"
          style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
        >
          ENCUÉNTRANOS
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Left: Contact info */}
        <motion.div
          variants={slideInLeft}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="space-y-6"
        >
          {CONTACT_ITEMS.map((item) => (
            <div key={item.label} className="flex gap-4">
              {item.icon}
              <div>
                <p className="text-brand-gray text-xs font-semibold tracking-wider uppercase mb-1">
                  {item.label}
                </p>
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-white text-sm leading-relaxed hover:text-brand-gold transition-colors duration-200"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="text-brand-white text-sm leading-relaxed">{item.value}</p>
                )}
              </div>
            </div>
          ))}

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <a
              href={BRAND.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold px-6 py-3.5 rounded-lg font-bold text-sm tracking-wide text-center"
            >
              ABRIR EN GOOGLE MAPS
            </a>
            <a
              href={WHATSAPP_LINKS.generic}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-lg font-bold text-sm tracking-wide text-center border border-brand-gold/60 text-brand-gold hover:bg-brand-gold hover:text-brand-black transition-colors duration-200"
            >
              ENVIAR WHATSAPP
            </a>
          </div>
        </motion.div>

        {/* Right: Map */}
        <motion.div
          variants={slideInRight}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          className="w-full h-72 lg:h-96 rounded-2xl overflow-hidden"
          style={{ border: '1px solid rgba(255,219,1,0.3)' }}
        >
          <iframe
            title="Ubicación Fisiometric en Puebla"
            src="https://maps.google.com/maps?q=19.0477636,-98.2578309&z=18&hl=es&output=embed"
            width="100%"
            height="100%"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            style={{ border: 'none', display: 'block' }}
            sandbox="allow-scripts allow-same-origin allow-popups"
          />
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
