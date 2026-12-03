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
  title: 'M Yasir Arafath | Software Developer, Frontend & UI Architect (React, Next.js, TypeScript)',
  description:
    'M Yasir Arafath is a Software Developer with 3.6+ years of experience building React.js, Next.js, TypeScript, Node.js, and GSAP web applications across Vijayawada, Guntur, Hyderabad, Machilipatnam, Nuzvid, Telangana, Andhra Pradesh, and Bangalore.',
  keywords: [
    'M Yasir Arafath',
    'Mohammad Yasir Arafath',
    'Mohammed Yasir Arafath',
    'Yasir Arafath',
    'Yasir M',
    'mdyasir.me',
    'Software Developer',
    'Frontend Developer',
    'Frontend Engineer',
    'UI Architect',
    'UI Engineer',
    'Full Stack Developer',
    'Backend Developer',
    'API Testing Engineer',
    'React.js Developer',
    'Next.js Developer',
    'TypeScript Developer',
    'JavaScript Developer',
    'HTML5 CSS3 Developer',
    'Tailwind CSS Developer',
    'Bootstrap Developer',
    'Material UI Developer',
    'Ant Design Developer',
    'shadcn/ui Developer',
    'SCSS SASS Developer',
    'Redux Developer',
    'TanStack Query Developer',
    'React Router Developer',
    'Node.js Developer',
    'Express.js Developer',
    'Python Developer',
    'Nodemailer Developer',
    'MySQL Prisma Developer',
    'REST API Integration',
    'Axios Developer',
    'GSAP Animation Developer',
    'Framer Motion Developer',
    'React Bits Developer',
    'Recharts Developer',
    'next-intl i18n Developer',
    'JSON-LD AEO SEO Developer',
    'Zoho Bookings Integration',
    'Docker Postman Figma Git GitHub Vercel Netlify',
    'Software Developer Vijayawada',
    'Frontend Developer Vijayawada',
    'React Developer Vijayawada',
    'Software Developer Guntur',
    'Frontend Developer Guntur',
    'Software Developer Hyderabad',
    'Frontend Developer Hyderabad',
    'React Next.js Developer Hyderabad',
    'Software Developer Telangana',
    'Software Developer Andhra Pradesh',
    'Software Developer Machilipatnam',
    'Software Developer Nuzvid',
    'RGUKT Nuzvid Software Developer',
    'Software Developer Bangalore',
    'Frontend Developer Bengaluru',
    'Valueleaf Ltd Software Developer',
    'Trangla Innovations Frontend Developer',
    'Areeva AI Developer',
    'Areeva CWM Developer',
    'KERO API Developer',
  ],
  icons: {
    icon: '/yasir.png',
    apple: '/yasir.png',
  },
  openGraph: {
    title: 'M Yasir Arafath | Software Developer & Frontend Engineer',
    description:
      'Software Developer with 3.6+ years of experience building enterprise SaaS platforms (Areeva, Areeva CWM), API developer tools (KERO), and React/Next.js web applications.',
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
    title: 'M Yasir Arafath | Software Developer (React, Next.js, TypeScript)',
    description:
      '3.6+ years building enterprise SaaS platforms, multi-portal dashboards, and modern web applications with React.js, Next.js, TypeScript, Node.js, and GSAP.',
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
    'geo.region': 'IN-AP',
    'geo.placename': 'Vijayawada, Hyderabad, Guntur, Bangalore',
  },
};

const allKnowsAbout = [
  'JavaScript',
  'TypeScript',
  'HTML5',
  'CSS3',
  'React.js',
  'Next.js',
  'React Router',
  'Redux',
  'TanStack Query',
  'Tailwind CSS',
  'Bootstrap',
  'Material UI (MUI)',
  'Ant Design',
  'shadcn/ui',
  'SCSS/SASS',
  'Node.js',
  'Express.js',
  'Python',
  'Nodemailer',
  'MySQL',
  'Prisma',
  'REST API Integration',
  'API Testing',
  'Axios',
  'GSAP',
  'Framer Motion',
  'React Bits',
  'Recharts',
  'React PDF',
  'PDFKit',
  'Internationalization (i18n)',
  'next-intl',
  'SEO',
  'Answer Engine Optimization (AEO)',
  'JSON-LD',
  'Web Accessibility',
  'Performance Optimization',
  'SSR',
  'SSG',
  'State Management',
  'Component-Based Development',
  'Drag and Drop Development',
  'UI Architecture',
  'Zoho Bookings',
  'Postman',
  'Figma',
  'Docker',
  'Vercel',
  'Netlify',
  'Git',
  'GitHub',
  'VS Code',
  'ESLint',
  'Prettier',
  'Husky',
];

const serviceLocations = [
  { '@type': 'City', name: 'Vijayawada' },
  { '@type': 'City', name: 'Guntur' },
  { '@type': 'City', name: 'Hyderabad' },
  { '@type': 'City', name: 'Machilipatnam' },
  { '@type': 'City', name: 'Nuzvid' },
  { '@type': 'City', name: 'Bangalore' },
  { '@type': 'State', name: 'Telangana' },
  { '@type': 'State', name: 'Andhra Pradesh' },
  { '@type': 'Country', name: 'India' },
];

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
                '@id': 'https://mdyasir.me/#person',
                name: 'M Yasir Arafath',
                alternateName: [
                  'Mohammad Yasir Arafath',
                  'Mohammed Yasir Arafath',
                  'Yasir Arafath',
                  'Yasir M',
                ],
                url: 'https://mdyasir.me',
                mainEntityOfPage: 'https://mdyasir.me',
                image: [
                  {
                    '@type': 'ImageObject',
                    url: 'https://mdyasir.me/yasir.png',
                    caption: 'M Yasir Arafath - Software Developer',
                  },
                  {
                    '@type': 'ImageObject',
                    url: 'https://mdyasir.me/y/mohammed-yasir-arafath-software-developer.png',
                    caption: 'Mohammed Yasir Arafath Software Developer',
                  },
                  {
                    '@type': 'ImageObject',
                    url: 'https://mdyasir.me/y/yasir-arafath-vijayawada-developer-1.jpg',
                    caption: 'Yasir Arafath Vijayawada Developer',
                  },
                  {
                    '@type': 'ImageObject',
                    url: 'https://mdyasir.me/y/mohammed-yasir-arafath-hyderabad-1.jpg',
                    caption: 'Mohammed Yasir Arafath Hyderabad Developer',
                  },
                  {
                    '@type': 'ImageObject',
                    url: 'https://mdyasir.me/y/yasir-arafath-software-engineer-1.jpg',
                    caption: 'Yasir Arafath Software Engineer',
                  },
                  {
                    '@type': 'ImageObject',
                    url: 'https://mdyasir.me/y/mohammed-yasir-arafath-vijayawada-1.jpg',
                    caption: 'Mohammed Yasir Arafath Vijayawada',
                  },
                  {
                    '@type': 'ImageObject',
                    url: 'https://mdyasir.me/y/yasir-m-software-developer-1.jpg',
                    caption: 'Yasir M Software Developer',
                  },
                  {
                    '@type': 'ImageObject',
                    url: 'https://mdyasir.me/y/mohammed-yasir-arafath-frontend-developer.jpg',
                    caption: 'Mohammed Yasir Arafath Frontend Developer',
                  },
                  {
                    '@type': 'ImageObject',
                    url: 'https://mdyasir.me/y/yasir-arafath-md-developer-1.jpg',
                    caption: 'Yasir Arafath MD Developer',
                  },
                  {
                    '@type': 'ImageObject',
                    url: 'https://mdyasir.me/y/mohammed-yasir-arafath-react-developer.jpg',
                    caption: 'Mohammed Yasir Arafath React Developer',
                  },
                  {
                    '@type': 'ImageObject',
                    url: 'https://mdyasir.me/y/yasir-arafath-hyderabad-software-engineer.jpg',
                    caption: 'Yasir Arafath Hyderabad Software Engineer',
                  },
                  {
                    '@type': 'ImageObject',
                    url: 'https://mdyasir.me/y/mohammed-yasir-arafath-profile.jpg',
                    caption: 'Mohammed Yasir Arafath Profile Photo',
                  },
                ],
                sameAs: [
                  'https://www.linkedin.com/in/mdyasirarafath/',
                  'https://github.com/mdyasir1',
                  'https://mdyasir.me',
                ],
                jobTitle: 'Software Developer',
                hasOccupation: [
                  {
                    '@type': 'Occupation',
                    name: 'Software Developer',
                    occupationLocation: serviceLocations,
                  },
                  {
                    '@type': 'Occupation',
                    name: 'Frontend Developer & UI Architect',
                    occupationLocation: serviceLocations,
                  },
                  {
                    '@type': 'Occupation',
                    name: 'React.js & Next.js Developer',
                    occupationLocation: serviceLocations,
                  },
                  {
                    '@type': 'Occupation',
                    name: 'Full Stack & Backend API Developer',
                    occupationLocation: serviceLocations,
                  },
                ],
                worksFor: {
                  '@type': 'Organization',
                  name: 'Valueleaf Ltd',
                },
                alumniOf: {
                  '@type': 'CollegeOrUniversity',
                  name: 'Rajiv Gandhi University of Knowledge & Technologies (RGUKT)',
                  address: {
                    '@type': 'PostalAddress',
                    addressLocality: 'Nuzvid',
                    addressRegion: 'Andhra Pradesh',
                    addressCountry: 'IN',
                  },
                },
                homeLocation: {
                  '@type': 'Place',
                  address: {
                    '@type': 'PostalAddress',
                    addressLocality: 'Vijayawada',
                    addressRegion: 'Andhra Pradesh',
                    addressCountry: 'IN',
                  },
                },
                workLocation: serviceLocations,
                knowsLanguage: ['English', 'Telugu', 'Hindi'],
                knowsAbout: allKnowsAbout,
                description:
                  'M Yasir Arafath is a Software Developer with 3.6+ years of experience building React.js, Next.js, TypeScript, JavaScript, Node.js, Express.js, MySQL, Prisma, Nodemailer, and GSAP web applications across Vijayawada, Guntur, Hyderabad, Machilipatnam, Nuzvid, Telangana, Andhra Pradesh, and Bangalore.',
                email: 'mdyasir4145@gmail.com',
                telephone: '+91 8500184145',
              },
              {
                '@context': 'https://schema.org',
                '@type': 'WebSite',
                '@id': 'https://mdyasir.me/#website',
                name: 'M Yasir Arafath Portfolio',
                url: 'https://mdyasir.me',
                author: { '@id': 'https://mdyasir.me/#person' },
                description:
                  'Official portfolio of M Yasir Arafath, Software Developer and Frontend UI Engineer specializing in React.js, Next.js, TypeScript, Node.js, REST APIs, i18n, SEO, AEO, and GSAP.',
                inLanguage: 'en-US',
              },
              {
                '@context': 'https://schema.org',
                '@type': 'ProfilePage',
                url: 'https://mdyasir.me',
                name: 'M Yasir Arafath | Software Developer & UI Architect',
                dateCreated: '2024-04-01',
                dateModified: '2026-12-03',
                mainEntity: { '@id': 'https://mdyasir.me/#person' },
              },
              {
                '@context': 'https://schema.org',
                '@type': 'ItemList',
                name: 'Production Projects by M Yasir Arafath',
                itemListElement: [
                  {
                    '@type': 'ListItem',
                    position: 1,
                    item: {
                      '@type': 'SoftwareApplication',
                      name: 'Areeva',
                      applicationCategory: 'BusinessApplication',
                      url: 'https://areeva.ai',
                      description:
                        'AI-powered recruitment and interview platform built with React.js, Tailwind CSS, Ant Design, REST APIs, Node.js, JSON-LD (AEO), and Zoho Bookings.',
                    },
                  },
                  {
                    '@type': 'ListItem',
                    position: 2,
                    item: {
                      '@type': 'SoftwareApplication',
                      name: 'Areeva CWM',
                      applicationCategory: 'BusinessApplication',
                      url: 'https://cwm.areeva.ai',
                      description:
                        'Enterprise contingent workforce management platform supporting Client, MSP, Vendor, Candidate, and Platform Admin portals using Next.js, React.js, TypeScript, Tailwind CSS, and next-intl.',
                    },
                  },
                  {
                    '@type': 'ListItem',
                    position: 3,
                    item: {
                      '@type': 'SoftwareApplication',
                      name: 'KERO',
                      applicationCategory: 'DeveloperApplication',
                      url: 'https://keroapi.com',
                      description:
                        'API development and testing platform built with React.js, Next.js, TypeScript, Tailwind CSS, Postman workflows, GSAP, and Framer Motion.',
                    },
                  },
                  {
                    '@type': 'ListItem',
                    position: 4,
                    item: {
                      '@type': 'WebApplication',
                      name: 'TheWayFinder Overseas',
                      description:
                        'Study abroad consultancy web platform built with Next.js, TypeScript, Tailwind CSS, and REST APIs.',
                    },
                  },
                  {
                    '@type': 'ListItem',
                    position: 5,
                    item: {
                      '@type': 'WebApplication',
                      name: 'Brobooke',
                      description:
                        'Social fitness platform built with Next.js, TypeScript, Tailwind CSS, shadcn/ui, and REST APIs.',
                    },
                  },
                  {
                    '@type': 'ListItem',
                    position: 6,
                    item: {
                      '@type': 'WebApplication',
                      name: 'Zaggle',
                      description:
                        'Hotel booking system built with React.js, TypeScript, Tailwind CSS, Figma specs, React Query, and REST APIs.',
                    },
                  },
                  {
                    '@type': 'ListItem',
                    position: 7,
                    item: {
                      '@type': 'WebApplication',
                      name: 'Truck Management System',
                      description:
                        'Fleet operations dashboard built with Next.js, TypeScript, Tailwind CSS, HTML5, and CSS3.',
                    },
                  },
                ],
              },
              {
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                mainEntity: [
                  {
                    '@type': 'Question',
                    name: 'Who is M Yasir Arafath?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'M Yasir Arafath (also known as Mohammad Yasir Arafath) is a Software Developer and Frontend UI Engineer with 3.6+ years of professional experience. He graduated with a B.Tech from RGUKT Nuzvid (2024) and has worked at Valueleaf Ltd (Nov 2025 - Jan 2027), KERO as a Freelance Frontend Developer (Oct 2025 - Present), and Trangla Innovations (Oct 2023 - Nov 2025).',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'What skills and technologies does M Yasir Arafath work with?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'M Yasir Arafath works across Frontend, UI Architecture, API Testing, and Backend Integration using JavaScript, TypeScript, HTML5, CSS3, React.js, Next.js (SSR/SSG), React Router, Redux, TanStack Query, Tailwind CSS, Bootstrap, Material UI (MUI), Ant Design, shadcn/ui, SCSS/SASS, Node.js, Express.js, Python, Nodemailer, MySQL, Prisma, Axios, REST API Integration, GSAP, Framer Motion, React Bits, Recharts, React PDF, PDFKit, next-intl (i18n), JSON-LD, SEO, AEO, Zoho Bookings, Postman, Figma, Docker, Git, GitHub, Vercel, Netlify, ESLint, Prettier, and Husky.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'Where does M Yasir Arafath work or offer software development services?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'M Yasir Arafath is based in Vijayawada and Hyderabad, India, and is available for full-time, contract, and freelance opportunities across Vijayawada, Guntur, Machilipatnam, Nuzvid, Andhra Pradesh, Hyderabad, Telangana, Bangalore (Bengaluru), and remote roles worldwide.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'What production projects has M Yasir Arafath built?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'He has contributed to 7 production web platforms: Areeva (areeva.ai) AI Recruitment Platform, Areeva CWM (cwm.areeva.ai) 5-portal Contingent Workforce Management platform, KERO (keroapi.com) API Development and Testing platform, TheWayFinder Overseas consultancy site, Brobooke social fitness platform, Zaggle hotel booking system, and a Truck Management System dashboard.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'Can M Yasir Arafath handle UI Architecture, Backend Integration, or API Testing?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'Yes. In addition to Frontend and UI Architecture with React.js, Next.js, TypeScript, Tailwind CSS, GSAP, and React Bits, he has hands-on experience in REST API integration, API testing and builder interfaces (KERO and Postman), and backend workflows using Node.js, Express.js, Python, Prisma, MySQL, and Nodemailer.',
                    },
                  },
                  {
                    '@type': 'Question',
                    name: 'How can I contact or hire M Yasir Arafath?',
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: 'You can contact M Yasir Arafath by email at mdyasir4145@gmail.com, by phone at +91 8500184145, on LinkedIn at linkedin.com/in/mdyasirarafath, on GitHub at github.com/mdyasir1, or via mdyasir.me.',
                    },
                  },
                ],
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
