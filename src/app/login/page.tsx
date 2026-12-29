'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Eye, EyeOff, Lock, Mail, Moon, ShieldCheck, Sun, Zap } from 'lucide-react';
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
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-[var(--bg-main)] text-[var(--text-main)]">
      {/* LEFT HALF — Signature Matte Black Animated Brand Panel */}
      <div className="relative hidden lg:flex flex-col justify-between p-12 xl:p-16 bg-[#181815] text-[#FEFEFE] overflow-hidden border-r border-[#2e2e29]">
        {/* Animated Electric Blue Glows & Grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              'linear-gradient(to right, #2e2e29 1px, transparent 1px), linear-gradient(to bottom, #2e2e29 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="pointer-events-none absolute -top-24 -left-24 w-[460px] h-[460px] rounded-full bg-[#1677FF]/25 blur-[130px] animate-float-slow" />
        <div className="pointer-events-none absolute -bottom-32 -right-24 w-[420px] h-[420px] rounded-full bg-[#1677FF]/20 blur-[130px] animate-float-reverse" />

        {/* Top Bar */}
        <div className="relative z-10 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#a1a19a] hover:text-[#FEFEFE] transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#1677FF]">
            Codex Universe
          </span>
        </div>

        {/* Center Editorial Hero */}
        <div className="relative z-10 max-w-lg space-y-6 animate-fade-up">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#20201c] border border-[#2e2e29] text-xs font-semibold uppercase tracking-[0.2em] text-[#1677FF]">
            <span className="w-2 h-2 rounded-full bg-[#1677FF] animate-pulse" />
            Build · Innovate · Connect
          </span>

          <h2 className="text-5xl xl:text-6xl font-extrabold tracking-tight leading-[1.06]">
            Your workspace,{' '}
            <span className="bg-gradient-to-r from-[#1677FF] via-[#5aa3ff] to-[#1677FF] bg-clip-text text-transparent">
              reimagined.
            </span>
          </h2>

          <p className="text-base text-[#a1a19a] leading-relaxed">
            Fast, secure, and built to scale with your operations — sign in to pick up right where you left off.
          </p>

          <div className="pt-4 grid grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-[#20201c]/80 backdrop-blur-md border border-[#2e2e29] space-y-1.5">
              <ShieldCheck className="w-5 h-5 text-[#1677FF]" />
              <div className="text-sm font-semibold">Role-Based Security</div>
              <div className="text-xs text-[#a1a19a]">Isolated access per workspace</div>
            </div>
            <div className="p-4 rounded-2xl bg-[#20201c]/80 backdrop-blur-md border border-[#2e2e29] space-y-1.5">
              <Zap className="w-5 h-5 text-[#1677FF]" />
              <div className="text-sm font-semibold">Real-Time Cloud</div>
              <div className="text-xs text-[#a1a19a]">Instant sync across teams</div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10 text-xs text-[#a1a19a]">
          © {new Date().getFullYear()} Codex Universe. All rights reserved.
        </div>
      </div>

      {/* RIGHT HALF — Clean, Spacious, Borderless Sign-In Form */}
      <div className="relative flex flex-col justify-center items-center p-6 sm:p-12 xl:p-16 bg-[var(--bg-surface)]">
        {/* Top Controls */}
        <div className="absolute top-6 left-6 right-6 flex items-center justify-between lg:justify-end">
          <Link
            href="/"
            className="lg:hidden inline-flex items-center gap-2 text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text-main)]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            title={theme === 'dark' ? 'Switch to White Theme' : 'Switch to Black Theme'}
            className="p-2.5 rounded-xl border border-[var(--border-main)] bg-[var(--bg-subtle)] hover:bg-[var(--bg-hover)] transition flex items-center gap-2 text-xs font-semibold"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-4 h-4 text-amber-400" />
                <span>White</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-[#1677FF]" />
                <span>Black</span>
              </>
            )}
          </button>
        </div>

        {/* Spacious Form Container (No Old Box Card) */}
        <div className="w-full max-w-md space-y-8 animate-fade-up">
          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Sign in</h1>
            <p className="text-sm sm:text-base text-[var(--text-muted)]">
              Enter your email and password to access your account.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {error && (
              <div className="p-3.5 rounded-xl bg-red-500/15 border border-red-500/30 text-red-500 text-sm">
                {error}
              </div>
            )}

            <div className="space-y-2">
              <label className="text-sm font-semibold block">Email</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[var(--text-muted)] absolute left-4 top-4" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)] text-sm sm:text-base focus:outline-none focus:border-[#1677FF] focus:ring-2 focus:ring-[#1677FF]/20 transition"
                  placeholder="name@company.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold block">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[var(--text-muted)] absolute left-4 top-4" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-11 pr-12 py-3.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-main)] text-sm sm:text-base focus:outline-none focus:border-[#1677FF] focus:ring-2 focus:ring-[#1677FF]/20 transition"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-4 top-4 text-[var(--text-muted)] hover:text-[var(--text-main)] transition"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="group w-full py-4 rounded-xl bg-[#1677FF] text-[#FEFEFE] text-base font-semibold hover:bg-[#0e63db] disabled:opacity-60 transition-all duration-300 shadow-lg shadow-[#1677FF]/25 hover:shadow-xl hover:shadow-[#1677FF]/35 flex items-center justify-center gap-2 mt-2"
            >
              <span>{submitting ? 'Signing in...' : 'Sign In'}</span>
              {!submitting && (
                <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
