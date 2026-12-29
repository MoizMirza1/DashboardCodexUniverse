import Link from 'next/link';
import { ArrowRight, Layers, Shield, Users } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#181815] text-[#FEFEFE] flex flex-col">
      {/* Navbar */}
      <header className="border-b border-[#2e2e29] px-5 sm:px-8 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <img src="/logo.png" alt="Codex Universe" className="h-9 w-auto rounded-lg" />
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="px-4 py-2 rounded-lg bg-[#1677FF] text-[#FEFEFE] text-xs font-semibold hover:bg-[#0e63db] transition flex items-center gap-1.5"
            >
              Sign In <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1 max-w-6xl mx-auto px-5 sm:px-8 py-16 space-y-14">
        <section className="text-center max-w-3xl mx-auto space-y-5">
          <span className="inline-block px-3 py-1 rounded-full bg-[#1677FF]/15 text-[#1677FF] border border-[#1677FF]/30 text-xs font-semibold">
            Build · Innovate · Connect
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            Codex Universe — One Ecosystem, Three Scalable Pillars
          </h1>
          <p className="text-sm sm:text-base text-[#a1a19a]">
            Digital Agency Services (<strong className="text-[#FEFEFE]">Codex Studio</strong>),
            Multi-Tenant Clothing &amp; Fashion SaaS (<strong className="text-[#FEFEFE]">Codex Business OS</strong>),
            and Verified Talent Ecosystem (<strong className="text-[#FEFEFE]">Codex Community</strong>) —
            all governed from one Super Admin Control Plane.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <Link
              href="/login"
              className="px-6 py-3 rounded-xl bg-[#1677FF] text-[#FEFEFE] text-sm font-semibold hover:bg-[#0e63db] transition"
            >
              Login to Dashboard
            </Link>
          </div>
        </section>

        {/* Three Pillars */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="p-6 rounded-2xl bg-[#20201c] border border-[#2e2e29] space-y-3">
            <Shield className="w-6 h-6 text-[#1677FF]" />
            <h2 className="text-base font-bold">Codex Studio &amp; Super Admin</h2>
            <p className="text-xs text-[#a1a19a] leading-relaxed">
              Manage client projects, leads, subscriptions, and provision isolated Business OS ERP workspaces in seconds.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-[#20201c] border border-[#1677FF] space-y-3">
            <Layers className="w-6 h-6 text-[#1677FF]" />
            <h2 className="text-base font-bold">Codex Business OS (Clothing ERP)</h2>
            <p className="text-xs text-[#a1a19a] leading-relaxed">
              Subscription-based ERP for Clothing &amp; Fashion brands: 14 operational modules with strict tenant isolation and staff RBAC.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-[#20201c] border border-[#2e2e29] space-y-3">
            <Users className="w-6 h-6 text-[#1677FF]" />
            <h2 className="text-base font-bold">Codex Community</h2>
            <p className="text-xs text-[#a1a19a] leading-relaxed">
              Supervised real-world projects, learning hub, and verified Impact Passports for emerging developers and designers.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
