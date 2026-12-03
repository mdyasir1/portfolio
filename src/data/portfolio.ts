export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  type: 'Full-Time' | 'Freelance' | 'Internship';
  accentColor: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  company: string;
  category: 'Enterprise SaaS' | 'API & DevTools' | 'Web Platforms';
  domain?: string;
  url?: string;
  accentFrom: string;
  accentTo: string;
  badgeColor: string;
  summary: string;
  highlights: string[];
  stack: string[];
  glyph: 'ai-nodes' | 'multi-portal' | 'api-flow' | 'global-edu' | 'fitness-pulse' | 'booking-grid' | 'fleet-route';
}

export interface CapabilityGroup {
  id: string;
  title: string;
  subtitle: string;
  accent: string;
  bgTint: string;
  items: string[];
}

export const profile = {
  name: 'M Yasir Arafath',
  shortName: 'Yasir Arafath',
  initials: 'YA',
  role: 'Software Developer',
  experienceYears: '3.6+',
  tagline: 'Software & UI Developer',
  badgeHighlight: '3.6+ Years Experience',
  location: 'Vijayawada & Hyderabad, India',
  serviceAreas: [
    'Vijayawada',
    'Guntur',
    'Hyderabad',
    'Telangana',
    'Andhra Pradesh',
    'Machilipatnam',
    'Nuzvid',
    'Bangalore',
  ],
  email: 'mdyasir4145@gmail.com',
  phone: '+91 8500184145',
  linkedin: 'https://www.linkedin.com/in/mdyasirarafath/',
  github: 'https://github.com/mdyasir1',
  website: 'https://mdyasir.me',
  resumePath: '/resume.pdf',
};

export const heroMetrics = [
  { value: 3.6, decimals: 1, suffix: '+', label: 'YEARS EXPERIENCE', color: '#E11D48' },
  { value: 7, decimals: 0, suffix: '+', label: 'PRODUCTION APPS', color: '#7C3AED' },
  { value: 5, decimals: 0, suffix: '', label: 'ENTERPRISE PORTALS', color: '#0EA5E9' },
  { value: 20, decimals: 0, suffix: '%', label: 'REDUNDANCY REDUCED', color: '#10B981' },
];

export const techMarquee = [
  { name: 'React.js', color: '#0EA5E9' },
  { name: 'Next.js', color: '#0F172A' },
  { name: 'TypeScript', color: '#2563EB' },
  { name: 'JavaScript', color: '#D97706' },
  { name: 'Tailwind CSS', color: '#06B6D4' },
  { name: 'GSAP', color: '#16A34A' },
  { name: 'Framer Motion', color: '#9333EA' },
  { name: 'React Bits', color: '#E11D48' },
  { name: 'TanStack Query', color: '#EF4444' },
  { name: 'Redux', color: '#7C3AED' },
  { name: 'shadcn/ui', color: '#0F172A' },
  { name: 'Ant Design', color: '#2563EB' },
  { name: 'next-intl (i18n)', color: '#0D9488' },
  { name: 'JSON-LD / AEO', color: '#EA580C' },
  { name: 'Node.js', color: '#15803D' },
  { name: 'Nodemailer', color: '#E11D48' },
  { name: 'Prisma & MySQL', color: '#4F46E5' },
  { name: 'Figma', color: '#EC4899' },
];

export const experiences: ExperienceItem[] = [
  {
    id: 'valueleaf',
    company: 'Valueleaf Ltd',
    role: 'Software Developer',
    period: 'Nov 2025 - Jan 2027',
    location: 'Hyderabad (Remote)',
    type: 'Full-Time',
    accentColor: '#E11D48',
    summary:
      'Building and maintaining enterprise SaaS applications (Areeva and Areeva CWM) with React.js, Next.js, TypeScript, and JavaScript. Focused on reusable UI components, REST API integration, internationalization, and frontend performance.',
    highlights: [
      'Contributed to the development and maintenance of two enterprise SaaS platforms: Areeva and Areeva CWM.',
      'Developed frontend interfaces and integrated REST APIs across complex application workflows.',
      'Implemented internationalization (i18n) with next-intl to support multilingual interfaces.',
      'Added structured data using JSON-LD to support Answer Engine Optimization (AEO).',
      'Integrated Zoho Bookings for meeting scheduling workflows and built interactive animations using GSAP and React Bits.',
      'Improved existing codebases through debugging, code reviews, maintenance, and reusable component development.',
    ],
    stack: ['React.js', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'next-intl', 'JSON-LD', 'GSAP', 'React Bits'],
  },
  {
    id: 'kero-freelance',
    company: 'KERO (Freelance)',
    role: 'Frontend Developer',
    period: 'Oct 2025 - Present',
    location: 'Remote',
    type: 'Freelance',
    accentColor: '#7C3AED',
    summary:
      'Worked as a freelance Frontend Developer contributing to KERO (keroapi.com), an API development and testing platform where teams create, manage, and test APIs.',
    highlights: [
      'Built and refined user workflows for onboarding, workspace management, team invitations, and the API Builder.',
      'Contributed to API testing and documentation interfaces with a focus on usability and layout consistency.',
      'Implemented smooth UI interactions and transitions using GSAP and Framer Motion.',
    ],
    stack: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'REST APIs', 'Postman', 'GSAP', 'Framer Motion'],
  },
  {
    id: 'trangla-dev',
    company: 'Trangla Innovations',
    role: 'Frontend Developer',
    period: 'Apr 2024 - Nov 2025',
    location: 'Hyderabad (On site)',
    type: 'Full-Time',
    accentColor: '#0EA5E9',
    summary:
      'Developed and maintained production web applications across hotel booking, social fitness, and overseas education domains in close collaboration with design and backend teams.',
    highlights: [
      'Delivered frontend features across three product domains: hotel booking (Zaggle), social fitness (Brobooke), and overseas education (TheWayFinder Overseas).',
      'Translated Figma designs into responsive, production-ready interfaces.',
      'Built reusable components and integrated REST APIs across multiple application modules.',
      'Improved application performance, mobile responsiveness, and web accessibility.',
    ],
    stack: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'React Query', 'shadcn/ui', 'Figma', 'REST APIs'],
  },
  {
    id: 'trangla-intern',
    company: 'Trangla Innovations',
    role: 'Frontend Intern',
    period: 'Oct 2023 - Apr 2024',
    location: 'Hyderabad (On site)',
    type: 'Internship',
    accentColor: '#10B981',
    summary:
      'Contributed to web application dashboards, responsive layouts, and navigation workflows using Next.js, TypeScript, and Tailwind CSS, transitioning into a full-time Frontend Developer role.',
    highlights: [
      'Improved code reusability and maintainability across UI modules, reducing code redundancy by 20%.',
      'Contributed to the development of a Truck Management System dashboard.',
      'Built responsive UI components for core application workflows following design requirements.',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'HTML5', 'CSS3'],
  },
];

export const projects: ProjectItem[] = [
  {
    id: 'areeva',
    title: 'Areeva',
    subtitle: 'AI Recruitment & Interview Platform',
    period: 'Nov 2025 - Present',
    company: 'Valueleaf Ltd',
    category: 'Enterprise SaaS',
    domain: 'areeva.ai',
    url: 'https://areeva.ai',
    accentFrom: '#E11D48',
    accentTo: '#FB7185',
    badgeColor: '#FFF1F2',
    summary:
      'AI-powered recruitment and interview platform covering job workflows, candidate screening, interactive dashboards, structured data, and meeting scheduling.',
    highlights: [
      'Built and maintained recruitment and interview UI workflows integrated with REST APIs.',
      'Implemented JSON-LD structured data to support Answer Engine Optimization (AEO).',
      'Integrated Zoho Bookings for automated candidate and interview scheduling.',
      'Improved UI consistency, code quality, and interactive components using Ant Design and Tailwind CSS.',
    ],
    stack: ['React.js', 'JavaScript', 'Tailwind CSS', 'Ant Design', 'REST APIs', 'Node.js', 'JSON-LD'],
    glyph: 'ai-nodes',
  },
  {
    id: 'areeva-cwm',
    title: 'Areeva CWM',
    subtitle: 'Contingent Workforce Management Platform',
    period: 'May 2026 - Present',
    company: 'Valueleaf Ltd',
    category: 'Enterprise SaaS',
    domain: 'cwm.areeva.ai',
    url: 'https://cwm.areeva.ai',
    accentFrom: '#7C3AED',
    accentTo: '#6366F1',
    badgeColor: '#F5F3FF',
    summary:
      'Enterprise workforce management platform supporting five dedicated user portals: Client, MSP, Vendor, Candidate, and Platform Admin.',
    highlights: [
      'Developed multi-portal UI flows for Client, MSP, Vendor, Candidate, and Platform Admin users.',
      'Implemented multilingual support across interfaces using next-intl (i18n).',
      'Integrated REST APIs and resolved complex state and workflow issues across portals.',
    ],
    stack: ['Next.js', 'React.js', 'TypeScript', 'Tailwind CSS', 'next-intl', 'REST APIs'],
    glyph: 'multi-portal',
  },
  {
    id: 'kero',
    title: 'KERO',
    subtitle: 'API Development & Testing Platform',
    period: 'Oct 2025 - Present',
    company: 'Freelance',
    category: 'API & DevTools',
    domain: 'keroapi.com',
    url: 'https://keroapi.com',
    accentFrom: '#0EA5E9',
    accentTo: '#2563EB',
    badgeColor: '#F0F9FF',
    summary:
      'API development and testing platform that lets engineering teams create, organize, document, and test APIs in shared workspaces.',
    highlights: [
      'Developed onboarding, workspace management, team invitations, and API Builder interfaces.',
      'Contributed to API testing and documentation screens focused on clarity and usability.',
      'Added responsive UI animations using GSAP and Framer Motion.',
    ],
    stack: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Postman', 'GSAP', 'Framer Motion'],
    glyph: 'api-flow',
  },
  {
    id: 'thewayfinder',
    title: 'TheWayFinder Overseas',
    subtitle: 'Study Abroad Consultancy',
    period: 'Sep 2025 - Nov 2025',
    company: 'Trangla Innovations',
    category: 'Web Platforms',
    accentFrom: '#0D9488',
    accentTo: '#10B981',
    badgeColor: '#ECFDF5',
    summary:
      'Frontend application for an overseas education consultancy presenting academic programs, services, and student inquiry workflows.',
    highlights: [
      'Built responsive page layouts and reusable UI components in Next.js and TypeScript.',
      'Implemented contact and student inquiry forms connected to backend APIs.',
      'Improved accessibility, responsiveness, and page performance across devices.',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'REST APIs'],
    glyph: 'global-edu',
  },
  {
    id: 'brobooke',
    title: 'Brobooke',
    subtitle: 'Social Fitness Platform',
    period: 'Feb 2025 - Sep 2025',
    company: 'Trangla Innovations',
    category: 'Web Platforms',
    accentFrom: '#EA580C',
    accentTo: '#F59E0B',
    badgeColor: '#FFF7ED',
    summary:
      'Social fitness web platform where members share fitness posts, manage personal profiles, and track daily workout logs.',
    highlights: [
      'Built responsive UI components for community posts, user profiles, and workout logs.',
      'Developed authentication flows, personalized dashboards, and REST API integrations.',
      'Used shadcn/ui and Tailwind CSS to improve component reuse and rendering speed.',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'REST APIs'],
    glyph: 'fitness-pulse',
  },
  {
    id: 'zaggle',
    title: 'Zaggle',
    subtitle: 'Hotel Booking System',
    period: 'Apr 2024 - Feb 2025',
    company: 'Trangla Innovations',
    category: 'Web Platforms',
    accentFrom: '#EC4899',
    accentTo: '#E11D48',
    badgeColor: '#FDF2F8',
    summary:
      'User-facing hotel booking platform featuring search, multi-criteria filtering, reservation flows, and confirmation screens.',
    highlights: [
      'Implemented hotel search, filtering logic, booking flows, and confirmation views from Figma specs.',
      'Managed API fetching and caching with React Query for responsive search updates.',
      'Created reusable UI components to keep booking screens consistent.',
    ],
    stack: ['React.js', 'TypeScript', 'Tailwind CSS', 'Figma', 'REST APIs', 'React Query'],
    glyph: 'booking-grid',
  },
  {
    id: 'truck-management',
    title: 'Truck Management System',
    subtitle: 'Fleet Operations Dashboard',
    period: 'Oct 2023 - Apr 2024',
    company: 'Trangla Innovations',
    category: 'Web Platforms',
    accentFrom: '#4F46E5',
    accentTo: '#0EA5E9',
    badgeColor: '#EEF2FF',
    summary:
      'Operations dashboard built to help logistics teams manage vehicles, transport routes, and daily fleet tracking.',
    highlights: [
      'Built interactive dashboard elements and navigation workflows for vehicles and routes.',
      'Refactored shared UI components, reducing duplicate frontend code by 20%.',
      'Ensured responsive layouts and cross-browser compatibility.',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'HTML5', 'CSS3'],
    glyph: 'fleet-route',
  },
];

export const capabilityGroups: CapabilityGroup[] = [
  {
    id: 'frontend-core',
    title: 'Frontend Core & State',
    subtitle: 'Frameworks & Architecture',
    accent: '#E11D48',
    bgTint: 'rgba(225, 29, 72, 0.06)',
    items: [
      'JavaScript (ES6+)',
      'TypeScript',
      'HTML5',
      'CSS3',
      'React.js',
      'Next.js (SSR / SSG)',
      'React Router',
      'Redux',
      'TanStack Query',
      'State Management',
      'Component-Based Development',
    ],
  },
  {
    id: 'ui-motion',
    title: 'UI Systems & Animation',
    subtitle: 'Styling, SVG & Motion',
    accent: '#7C3AED',
    bgTint: 'rgba(124, 58, 237, 0.06)',
    items: [
      'Tailwind CSS',
      'Bootstrap',
      'Material UI (MUI)',
      'Ant Design',
      'shadcn/ui',
      'SCSS / SASS',
      'GSAP',
      'Framer Motion',
      'React Bits',
      'Recharts',
      'Drag and Drop Development',
    ],
  },
  {
    id: 'seo-i18n',
    title: 'Performance, SEO, AEO & i18n',
    subtitle: 'Search, Accessibility & Scale',
    accent: '#0EA5E9',
    bgTint: 'rgba(14, 165, 233, 0.06)',
    items: [
      'Internationalization (i18n)',
      'next-intl',
      'Answer Engine Optimization (AEO)',
      'JSON-LD Structured Data',
      'Technical SEO',
      'Web Accessibility',
      'Performance Optimization',
      'Responsive Web Design',
    ],
  },
  {
    id: 'backend-tooling',
    title: 'Backend, APIs & Dev Tools',
    subtitle: 'Integration, Testing & Workflow',
    accent: '#10B981',
    bgTint: 'rgba(16, 185, 129, 0.06)',
    items: [
      'Node.js',
      'Express.js',
      'Python',
      'REST API Integration',
      'Axios',
      'Nodemailer',
      'MySQL',
      'Prisma',
      'Postman',
      'API Testing',
      'React PDF / PDFKit',
      'Zoho Bookings',
      'Docker',
      'Git & GitHub',
      'VS Code & Figma',
      'Vercel & Netlify',
      'ESLint, Prettier & Husky',
    ],
  },
];

export const education = {
  degree: 'B.Tech in Electrical & Electronics Engineering',
  institution: 'Rajiv Gandhi University of Knowledge & Technologies (RGUKT)',
  location: 'Nuzvid, Andhra Pradesh',
  period: '2020 - 2024',
};

export const achievements = [
  'Worked on 5+ production web applications across enterprise SaaS, API tooling, travel, fitness, and logistics.',
  'Built reusable React component systems that reduced frontend code redundancy by 20%.',
  'Active GitHub contributor maintaining clean TypeScript, linting, and code review practices.',
];
