'use client';

import Link from 'next/link';
import { ArrowRight, Moon, Sun } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

export default function HomePage() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="relative min-h-screen bg-[var(--bg-main)] text-[var(--text-main)] overflow-hidden flex items-center justify-center px-6">
      {/* Subtle Modern Grid Backdrop */}
      <div className="pointer-events-none absolute inset-0 hero-grid opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_78%)]" />

      {/* Animated Ambient Electric Blue Glows */}
      <div className="pointer-events-none absolute -top-32 left-1/4 w-[460px] h-[460px] rounded-full bg-[#1677FF]/20 blur-[120px] animate-float-slow" />
      <div className="pointer-events-none absolute -bottom-32 right-1/4 w-[420px] h-[420px] rounded-full bg-[#1677FF]/15 blur-[120px] animate-float-reverse" />

      {/* Minimal Floating Theme Toggle */}
      <button
        type="button"
        onClick={toggleTheme}
        title={theme === 'dark' ? 'Switch to White Theme' : 'Switch to Black Theme'}
        className="fixed top-6 right-6 z-20 p-3 rounded-2xl border border-[var(--border-main)] bg-[var(--bg-surface)]/80 backdrop-blur-md hover:bg-[var(--bg-hover)] transition shadow-sm"
      >
        {theme === 'dark' ? (
          <Sun className="w-4 h-4 text-amber-400" />
        ) : (
          <Moon className="w-4 h-4 text-[#1677FF]" />
        )}
      </button>

      {/* Clean Modern Animated Hero */}
      <main className="relative z-10 max-w-4xl w-full text-center space-y-8">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--bg-surface)]/80 backdrop-blur-md border border-[var(--border-main)] text-xs font-semibold uppercase tracking-[0.22em] text-[#1677FF] shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#1677FF] animate-pulse" />
            Build · Innovate · Connect
          </span>
        </div>

        <h1 className="animate-fade-up-delay-1 text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[1.03]">
          Codex{' '}
          <span className="bg-gradient-to-r from-[#1677FF] via-[#4ea1ff] to-[#1677FF] bg-clip-text text-transparent">
            Universe
          </span>
        </h1>

        <p className="animate-fade-up-delay-2 text-lg sm:text-2xl text-[var(--text-muted)] max-w-2xl mx-auto leading-relaxed font-normal">
          One unified platform powering{' '}
          <span className="text-[var(--text-main)] font-semibold">Codex Studio</span>,{' '}
          <span className="text-[var(--text-main)] font-semibold">Business OS</span>, and{' '}
          <span className="text-[var(--text-main)] font-semibold">Community</span>.
        </p>

        <div className="animate-fade-up-delay-3 pt-4 flex justify-center">
          <Link
            href="/login"
            className="group relative inline-flex items-center gap-3 px-10 py-4 rounded-2xl bg-[#1677FF] text-[#FEFEFE] text-base sm:text-lg font-semibold hover:bg-[#0e63db] transition-all duration-300 shadow-xl shadow-[#1677FF]/30 hover:shadow-2xl hover:shadow-[#1677FF]/40 hover:-translate-y-0.5"
          >
            <span>Login to Workspace</span>
            <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1.5" />
          </Link>
        </div>
      </main>
    </div>
  );
}
