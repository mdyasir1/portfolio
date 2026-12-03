'use client';

import { useState } from 'react';
import { profile } from '@/data/portfolio';
import {
  ArrowRightIcon,
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from './Icons';
import Magnet from './reactbits/Magnet';
import SplitText from './reactbits/SplitText';
import BlurText from './reactbits/BlurText';
import SpotlightCard from './reactbits/SpotlightCard';
import { useBottomDark } from './BottomDarkSection';

const contactChannels = [
  {
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: MailIcon,
    accent: '#E11D48',
    copyValue: profile.email,
  },
  {
    label: 'Phone',
    value: profile.phone,
    href: `tel:${profile.phone.replace(/\s+/g, '')}`,
    icon: PhoneIcon,
    accent: '#10B981',
    copyValue: profile.phone,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/mdyasirarafath',
    href: profile.linkedin,
    icon: LinkedInIcon,
    accent: '#0EA5E9',
    copyValue: profile.linkedin,
  },
  {
    label: 'GitHub',
    value: 'github.com/mdyasir1',
    href: profile.github,
    icon: GitHubIcon,
    accent: '#7C3AED',
    copyValue: profile.github,
  },
];

export default function Contact() {
  const isDark = useBottomDark();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null);

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedLabel(label);
      setTimeout(() => setCopiedLabel(null), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (res.ok && data.success) {
        setStatus({
          type: 'success',
          text: 'Message sent! A confirmation email has been sent to your inbox.',
        });
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus({ type: 'error', text: data.error || 'Could not send message. Please try again.' });
      }
    } catch {
      setStatus({ type: 'error', text: 'Network error. Please email mdyasir4145@gmail.com directly.' });
    }

    setIsSubmitting(false);
  };

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-14">
          <span
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[11px] font-semibold tracking-[0.14em] uppercase mb-4 transition-colors duration-700 ${
              isDark
                ? 'border-rose-500/30 bg-rose-500/15 text-rose-300'
                : 'border-rose-200/80 bg-rose-50/80 text-rose-600'
            }`}
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            Contact
          </span>
          <SplitText
            text="Let’s Work Together"
            className={`text-3xl sm:text-4xl lg:text-5xl font-light tracking-[-0.03em] transition-colors duration-700 ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}
            as="h2"
          />
          <BlurText
            delay={0.1}
            className={`mt-3 max-w-xl mx-auto text-sm sm:text-base transition-colors duration-700 ${
              isDark ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            Available for full-time software engineering roles, contract work, and frontend consulting.
          </BlurText>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] items-start">
          <SpotlightCard
            dark={isDark}
            spotlightColor={isDark ? 'rgba(251, 113, 133, 0.14)' : 'rgba(225, 29, 72, 0.08)'}
            className="p-6 sm:p-8"
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block space-y-2">
                  <span
                    className={`block text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors duration-700 ${
                      isDark ? 'text-slate-300' : 'text-slate-600'
                    }`}
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    Name
                  </span>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your name"
                    className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition-all duration-700 focus:border-rose-500 focus:ring-4 focus:ring-rose-500/15 ${
                      isDark
                        ? 'border-white/15 bg-white/[0.06] text-white placeholder:text-slate-400 focus:bg-white/[0.09]'
                        : 'border-slate-200 bg-slate-50/60 text-slate-900 placeholder:text-slate-400 focus:bg-white'
                    }`}
                  />
                </label>

                <label className="block space-y-2">
                  <span
                    className={`block text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors duration-700 ${
                      isDark ? 'text-slate-300' : 'text-slate-600'
                    }`}
                    style={{ fontFamily: 'var(--font-mono)' }}
                  >
                    Email
                  </span>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@company.com"
                    className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition-all duration-700 focus:border-rose-500 focus:ring-4 focus:ring-rose-500/15 ${
                      isDark
                        ? 'border-white/15 bg-white/[0.06] text-white placeholder:text-slate-400 focus:bg-white/[0.09]'
                        : 'border-slate-200 bg-slate-50/60 text-slate-900 placeholder:text-slate-400 focus:bg-white'
                    }`}
                  />
                </label>
              </div>

              <label className="block space-y-2">
                <span
                  className={`block text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors duration-700 ${
                    isDark ? 'text-slate-300' : 'text-slate-600'
                  }`}
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  Message
                </span>
                <textarea
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Share details about the role, project, or timeline..."
                  className={`w-full resize-none rounded-xl border px-4 py-3 text-sm outline-none transition-all duration-700 focus:border-rose-500 focus:ring-4 focus:ring-rose-500/15 ${
                    isDark
                      ? 'border-white/15 bg-white/[0.06] text-white placeholder:text-slate-400 focus:bg-white/[0.09]'
                      : 'border-slate-200 bg-slate-50/60 text-slate-900 placeholder:text-slate-400 focus:bg-white'
                  }`}
                />
              </label>

              <Magnet className="w-full" padding={18} magnetStrength={7}>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-rose-600 to-red-500 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(225,29,72,0.5)] transition-all hover:brightness-105 active:scale-[0.99] disabled:opacity-60 cursor-pointer"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                  <ArrowRightIcon className="w-4 h-4" />
                </button>
              </Magnet>

              {status && (
                <p
                  className={`rounded-xl px-4 py-3 text-xs sm:text-sm font-medium ${
                    status.type === 'success'
                      ? isDark
                        ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                        : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : isDark
                        ? 'bg-rose-500/15 text-rose-300 border border-rose-500/30'
                        : 'bg-rose-50 text-rose-700 border border-rose-200'
                  }`}
                >
                  {status.text}
                </p>
              )}
            </form>
          </SpotlightCard>

          <div className="space-y-3.5">
            {contactChannels.map((channel) => {
              const Icon = channel.icon;
              const isCopied = copiedLabel === channel.label;
              return (
                <SpotlightCard
                  key={channel.label}
                  dark={isDark}
                  spotlightColor={`${channel.accent}24`}
                  className="p-4 sm:p-5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <a
                      href={channel.href}
                      target={channel.href.startsWith('http') ? '_blank' : undefined}
                      rel={channel.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="flex items-center gap-3.5 min-w-0 flex-1 group"
                    >
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border transition-colors duration-700 ${
                          isDark ? 'border-white/10' : 'border-slate-200/70'
                        }`}
                        style={{ backgroundColor: `${channel.accent}18`, color: channel.accent }}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <p
                          className={`text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors duration-700 ${
                            isDark ? 'text-slate-400' : 'text-slate-400'
                          }`}
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          {channel.label}
                        </p>
                        <p
                          className={`truncate text-sm font-semibold transition-colors duration-700 ${
                            isDark
                              ? 'text-white group-hover:text-rose-400'
                              : 'text-slate-900 group-hover:text-rose-600'
                          }`}
                        >
                          {channel.value}
                        </p>
                      </div>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleCopy(channel.label, channel.copyValue)}
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors duration-700 cursor-pointer ${
                        isDark
                          ? 'border-white/15 bg-white/[0.06] text-slate-300 hover:border-white/25 hover:bg-white/[0.12] hover:text-white'
                          : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 hover:bg-white hover:text-slate-900'
                      }`}
                      aria-label={`Copy ${channel.label}`}
                      title={isCopied ? 'Copied!' : `Copy ${channel.label}`}
                    >
                      {isCopied ? (
                        <CheckIcon className={`w-4 h-4 ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`} />
                      ) : (
                        <CopyIcon className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </SpotlightCard>
              );
            })}

            <div
              className={`flex items-center gap-2.5 rounded-2xl border px-4 py-3.5 text-xs transition-colors duration-700 ${
                isDark
                  ? 'border-white/10 bg-white/[0.04] text-slate-300'
                  : 'border-slate-200/80 bg-white/75 text-slate-600'
              }`}
            >
              <MapPinIcon className="w-4 h-4 text-rose-500 shrink-0" />
              <span>
                Based in <strong className={isDark ? 'text-white' : 'text-slate-800'}>{profile.location}</strong> · Available for remote and on-site roles.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
