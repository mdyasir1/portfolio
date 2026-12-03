import Link from 'next/link';
import FuzzyText from '@/components/reactbits/FuzzyText';
import Magnet from '@/components/reactbits/Magnet';
import { ArrowRightIcon } from '@/components/Icons';

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#fafbfd] px-5 py-16 text-center text-[#0f172a]">
      {/* Soft Pastel Radial Glows matching main site */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-[420px] w-[420px] rounded-full opacity-75 blur-[100px]"
        style={{
          background:
            'radial-gradient(circle, rgba(244, 63, 94, 0.14) 0%, rgba(251, 146, 60, 0.05) 60%, transparent 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-[440px] w-[440px] rounded-full opacity-75 blur-[100px]"
        style={{
          background:
            'radial-gradient(circle, rgba(124, 58, 237, 0.13) 0%, rgba(14, 165, 233, 0.08) 60%, transparent 100%)',
        }}
      />

      {/* Top Brand Link */}
      <div className="absolute top-6 left-6 sm:left-10">
        <Link
          href="/"
          className="group inline-flex items-center gap-1.5 text-xl font-bold tracking-tight text-slate-900"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          yasir
          <span className="h-2 w-2 rounded-full bg-gradient-to-r from-rose-600 to-violet-600 transition-transform duration-300 group-hover:scale-125" />
        </Link>
      </div>

      <div className="relative z-10 flex max-w-xl flex-col items-center">
        <span
          className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-rose-600"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          Error 404
        </span>

        <div
          className="flex max-w-full items-center justify-center overflow-hidden"
          style={{ fontFamily: 'var(--font-display), sans-serif' }}
        >
          <FuzzyText
            fontSize="clamp(4.5rem, 16vw, 9.5rem)"
            fontWeight={800}
            fontFamily="inherit"
            gradient={['#E11D48', '#EF4444', '#9333EA', '#4F46E5']}
            colorSplit={0}
            trigger="hover"
            direction="horizontal"
            baseIntensity={0.2}
            hoverIntensity={0.5}
            fuzzRange={30}
            sliceSize={1}
            fps={60}
            transitionDuration={0}
            intro
            introDuration={1400}
            letterSpacing={0}
            enableHover
            clickEffect={false}
            glitchMode={false}
            glitchInterval={2000}
            glitchDuration={200}
            className="max-w-full"
          >
            404
          </FuzzyText>
        </div>

        <h1
          className="mt-2 text-2xl sm:text-3xl font-light tracking-[-0.03em] text-slate-900"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          This page doesn&apos;t exist.
        </h1>

        <p className="mt-3 max-w-md text-sm sm:text-base leading-relaxed text-slate-600">
          The link you opened may have moved or been removed. Head back to the portfolio to explore projects, experience, and contact details.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Magnet padding={24} magnetStrength={4}>
            <Link
              href="/"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-600 to-red-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_-6px_rgba(225,29,72,0.45)] transition-all hover:brightness-105 active:scale-95"
            >
              Back to Home
              <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Magnet>

          <Magnet padding={22} magnetStrength={5}>
            <Link
              href="/#projects"
              className="inline-flex items-center rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-800 shadow-xs transition-colors hover:border-slate-300 hover:bg-slate-50"
            >
              View Projects
            </Link>
          </Magnet>
        </div>
      </div>
    </main>
  );
}
