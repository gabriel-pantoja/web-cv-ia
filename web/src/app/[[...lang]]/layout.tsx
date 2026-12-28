import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { colors } from '@/components/three/colors';
import { findResume, siteLocales } from '@/content/locales';
import { buildMetadata } from '@/lib/buildMetadata';
import { siteUrl } from '@/lib/siteUrl';
import '../globals.css';

const geistSans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' });
const geistMono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' });

// Só existem os idiomas da lista: /, /en e /es.
export const dynamicParams = false;

export function generateStaticParams() {
  return siteLocales.map(({ segment }) => ({ lang: segment ? [segment] : [] }));
}

export const viewport: Viewport = { themeColor: colors.background };

export async function generateMetadata({ params }: LayoutProps<'/[[...lang]]'>): Promise<Metadata> {
  return buildMetadata(findResume((await params).lang), siteUrl);
}

export default async function RootLayout({ children, params }: LayoutProps<'/[[...lang]]'>) {
  const { locale } = findResume((await params).lang);

  return (
    <html lang={locale} className={`${geistSans.variable} ${geistMono.variable}`}>
      {/* Extensões do navegador põem atributos no body antes de o React carregar. */}
      <body
        className="bg-background font-sans text-foreground antialiased"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
