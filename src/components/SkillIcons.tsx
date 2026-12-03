import React from 'react';

interface SkillIconProps {
  name: string;
  className?: string;
}

export function SkillIcon({ name, className = 'w-4 h-4' }: SkillIconProps) {
  const key = name.toLowerCase();

  if (key.includes('react.js') || key === 'react') {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="2.1" fill="#0EA5E9" />
        <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#0EA5E9" strokeWidth="1.6" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" stroke="#0EA5E9" strokeWidth="1.6" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" stroke="#0EA5E9" strokeWidth="1.6" />
      </svg>
    );
  }

  if (key.includes('react router')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <circle cx="6.5" cy="17.5" r="2.5" fill="#F44250" />
        <circle cx="17.5" cy="17.5" r="2.5" fill="#0F172A" />
        <circle cx="12" cy="6.5" r="2.5" fill="#F44250" />
        <path d="M12 9v4l-5.5 4.5M12 13l5.5 4.5" stroke="#0F172A" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  }

  if (key.includes('react bits')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="8" height="8" rx="2" fill="#E11D48" />
        <rect x="13" y="3" width="8" height="8" rx="4" fill="#7C3AED" />
        <rect x="3" y="13" width="8" height="8" rx="4" fill="#0EA5E9" />
        <rect x="13" y="13" width="8" height="8" rx="2" fill="#10B981" />
      </svg>
    );
  }

  if (key.includes('next.js')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" fill="#0F172A" />
        <path d="M8.5 16.5V8l8.5 10.5M15.5 8v5.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (key.includes('next-intl') || key.includes('i18n')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9.5" stroke="#0D9488" strokeWidth="1.8" />
        <ellipse cx="12" cy="12" rx="4.2" ry="9.5" stroke="#0D9488" strokeWidth="1.5" />
        <path d="M3 12h18M4.5 7.5h15M4.5 16.5h15" stroke="#0D9488" strokeWidth="1.4" />
      </svg>
    );
  }

  if (key.includes('typescript')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <rect x="2" y="2" width="20" height="20" rx="4" fill="#3178C6" />
        <path d="M6.5 11.5h5M9 11.5V18" stroke="#FFF" strokeWidth="1.9" strokeLinecap="round" />
        <path d="M17.5 12.2c-.6-.5-1.4-.7-2.2-.7-1.2 0-2 .6-2 1.5 0 2 4.3 1.2 4.3 3.4 0 1-.9 1.6-2.2 1.6-1 0-1.8-.3-2.4-.8" stroke="#FFF" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  }

  if (key.includes('javascript')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <rect x="2" y="2" width="20" height="20" rx="4" fill="#F7DF1E" />
        <path d="M10.5 11v5.5c0 1.2-.7 1.8-1.7 1.8-.8 0-1.3-.4-1.7-.9" stroke="#0F172A" strokeWidth="1.9" strokeLinecap="round" />
        <path d="M18 12.2c-.5-.5-1.2-.7-1.9-.7-1.1 0-1.8.5-1.8 1.4 0 1.9 4 1.1 4 3.3 0 1-.9 1.6-2.1 1.6-1 0-1.7-.3-2.2-.8" stroke="#0F172A" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  }

  if (key.includes('html')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path d="M4 3l1.5 16L12 21l6.5-2L20 3H4z" fill="#E34F26" />
        <path d="M7.5 7.5h9l-.3 2.5H10l.2 2.2h5.7l-.5 4.8-3.4 1-3.4-1-.2-2" stroke="#FFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (key.includes('css3')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path d="M4 3l1.5 16L12 21l6.5-2L20 3H4z" fill="#1572B6" />
        <path d="M7.5 7.5h9l-.4 2.5H9.5m6.3 2.2H9m6.8-2.2l-.6 6.8-3.2 1-3.2-1-.2-2" stroke="#FFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (key.includes('tailwind')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path
          d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4C15.6 7.1 14.5 6 12 6zM7 12c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4C10.6 13.1 9.5 12 7 12z"
          fill="#06B6D4"
        />
      </svg>
    );
  }

  if (key.includes('bootstrap')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <rect x="2.5" y="3.5" width="19" height="17" rx="4" fill="#7952B3" />
        <path d="M9 7.5h3.8c1.5 0 2.5.8 2.5 2s-.8 1.8-1.8 2c1.3.2 2.2 1 2.2 2.4 0 1.4-1.1 2.4-2.8 2.4H9V7.5z" stroke="#FFF" strokeWidth="1.7" />
      </svg>
    );
  }

  if (key.includes('material ui') || key.includes('mui')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path d="M3 6v9l3 1.8V11l4.5 2.7L15 11v5.8l-4.5 2.7-3-1.8M15 11l6-3.5v8L15 19" stroke="#007FFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (key.includes('ant design')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path d="M12 3l8 8-8 8-8-8 8-8z" stroke="#1677FF" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="12" cy="11" r="2.2" fill="#F5222D" />
      </svg>
    );
  }

  if (key.includes('shadcn')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="#0F172A" />
        <path d="M16.5 9.5l-7 7M16.5 14.5l-2 2" stroke="#FFF" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  if (key.includes('scss') || key.includes('sass')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9.5" fill="#CC6699" />
        <path d="M7.5 14.5c1.5 1.8 4.5 2 6.5.4 1.6-1.3 1-3.3-.8-3.8-2-.5-3-1.8-2.2-3.2.8-1.4 3.2-1.8 5.2-.7" stroke="#FFF" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }

  if (key.includes('redux')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path d="M14.5 7.5a3.5 3.5 0 0 1 2.2 5.6c-1.5 2-4.5 3-7.7 2.5" stroke="#764ABC" strokeWidth="1.9" strokeLinecap="round" />
        <path d="M9.5 16.5a3.5 3.5 0 0 1-2.2-5.6c1.5-2 4.5-3 7.7-2.5" stroke="#764ABC" strokeWidth="1.9" strokeLinecap="round" />
        <circle cx="15" cy="7.5" r="1.5" fill="#764ABC" />
        <circle cx="7.5" cy="14" r="1.5" fill="#764ABC" />
        <circle cx="15.5" cy="16.5" r="1.5" fill="#764ABC" />
      </svg>
    );
  }

  if (key.includes('tanstack') || key.includes('react query')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" fill="#FF4154" fillOpacity="0.14" stroke="#FF4154" strokeWidth="1.8" />
        <path d="M8 10h8M8 14h5" stroke="#FF4154" strokeWidth="2" strokeLinecap="round" />
        <circle cx="16.5" cy="14.5" r="2" fill="#F59E0B" />
      </svg>
    );
  }

  if (key.includes('gsap')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9.5" fill="#0AE448" />
        <path d="M15.5 9.2A4.5 4.5 0 1 0 16.2 13H12.5" stroke="#0F172A" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (key.includes('framer') || key === 'motion') {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <rect x="2" y="2" width="20" height="20" rx="5" fill="#FFF312" />
        <path
          d="M6.2 16.2L9.4 7.8h2.2l1.2 4.6 3-4.6h2.2l-3.2 8.4h-2l1.4-4-2.8 4H9.6l-1-3.9-1.4 3.9H6.2z"
          fill="#0F172A"
        />
      </svg>
    );
  }

  if (key.includes('recharts')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <rect x="4" y="13" width="3.5" height="7" rx="1" fill="#0EA5E9" />
        <rect x="10.25" y="7" width="3.5" height="13" rx="1" fill="#10B981" />
        <rect x="16.5" y="10" width="3.5" height="10" rx="1" fill="#7C3AED" />
      </svg>
    );
  }

  if (key.includes('node.js')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path d="M12 2.5L20.5 7.4v9.2L12 21.5 3.5 16.6V7.4L12 2.5z" fill="#5FA04E" />
        <path d="M9.5 14.8V9.2l5 5.6V9.2" stroke="#FFF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (key.includes('express')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <rect x="2.5" y="4" width="19" height="16" rx="4" fill="#0F172A" />
        <path d="M6.5 14.5h4.5m-4.5-2.5h3.8m-3.8-2.5h4.5M13.5 9.5l4 5m0-5l-4 5" stroke="#FFF" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  if (key.includes('python')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path d="M12 3c-3.3 0-3.1 1.4-3.1 1.4v2.6h6.2v1H7.5S4 7.7 4 12s3 4.1 3 4.1h1.8v-2.4s-.1-2.7 2.7-2.7h4.6s2.6 0 2.6-2.5V5.3S19 3 12 3z" fill="#3776AB" />
        <path d="M12 21c3.3 0 3.1-1.4 3.1-1.4V17H8.9v-1h7.6s3.5.3 3.5-4-3-4.1-3-4.1h-1.8v2.4s.1 2.7-2.7 2.7H7.9s-2.6 0-2.6 2.5v3.2S5 21 12 21z" fill="#FFD43B" />
      </svg>
    );
  }

  if (key.includes('nodemailer')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <rect x="2.5" y="4.5" width="19" height="15" rx="3" fill="#0F9ED5" />
        <path d="M4 6.5l8 6 8-6" stroke="#FFF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (key.includes('mongodb')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2.5c2.8 3.3 4.8 6.4 4.8 10 0 3.2-1.8 5.6-4.2 6.8l-.6 2.2-.6-2.2C9 18.1 7.2 15.7 7.2 12.5c0-3.6 2-6.7 4.8-10z"
          fill="#47A248"
        />
        <path d="M12 5.2v14.1" stroke="#B8E986" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    );
  }

  if (key.includes('mysql')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <ellipse cx="12" cy="6.5" rx="7.5" ry="3" fill="#00758F" fillOpacity="0.2" stroke="#00758F" strokeWidth="1.7" />
        <path d="M4.5 6.5v11c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3v-11" stroke="#00758F" strokeWidth="1.7" />
        <path d="M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3" stroke="#F29111" strokeWidth="1.6" />
      </svg>
    );
  }

  if (key.includes('prisma')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path d="M12.2 3L4.5 16.8l7.3 4.2 7.7-3.6L12.2 3z" fill="#2D3748" />
        <path d="M12.2 6.5v11.8l5-2.3-5-9.5z" fill="#5A67D8" />
      </svg>
    );
  }

  if (key.includes('postman')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9.5" fill="#FF6C37" />
        <path d="M8.5 15.5l6.5-6.5m0 0h-4m4 0v4" stroke="#FFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (key.includes('docker')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path d="M13 7h2.5v2.5H13V7zm-3 0h2.5v2.5H10V7zm-3 0h2.5v2.5H7V7zm3-3h2.5v2.5H10V4zm6 3h2.5v2.5H16V7z" fill="#2496ED" />
        <path d="M3 11.5h16.5c.8 0 1.5.7 1.4 1.5-.6 4-3.7 6.5-8.9 6.5-5.2 0-9-2.8-9-8z" fill="#2496ED" />
      </svg>
    );
  }

  if (key === 'git') {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <rect x="5" y="5" width="14" height="14" rx="3" transform="rotate(45 12 12)" fill="#F05032" />
        <circle cx="12" cy="8.5" r="1.4" fill="#FFF" />
        <circle cx="12" cy="15.5" r="1.4" fill="#FFF" />
        <circle cx="15" cy="12" r="1.4" fill="#FFF" />
        <path d="M12 9.5v5M12 10.5l2.5 1.5" stroke="#FFF" strokeWidth="1.5" />
      </svg>
    );
  }

  if (key === 'github') {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="#0F172A">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"
        />
      </svg>
    );
  }

  if (key.includes('figma')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path d="M9 3h3v6H9a3 3 0 0 1 0-6z" fill="#F24E1E" />
        <path d="M12 3h3a3 3 0 0 1 0 6h-3V3z" fill="#FF7262" />
        <path d="M9 9h3v6H9a3 3 0 0 1 0-6z" fill="#A259FF" />
        <circle cx="15" cy="12" r="3" fill="#1ABCFE" />
        <path d="M9 15h3v3a3 3 0 1 1-3-3z" fill="#0ACF83" />
      </svg>
    );
  }

  if (key.includes('vs code')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path d="M17.5 3L21 4.7v14.6L17.5 21 8 13.5 4.2 16.4 3 15.2l5-3.2-5-3.2 1.2-1.2L8 10.5 17.5 3z" fill="#007ACC" />
        <path d="M17.5 7.5v9L12 12l5.5-4.5z" fill="#FFF" fillOpacity="0.9" />
      </svg>
    );
  }

  if (key.includes('vercel')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path d="M12 4L21 19.5H3L12 4z" fill="#0F172A" />
      </svg>
    );
  }

  if (key.includes('netlify')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path d="M12 2.5L21.5 12 12 21.5 2.5 12 12 2.5z" fill="#00C7B7" />
        <path d="M9 14.5V9.5l6 5v-5" stroke="#FFF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (key.includes('eslint')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path d="M12 2.5L20 7v10l-8 4.5L4 17V7l8-4.5z" fill="#4B32C3" />
        <path d="M12 6.5l4.5 2.6v5.8L12 17.5l-4.5-2.6V9.1L12 6.5z" fill="#8080F2" />
      </svg>
    );
  }

  if (key.includes('prettier')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path d="M4 6h12M4 10h8M4 14h10M4 18h6" stroke="#56B3B4" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="17.5" cy="10" r="2" fill="#EA5E5E" />
        <circle cx="18.5" cy="14" r="1.5" fill="#F7B93E" />
      </svg>
    );
  }

  if (key.includes('husky')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path d="M5 9l3-4 4 2 4-2 3 4v6c0 3.2-3 5.5-7 5.5S5 18.2 5 15V9z" fill="#0F172A" />
        <circle cx="9.5" cy="12" r="1.2" fill="#FFF" />
        <circle cx="14.5" cy="12" r="1.2" fill="#FFF" />
      </svg>
    );
  }

  if (key.includes('json-ld') || key.includes('aeo') || key.includes('seo')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <circle cx="10.5" cy="10.5" r="6" stroke="#0EA5E9" strokeWidth="2" />
        <path d="M15 15l5.5 5.5" stroke="#0EA5E9" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="10.5" cy="10.5" r="2" fill="#E11D48" />
      </svg>
    );
  }

  if (key.includes('axios') || key.includes('api')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path d="M8 7l-4 5 4 5M16 7l4 5-4 5M13.5 5.5l-3 13" stroke="#5A29E4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (key.includes('zoho')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <rect x="3" y="4.5" width="18" height="16" rx="3" stroke="#E42527" strokeWidth="1.9" />
        <path d="M3 9.5h18M8 3v3M16 3v3M9 14.5l2 2 4-4" stroke="#10B981" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (key.includes('pdf')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path d="M6 3h8l5 5v13H6V3z" fill="#EF4444" fillOpacity="0.14" stroke="#EF4444" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M9 14h6M9 17h4" stroke="#EF4444" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }

  if (key.includes('accessibility')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="5.5" r="2" fill="#0EA5E9" />
        <path d="M5 9.5h14M12 9.5V15m0 0l-3 5.5m3-5.5l3 5.5" stroke="#0EA5E9" strokeWidth="1.9" strokeLinecap="round" />
      </svg>
    );
  }

  if (key.includes('performance')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path d="M13 3L5 14h7l-1 7 8-11h-7l1-7z" fill="#F59E0B" />
      </svg>
    );
  }

  if (key.includes('responsive')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <rect x="2.5" y="4.5" width="13" height="10" rx="2" stroke="#0EA5E9" strokeWidth="1.8" />
        <rect x="14.5" y="9" width="7" height="11" rx="1.8" fill="#FFF" stroke="#7C3AED" strokeWidth="1.8" />
      </svg>
    );
  }

  if (key.includes('drag')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="#7C3AED">
        <circle cx="9" cy="6.5" r="1.5" />
        <circle cx="15" cy="6.5" r="1.5" />
        <circle cx="9" cy="12" r="1.5" />
        <circle cx="15" cy="12" r="1.5" />
        <circle cx="9" cy="17.5" r="1.5" />
        <circle cx="15" cy="17.5" r="1.5" />
      </svg>
    );
  }

  if (key.includes('state') || key.includes('component')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="8" height="8" rx="2" stroke="#E11D48" strokeWidth="1.8" />
        <rect x="13" y="13" width="8" height="8" rx="2" stroke="#7C3AED" strokeWidth="1.8" />
        <path d="M11 7h4a2 2 0 0 1 2 2v4" stroke="#64748B" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="8.5" stroke="#64748B" strokeWidth="1.7" />
      <circle cx="12" cy="12" r="3" fill="#0EA5E9" />
    </svg>
  );
}
