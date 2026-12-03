import { profile } from '@/data/portfolio';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-white/80 py-8 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-4 px-5 sm:px-6 lg:px-8 text-xs sm:text-sm text-slate-500">
        <div className="flex items-center gap-2">
          <span>
            Built by <strong className="font-semibold text-slate-800">{profile.name}</strong>
          </span>
          <span className="text-slate-300">·</span>
          <span>{profile.location}</span>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-slate-600" style={{ fontFamily: 'var(--font-mono)' }}>
          <a href="#projects" className="hover:text-rose-600 transition-colors">
            Projects
          </a>
          <a href="#experience" className="hover:text-rose-600 transition-colors">
            Experience
          </a>
          <a href="#capabilities" className="hover:text-rose-600 transition-colors">
            Skills
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-rose-600 transition-colors">
            LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-rose-600 transition-colors">
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
