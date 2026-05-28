export const BRAND = {
  name: 'Fisiometric',
  tagline: 'Tu Recuperación Es Nuestra Prioridad',
  description: 'Fisioterapia de alto impacto en Puebla',
  phone: '2224462597',
  phoneFormatted: '222 446 2597',
  whatsappBase: 'https://wa.me/522224462597',
  address: 'Camino Real a Cholula, enfrente de UMAD, Puebla, Pue.',
  instagram: '@fisiometric_c',
  instagramUrl: 'https://instagram.com/fisiometric_c',
  schedule: 'Lunes – Sábado: 8:00 am – 8:00 pm',
  mapsUrl: 'https://maps.google.com/?q=Camino+Real+a+Cholula+frente+UMAD+Puebla',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Camino+Real+a+Cholula+San+Andres+Cholula+Puebla&output=embed',
} as const;

export const WHATSAPP_LINKS = {
  generic: `${BRAND.whatsappBase}?text=Hola%2C%20quiero%20m%C3%A1s%20informaci%C3%B3n`,
  valuation: `${BRAND.whatsappBase}?text=Hola%2C%20quiero%20agendar%20mi%20valoraci%C3%B3n%20gratuita`,
  recoveryExpress: `${BRAND.whatsappBase}?text=Hola%2C%20quiero%20agendar%20mi%20sesi%C3%B3n%20Recovery%20Express`,
  recoveryFocus: `${BRAND.whatsappBase}?text=Hola%2C%20quiero%20agendar%20mi%20sesi%C3%B3n%20Recovery%20Focus`,
  recoveryElite: `${BRAND.whatsappBase}?text=Hola%2C%20quiero%20agendar%20mi%20sesi%C3%B3n%20Recovery%20Elite`,
  services: `${BRAND.whatsappBase}?text=Hola%2C%20no%20s%C3%A9%20qu%C3%A9%20servicio%20necesito%2C%20%C2%BFpueden%20orientarme%3F`,
} as const;

export const NAV_LINKS = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Precios', href: '#precios' },
  { label: 'Por qué elegirnos', href: '#por-que' },
  { label: 'Contacto', href: '#contacto' },
] as const;

export const TRUST_BADGES = [
  { icon: '🛡', text: 'Tratamiento personalizado' },
  { icon: '📈', text: 'Equipo profesional' },
  { icon: '⚡', text: 'Tecnología avanzada' },
  { icon: '🤝', text: 'Enfoque humano' },
] as const;

export const VALUE_PROPS = [
  {
    number: '01',
    title: 'Menos dolor + movilidad',
    description:
      'Protocolos clínicos avanzados que reducen el dolor desde la primera sesión y devuelven el rango de movimiento de forma progresiva.',
  },
  {
    number: '02',
    title: 'Menos lesiones + rendimiento',
    description:
      'Evaluación biomecánica para corregir patrones de movimiento, prevenir recaídas y llevar tu rendimiento al siguiente nivel.',
  },
  {
    number: '03',
    title: 'Mejor recuperación + vida',
    description:
      'Seguimiento continuo y personalizado para que cada sesión sea un paso concreto hacia tu mejor versión y bienestar duradero.',
  },
] as const;

export const SERVICES = [
  {
    id: 'deportiva',
    name: 'Fisioterapia Deportiva',
    description:
      'Prevención, recuperación y optimización del rendimiento para atletas y personas activas. Evaluación funcional + plan personalizado.',
  },
  {
    id: 'geriatrica',
    name: 'Fisioterapia Geriátrica',
    description:
      'Mejora la movilidad, equilibrio y calidad de vida en adultos mayores. Enfoque seguro, progresivo y con calidez humana.',
  },
  {
    id: 'traumatologia',
    name: 'Traumatología y Ortopedia',
    description:
      'Tratamiento de lesiones musculares, óseas y articulares. Artritis, tendinitis, fracturas, esguinces y más.',
  },
  {
    id: 'funcional',
    name: 'Planificación de Entrenamiento Funcional',
    description:
      'Diseño de planes de entrenamiento basados en tu evaluación. Recupera fuerza, movilidad y funcionalidad.',
  },
  {
    id: 'quirurgica',
    name: 'Rehabilitación Post-Quirúrgica',
    description:
      'Recuperación segura y progresiva después de cirugías. Protocolos especializados para cada tipo de intervención.',
  },
  {
    id: 'dolor',
    name: 'Control del Dolor',
    description:
      'Técnicas avanzadas de terapia manual, electroterapia y ejercicio terapéutico para el alivio del dolor crónico y agudo.',
  },
] as const;

export type PriceBadgeVariant = 'default' | 'popular' | 'premium';

export const PRICING_PLANS = [
  {
    id: 'express',
    name: 'Recovery Express',
    badge: 'ACCESO',
    badgeVariant: 'default' as PriceBadgeVariant,
    price: 450,
    isPopular: false,
    features: ['Descarga muscular básica', 'Zona focalizada', '40 min aprox.'],
    ctaText: 'Agendar →',
    whatsappLink: WHATSAPP_LINKS.recoveryExpress,
  },
  {
    id: 'focus',
    name: 'Recovery Focus',
    badge: 'MÁS POPULAR',
    badgeVariant: 'popular' as PriceBadgeVariant,
    price: 550,
    isPopular: true,
    features: [
      'Descarga muscular completa',
      '2 zonas',
      'Stretching incluido',
      '60 min aprox.',
    ],
    ctaText: 'Agendar →',
    whatsappLink: WHATSAPP_LINKS.recoveryFocus,
  },
  {
    id: 'elite',
    name: 'Recovery Elite',
    badge: 'PREMIUM',
    badgeVariant: 'premium' as PriceBadgeVariant,
    price: 750,
    isPopular: false,
    features: [
      'Descarga muscular total',
      'Cuerpo completo',
      'Presoterapia incluida',
      '90 min aprox.',
    ],
    ctaText: 'Agendar →',
    whatsappLink: WHATSAPP_LINKS.recoveryElite,
  },
] as const;

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Valoración inicial',
    description:
      'Evaluamos tu condición física, historial y objetivos para diseñar tu plan de tratamiento personalizado.',
  },
  {
    number: '02',
    title: 'Diagnóstico personalizado',
    description:
      'Identificamos el origen del problema, no solo el síntoma, para atacar la causa raíz.',
  },
  {
    number: '03',
    title: 'Plan de tratamiento',
    description:
      'Sesiones estructuradas con técnicas avanzadas y seguimiento continuo de tu evolución.',
  },
  {
    number: '04',
    title: 'Recuperación y alta',
    description:
      'Alcanzas tus objetivos y te damos las herramientas para mantenerte bien a largo plazo.',
  },
] as const;

export const TESTIMONIALS = [
  {
    text: 'Llegué sin poder caminar bien después de mi operación de rodilla. En 2 meses de rehabilitación con Fisiometric recuperé mi movilidad completa. ¡100% recomendados!',
    author: 'María G.',
    service: 'Rehabilitación post-quirúrgica',
    initials: 'MG',
    rating: 5,
  },
  {
    text: 'Como deportista necesitaba volver a entrenar rápido después de mi lesión. El equipo diseñó un plan específico para mí y superé mis tiempos anteriores.',
    author: 'Carlos R.',
    service: 'Fisioterapia deportiva',
    initials: 'CR',
    rating: 5,
  },
  {
    text: 'Mi mamá de 72 años mejoró increíblemente su equilibrio y ya no tiene dolores crónicos de rodilla. El trato fue excepcional en todo momento.',
    author: 'Ana L.',
    service: 'Fisioterapia geriátrica',
    initials: 'AL',
    rating: 5,
  },
] as const;

export const FOOTER_LINKS = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Precios', href: '#precios' },
  { label: 'Contacto', href: '#contacto' },
  { label: 'Instagram', href: BRAND.instagramUrl },
] as const;
