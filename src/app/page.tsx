import Link from 'next/link';
import { ArrowRight, Layers, Shield, Users } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-main)] flex flex-col justify-center px-6 py-16">
      <main className="max-w-6xl w-full mx-auto space-y-16">
        {/* Bold Centered Hero — No Header */}
        <section className="text-center max-w-4xl mx-auto space-y-7">
          <div className="flex justify-center">
            <div className="w-20 h-20 rounded-2xl overflow-hidden bg-[#181815] border border-[var(--border-main)] flex items-center justify-center shadow-lg">
              <img
                src="/logo.png"
                alt="Codex Universe"
                className="w-24 h-24 object-contain scale-125"
              />
            </div>
          </div>

          <div className="space-y-4">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#1677FF]/15 text-[#1677FF] border border-[#1677FF]/30 text-xs font-semibold uppercase tracking-widest">
              Build · Innovate · Connect
            </span>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.08]">
              Codex Universe
            </h1>

            <p className="text-base sm:text-xl text-[var(--text-muted)] max-w-2xl mx-auto leading-relaxed">
              One unified platform powering <strong className="text-[var(--text-main)]">Codex Studio</strong>,{' '}
              <strong className="text-[var(--text-main)]">Codex Business OS</strong>, and{' '}
              <strong className="text-[var(--text-main)]">Codex Community</strong>.
            </p>
          </div>

          <div className="pt-2 flex justify-center">
            <Link
              href="/login"
              className="inline-flex items-center gap-2.5 px-9 py-4 rounded-2xl bg-[#1677FF] text-[#FEFEFE] text-base font-semibold hover:bg-[#0e63db] transition shadow-lg shadow-[#1677FF]/25"
            >
              Sign In to Codex Universe
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </section>

        {/* Three Pillars */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-7 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-main)] space-y-3">
            <Shield className="w-7 h-7 text-[#1677FF]" />
            <h2 className="text-lg font-bold">Codex Studio</h2>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              Client projects, agency operations, and centralized governance from Super Admin.
            </p>
          </div>

          <div className="p-7 rounded-2xl bg-[var(--bg-surface)] border border-[#1677FF] space-y-3">
            <Layers className="w-7 h-7 text-[#1677FF]" />
            <h2 className="text-lg font-bold">Codex Business OS</h2>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              Multi-tenant Clothing &amp; Fashion ERP with 14 operational modules and role-based access.
            </p>
          </div>

          <div className="p-7 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-main)] space-y-3">
            <Users className="w-7 h-7 text-[#1677FF]" />
            <h2 className="text-lg font-bold">Codex Community</h2>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              Practical learning, supervised real-world projects, and verified Impact Passports.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
