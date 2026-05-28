'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_LINKS, WHATSAPP_LINKS, BRAND } from '@/lib/constants';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  /* Scroll detection */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Lock body scroll when menu is open */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    }, 300);
  };

  return (
    <>
      {/* ── Top bar ── */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled || menuOpen ? 'rgba(0,0,0,0.95)' : 'transparent',
          backdropFilter: scrolled || menuOpen ? 'blur(16px)' : 'none',
          WebkitBackdropFilter: scrolled || menuOpen ? 'blur(16px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,219,1,0.12)' : '1px solid transparent',
        }}
      >
        <div className="max-w-7xl mx-auto px-5 lg:px-8 h-16 flex items-center justify-between">

          {/* Logo */}
          <button
            onClick={() => { setMenuOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="flex items-center cursor-pointer bg-transparent border-none p-0 h-10"
            aria-label="Ir al inicio"
          >
            <Image
              src="/imgs/logo.png"
              alt="Fisiometric"
              width={180}
              height={48}
              className="h-12 w-auto object-contain"
              priority
            />
          </button>

          {/* Desktop nav links */}
          <div className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map(({ label, href }) => (
              <button
                key={href}
                onClick={() => handleNavClick(href)}
                className="text-sm text-white/75 hover:text-brand-gold transition-colors duration-200 font-medium cursor-pointer bg-transparent border-none p-0"
              >
                {label.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Desktop CTA */}
          <a
            href={WHATSAPP_LINKS.generic}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:inline-flex btn-gold px-5 py-2.5 rounded-lg text-sm font-bold"
          >
            AGENDA TU CITA
          </a>

          {/* Hamburger — mobile only */}
          <button
            className="lg:hidden relative flex items-center justify-center w-11 h-11 rounded-lg transition-colors duration-200"
            style={{ background: menuOpen ? 'rgba(255,219,1,0.08)' : 'transparent' }}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
          >
            <span className="sr-only">{menuOpen ? 'Cerrar' : 'Menú'}</span>
            <span
              className="block w-5 h-px bg-white transition-all duration-300 origin-center absolute"
              style={{
                transform: menuOpen ? 'rotate(45deg) translateY(0)' : 'translateY(-5px)',
              }}
            />
            <span
              className="block w-5 h-px bg-white transition-all duration-300 absolute"
              style={{ opacity: menuOpen ? 0 : 1, transform: menuOpen ? 'scaleX(0)' : 'scaleX(1)' }}
            />
            <span
              className="block w-5 h-px bg-white transition-all duration-300 origin-center absolute"
              style={{
                transform: menuOpen ? 'rotate(-45deg) translateY(0)' : 'translateY(5px)',
              }}
            />
          </button>
        </div>
      </nav>

      {/* ── Mobile menu overlay — slides in from right ── */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-40 lg:hidden"
              style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
              onClick={() => setMenuOpen(false)}
              aria-hidden="true"
            />

            {/* Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-0 right-0 bottom-0 z-50 flex flex-col lg:hidden w-full max-w-sm"
              style={{ background: '#080808', boxShadow: '-4px 0 60px rgba(0,0,0,0.8)' }}
            >
              {/* Ambient gold glow */}
              <div
                className="absolute top-0 right-0 w-72 h-72 pointer-events-none"
                style={{
                  background: 'radial-gradient(ellipse at top right, rgba(255,219,1,0.07) 0%, transparent 65%)',
                }}
                aria-hidden="true"
              />

              {/* Header: logo + close */}
              <div
                className="flex items-center justify-between px-7 h-16 flex-shrink-0"
                style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
              >
                <Image
                  src="/imgs/logo.png"
                  alt="Fisiometric"
                  width={140}
                  height={36}
                  className="h-9 w-auto object-contain"
                />
                <button
                  onClick={() => setMenuOpen(false)}
                  className="w-9 h-9 flex items-center justify-center rounded-full border border-white/10 hover:border-brand-gold/50 hover:bg-brand-gold/5 transition-all duration-200 cursor-pointer bg-transparent"
                  aria-label="Cerrar menú"
                >
                  <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <line x1="1" y1="1" x2="12" y2="12" stroke="#FFDB01" strokeWidth="1.5" strokeLinecap="round" />
                    <line x1="12" y1="1" x2="1" y2="12" stroke="#FFDB01" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </button>
              </div>

              {/* Nav links */}
              <nav className="flex-1 flex flex-col justify-center px-7 overflow-y-auto">
                {NAV_LINKS.map(({ label, href }, i) => (
                  <motion.button
                    key={href}
                    initial={{ opacity: 0, x: 32 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.12 + i * 0.07, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    onClick={() => handleNavClick(href)}
                    className="group flex items-center justify-between w-full py-5 text-left cursor-pointer bg-transparent border-none"
                    style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className="text-brand-gold/40 group-hover:text-brand-gold/70 transition-colors duration-200 flex-shrink-0"
                        style={{ fontFamily: 'monospace', fontSize: '11px', letterSpacing: '0.08em' }}
                      >
                        0{i + 1}
                      </span>
                      <span
                        className="font-bebas text-white/90 group-hover:text-brand-gold transition-colors duration-200"
                        style={{ fontSize: 'clamp(1.6rem, 6vw, 2.25rem)', lineHeight: 1 }}
                      >
                        {label.toUpperCase()}
                      </span>
                    </div>
                    <span
                      className="text-brand-gold opacity-0 group-hover:opacity-100 transition-all duration-200 text-lg translate-x-0 group-hover:translate-x-1"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </motion.button>
                ))}
              </nav>

              {/* Bottom section */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="px-7 pb-8 pt-5 flex-shrink-0"
                style={{ borderTop: '1px solid rgba(255,219,1,0.12)' }}
              >
                <a
                  href={WHATSAPP_LINKS.generic}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="btn-gold w-full py-3.5 rounded-xl font-bold text-sm text-center block tracking-wider uppercase mb-4"
                >
                  Agenda tu cita
                </a>
                <div className="flex items-center justify-between">
                  <span className="text-brand-gray text-xs">{BRAND.phoneFormatted}</span>
                  <a
                    href={BRAND.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMenuOpen(false)}
                    className="text-brand-gray text-xs hover:text-brand-gold transition-colors duration-200"
                  >
                    {BRAND.instagram}
                  </a>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
