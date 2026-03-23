import type { Metadata } from 'next';
import '@/styles/globals.css';
import Script from 'next/script';
import { ThemeProvider } from '@/components/ThemeProvider';
import { Cursor } from '@/components/Cursor';
import { BlobCanvas } from '@/components/BlobCanvas';
import { Navbar } from '@/components/Navbar';
import { MenuOverlay } from '@/components/MenuOverlay';

export const metadata: Metadata = {
  title: 'Cédric Mangen — Portfolio',
  description: 'UX/UI designer & Front-end developer',
  icons: { icon: '/assets/Crop Circle Design.png' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Josefin+Sans:wght@400;600;700&family=Syne:wght@400;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;1,9..40,300&family=Caveat:wght@400;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-89HQ3C7H5V"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-89HQ3C7H5V');
          `}
        </Script>
        <ThemeProvider>
          <div className="bg-accents" aria-hidden="true" />
          <Cursor />
          <BlobCanvas />
          <div className="grain" aria-hidden="true" />
          <Navbar />
          <MenuOverlay />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
