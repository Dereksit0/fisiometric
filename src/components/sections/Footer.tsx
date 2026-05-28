import Image from 'next/image';
import { BRAND, FOOTER_LINKS, WHATSAPP_LINKS } from '@/lib/constants';

export function Footer() {
  return (
    <footer
      className="bg-brand-black"
      style={{ borderTop: '1px solid rgba(255,219,1,0.35)' }}
    >
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">

          {/* Col 1: Logo + tagline */}
          <div>
            <a
              href="/"
              className="inline-block mb-4"
              aria-label="Ir al inicio"
            >
              <Image
                src="/imgs/logo.png"
                alt="Fisiometric"
                width={160}
                height={48}
                className="h-10 w-auto object-contain"
              />
            </a>
            <p className="text-brand-gray text-sm leading-relaxed max-w-xs">
              Fisioterapia de alto impacto en Puebla. Recuperación personalizada con
              tecnología avanzada y un equipo comprometido con tu bienestar.
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <p className="text-brand-white text-xs font-semibold tracking-[0.25em] uppercase mb-5">
              Navegación
            </p>
            <nav>
              <ul className="space-y-2.5">
                {FOOTER_LINKS.map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="text-brand-gray text-sm hover:text-brand-gold transition-colors duration-200 flex items-center gap-2 group"
                    >
                      <span className="w-3 h-px bg-brand-gold/40 group-hover:bg-brand-gold group-hover:w-4 transition-all duration-200" />
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Col 3: Contact */}
          <div>
            <p className="text-brand-white text-xs font-semibold tracking-[0.25em] uppercase mb-5">
              Contacto
            </p>
            <ul className="space-y-3">
              <li className="text-brand-gray text-sm leading-relaxed">{BRAND.address}</li>
              <li>
                <a
                  href={WHATSAPP_LINKS.generic}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-gray text-sm hover:text-brand-gold transition-colors duration-200"
                >
                  📱 {BRAND.phoneFormatted}
                </a>
              </li>
              <li>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-gray text-sm hover:text-brand-gold transition-colors duration-200"
                >
                  📸 {BRAND.instagram}
                </a>
              </li>
              <li className="text-brand-gray text-sm">🕐 {BRAND.schedule}</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3"
          style={{ borderTop: '1px solid rgba(255,219,1,0.1)' }}
        >
          <p className="text-brand-gray/60 text-xs">
            © 2025 Fisiometric. Todos los derechos reservados.
          </p>
          <p className="text-brand-gray/40 text-xs">
            Puebla, México
          </p>
        </div>
      </div>
    </footer>
  );
}
