import type { Metadata } from 'next';
import { Bebas_Neue, Inter } from 'next/font/google';
import './globals.css';

const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas-neue',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter-var',
  display: 'swap',
});

export const metadata: Metadata = {
  icons: {
    icon: '/imgs/favicon.png',
    apple: '/imgs/favicon.png',
  },
  title: 'Fisiometric | Fisioterapia y Rehabilitación en Puebla',
  description:
    'Clínica de fisioterapia en Puebla especializada en rehabilitación deportiva, geriátrica, traumatológica y funcional. Agenda tu valoración: 222 446 2597.',
  keywords:
    'fisioterapia puebla, rehabilitación puebla, fisioterapeuta deportivo puebla, traumatología ortopedia puebla, descargas musculares puebla',
  openGraph: {
    title: 'Fisiometric — Tu Recuperación Es Nuestra Prioridad',
    description:
      'Fisioterapia premium en Puebla. Deportiva, Geriátrica, Traumatología, Funcional.',
    url: 'https://fisiometric.mx',
    siteName: 'Fisiometric',
    locale: 'es_MX',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es-MX"
      className={`${bebasNeue.variable} ${inter.variable} h-full`}
    >
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
