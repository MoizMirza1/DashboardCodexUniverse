'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Eye, EyeOff, Lock, Mail, Moon, Sun } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { ApiError } from '@/lib/api';

export default function LoginPage() {
  const { login } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await login(email, password);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError('Unable to connect to server. Please try again.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-[var(--bg-main)] text-[var(--text-main)] overflow-hidden flex items-center justify-center p-6">
      {/* Subtle Grid Backdrop */}
      <div className="pointer-events-none absolute inset-0 hero-grid opacity-55 [mask-image:radial-gradient(ellipse_at_center,black_28%,transparent_76%)]" />

      {/* Animated Ambient Electric Blue Glows */}
      <div className="pointer-events-none absolute -top-28 left-1/4 w-[420px] h-[420px] rounded-full bg-[#1677FF]/20 blur-[120px] animate-float-slow" />
      <div className="pointer-events-none absolute -bottom-28 right-1/4 w-[380px] h-[380px] rounded-full bg-[#1677FF]/15 blur-[120px] animate-float-reverse" />

      {/* Minimal Floating Top Controls */}
      <Link
        href="/"
        className="fixed top-6 left-6 z-20 inline-flex items-center gap-2 px-3.5 py-2.5 rounded-2xl border border-[var(--border-main)] bg-[var(--bg-surface)]/80 backdrop-blur-md hover:bg-[var(--bg-hover)] transition text-xs font-semibold shadow-sm"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back</span>
      </Link>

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

      {/* Modern Animated Login Card */}
      <main className="relative z-10 w-full max-w-[440px] animate-fade-up">
        <div className="bg-[var(--bg-surface)]/90 backdrop-blur-xl border border-[var(--border-main)] rounded-3xl p-8 sm:p-10 space-y-7 shadow-2xl shadow-black/10">
          <div className="space-y-2 text-center">
            <div className="text-xs font-semibold uppercase tracking-[0.22em] text-[#1677FF]">
              Codex Universe
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight">Welcome back</h1>
            <p className="text-sm text-[var(--text-muted)]">
              Sign in to access your workspace
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="p-3.5 rounded-xl bg-red-500/15 border border-red-500/30 text-red-500 text-sm text-center">
                {error}
              </div>
            )}

            <div className="space-y-2">
              <label className="text-sm font-medium block">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[var(--text-muted)] absolute left-4 top-3.5" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)] text-sm focus:outline-none focus:border-[#1677FF] focus:ring-2 focus:ring-[#1677FF]/20 transition"
                  placeholder="name@company.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium block">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[var(--text-muted)] absolute left-4 top-3.5" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-11 pr-11 py-3 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)] text-sm focus:outline-none focus:border-[#1677FF] focus:ring-2 focus:ring-[#1677FF]/20 transition"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3.5 top-3 text-[var(--text-muted)] hover:text-[var(--text-main)] transition"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="group w-full py-3.5 rounded-xl bg-[#1677FF] text-[#FEFEFE] text-sm font-semibold hover:bg-[#0e63db] disabled:opacity-60 transition-all duration-300 shadow-lg shadow-[#1677FF]/25 hover:shadow-xl hover:shadow-[#1677FF]/35 flex items-center justify-center gap-2"
            >
              <span>{submitting ? 'Signing in...' : 'Sign In'}</span>
              {!submitting && (
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              )}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
