import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppBot } from '@/components/layout/WhatsAppBot';
import { use } from 'react';

export const metadata: Metadata = {
  metadataBase: new URL('https://varnadhaara.com'),
  title: 'Varnadhaara Health Organization | Best Geriatric Care & Holistic Therapy in Kakinada',
  description: 'Led by Seva Ratna awardee Dr. Nandika Mahalakshmi Kumar, VHO integrates modern medicine with ancient holistic wisdom. Expert geriatric care, Reiki, psychotherapy, and Bach Flower therapy in Kakinada, East Godavari, Andhra Pradesh.',
  keywords: 'Geriatric care Kakinada, Home nursing services East Godavari, Reiki healing Andhra Pradesh, Psychotherapy Kakinada, Dr. Nandika Mahalakshmi Kumar, Holistic wellness center, Bach Flower therapy India, VHO Kakinada, psychological consultancy Kakinada',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Varnadhaara Health Organization | Holistic & Geriatric Excellence',
    description: 'Transforming lives through compassionate care and ancient healing wisdom in Kakinada.',
    url: 'https://varnadhaara.com',
    siteName: 'Varnadhaara Health Organization',
    locale: 'en_IN',
    type: 'website',
    images: [{ url: '/icon.png', width: 400, height: 350, alt: 'Varnadhaara Health Organization' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Varnadhaara Health Organization | Holistic & Geriatric Care in Kakinada',
    description: 'Expert geriatric care, home nursing, Reiki, psychotherapy, and holistic wellness in Kakinada.',
    images: ['/icon.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.png', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-icon.png', type: 'image/png' },
    ],
  },
};

export default function RootLayout(props: {
  children: React.ReactNode;
  params: Promise<any>;
}) {
  const children = props.children;
  // Explicitly unwrap params to avoid Next.js 15 enumeration warnings
  use(props.params);

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Playfair+Display:wght@700;900&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background text-foreground flex flex-col min-h-screen">
        {children}
        <Footer />
        <WhatsAppBot />
        <Toaster />
      </body>
    </html>
  );
}