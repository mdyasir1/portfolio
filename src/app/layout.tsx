import type { Metadata } from 'next';
import { Outfit, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import SmoothScroll from '@/components/SmoothScroll';
import ClickSpark from '@/components/reactbits/ClickSpark';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://mdyasir.me'),
  title: 'M Yasir Arafath | Software Developer (React, Next.js, TypeScript)',
  description:
    'M Yasir Arafath is a Software Developer with 3.6+ years of experience building enterprise SaaS platforms (Areeva, Areeva CWM), API developer tools (KERO), and scalable web applications with React.js, Next.js, TypeScript, and GSAP.',
  keywords: [
    'M Yasir Arafath',
    'Mohammad Yasir Arafath',
    'Yasir Arafath',
    'Senior Frontend Developer',
    'Software Developer',
    'React.js Developer',
    'Next.js Developer',
    'TypeScript Developer',
    'GSAP Developer',
    'Areeva AI',
    'Areeva CWM',
    'KERO API',
    'Valueleaf Ltd',
    'Trangla Innovations',
    'Hyderabad Frontend Developer',
    'Vijayawada Software Developer',
  ],
  icons: {
    icon: '/yasir.png',
    apple: '/yasir.png',
  },
  openGraph: {
    title: 'M Yasir Arafath | Software Developer',
    description:
      '3.6+ years building enterprise SaaS platforms, multi-portal systems, and interactive web applications using React, Next.js, TypeScript, and GSAP.',
    type: 'website',
    url: 'https://mdyasir.me/',
    images: [
      {
        url: '/yasir.png',
        width: 800,
        height: 800,
        alt: 'M Yasir Arafath - Software Developer',
      },
    ],
    siteName: 'M Yasir Arafath Portfolio',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'M Yasir Arafath | Software Developer',
    description:
      '3.6+ years shipping enterprise SaaS platforms and modern web applications with React, Next.js, TypeScript, and GSAP.',
    images: ['/yasir.png'],
    creator: '@mdyasirarafath',
  },
  robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  verification: {
    google: 'pYRrz1oqPOQS3jOVVcCXYz94t7sFAXvT6k5ZTJC5pNY',
  },
  alternates: {
    canonical: 'https://mdyasir.me',
  },
  other: {
    'theme-color': '#fafbfd',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#fafbfd] text-[#0f172a]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                '@context': 'https://schema.org',
                '@type': 'Person',
                name: 'M Yasir Arafath',
                alternateName: ['Mohammad Yasir Arafath', 'Yasir Arafath'],
                url: 'https://mdyasir.me',
                image: 'https://mdyasir.me/yasir.png',
                sameAs: [
                  'https://www.linkedin.com/in/mdyasirarafath/',
                  'https://github.com/mdyasir1',
                ],
                jobTitle: 'Software Developer',
                worksFor: {
                  '@type': 'Organization',
                  name: 'Valueleaf Ltd',
                },
                address: {
                  '@type': 'PostalAddress',
                  addressLocality: 'Vijayawada',
                  addressRegion: 'Andhra Pradesh',
                  addressCountry: 'IN',
                },
                knowsAbout: [
                  'React.js',
                  'Next.js',
                  'TypeScript',
                  'JavaScript',
                  'Tailwind CSS',
                  'GSAP',
                  'Framer Motion',
                  'React Bits',
                  'Internationalization (i18n)',
                  'JSON-LD',
                  'Answer Engine Optimization (AEO)',
                ],
                description:
                  'M Yasir Arafath is a Software Developer with 3.6+ years of experience building enterprise SaaS platforms and modern web applications with React.js, Next.js, TypeScript, and GSAP.',
                email: 'mdyasir4145@gmail.com',
                telephone: '+91 8500184145',
              },
              {
                '@context': 'https://schema.org',
                '@type': 'WebSite',
                name: 'M Yasir Arafath Portfolio',
                url: 'https://mdyasir.me',
                author: {
                  '@type': 'Person',
                  name: 'M Yasir Arafath',
                },
                inLanguage: 'en-US',
              },
            ]),
          }}
        />
        <SmoothScroll />
        <ClickSpark>{children}</ClickSpark>
      </body>
    </html>
  );
}
