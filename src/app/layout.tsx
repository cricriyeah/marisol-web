import type { Metadata, Viewport } from 'next';
import Script from 'next/script';

// Reparto de design-taste-frontend (plan en docs/plan-pagina.md):
// tipo service · hero split (con la ventana interactiva) · paleta propia del dueño (blanco y rosas) · tipo work-sans · nav-mega · close-photo · footer-dark
// ritmo dark-band · botones block · marca wordmark · momento word-highlight (#nosotros); picture-develops salió con el medidor el 2026-11-30

export const metadata: Metadata = {
  metadataBase: new URL('https://grupodecorativo.example'),
  title: 'Persianas y cortinas a medida en La Paz | Grupo Decorativo',
  description:
    'Persianas enrollables, Sheer Elegance, madera, aluminio, romanas y cortinas de tela en La Paz, B.C.S. Venta e instalación desde 2005. Cotiza por WhatsApp con una foto de tu ventana.',
  icons: { icon: '/favicon.svg' },
  openGraph: {
    type: 'website',
    title: 'Persianas y cortinas a medida en La Paz | Grupo Decorativo',
    description: 'Venta e instalación de persianas y cortinas en La Paz, B.C.S., desde 2005. Cotiza por WhatsApp con una foto de tu ventana.',
    images: ['/share.jpg'],
  },
  twitter: { card: 'summary_large_image' },
  other: { 'site-kind': 'other', 'page-type': 'service' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#ffffff',
};

// Paleta: start.mjs brand con los colores que pidió el dueño (blanco, magenta oscuro y rosas claros).
// La banda oscura y el pie van en magenta muy oscuro en vez del casi negro que propone el script.
const PALETA = `:root {
  --p-bg: #ffffff; --p-surface: #fbeaf0; --p-ink: #2a1a22; --p-muted: #6e6267;
  --p-accent: #8e1f58; --p-accent-ink: #ffffff; --p-action: #8e1f58; --p-action-ink: #ffffff;
  --p-inv-bg: #4a1030; --p-inv-surface: #5c1a3e; --p-inv-ink: #ffffff; --p-inv-muted: #e2bfcf;
  --p-inv-accent: #ffffff; --p-inv-accent-ink: #4a1030; --p-inv-action: #ffffff; --p-inv-action-ink: #4a1030;
  --font-display: "Work Sans", system-ui, sans-serif;
  --font-text: "Work Sans", system-ui, sans-serif;
  --display-weight: 400;
  --display-tracking: -0.025em;
  --display-tracking-xl: -0.035em;
  --rosa-claro: #f6d3df; --rosa-medio: #d9799f; --rosa-hilo: #f1c2d2;
}`;

// La entrada del hero y la guarda de los momentos, antes del primer pintado (motion.md, moments.md).
const ANTES = `document.documentElement.classList.add('m-enter','mo-js');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700);setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX" data-type="service" data-radius="soft" data-buttons="block" data-motion="" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Work+Sans:wght@400..600&family=Satisfy&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="/assets/system.css" />
        <link rel="stylesheet" href="/assets/ui/cards.css" />
        <link rel="stylesheet" href="/assets/motion/motion.css" />
        <link rel="stylesheet" href="/assets/backgrounds/backgrounds.css" />
        <link rel="stylesheet" href="/assets/layout/layout.css" />
        <link rel="stylesheet" href="/assets/icons/icon.css" />
        <style dangerouslySetInnerHTML={{ __html: PALETA }} />
        {/* ?v= cambia en cada edición de estas hojas para que el navegador no use una copia vieja */}
        <link rel="stylesheet" href="/sitio.css?v=20261201g" />
        <link rel="stylesheet" href="/interactivo.css?v=20261201g" />
        <script dangerouslySetInnerHTML={{ __html: ANTES }} />
        <link rel="modulepreload" href="/assets/moments/moments.js" />
        <link rel="modulepreload" href="/assets/moments/lib.js" />
      </head>
      <body>
        {children}
        {/* El kit corre después de que React hidrata, para que sus cambios al DOM no choquen con la hidratación. */}
        <Script type="module" src="/assets/system.js" strategy="afterInteractive" />
        <Script type="module" src="/assets/motion/motion.js" strategy="afterInteractive" />
        <Script type="module" src="/assets/layout/layout.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
