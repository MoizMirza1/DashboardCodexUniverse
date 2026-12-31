"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Briefcase, GraduationCap, Layers } from "lucide-react";
import { Container } from "@/components/ui/Container";

const ERP_LOGIN_URL = `${process.env.NEXT_PUBLIC_ERP_URL || "http://localhost:3001"}/login`;
const COMMUNITY_LOGIN_URL = `${process.env.NEXT_PUBLIC_COMMUNITY_URL || "http://localhost:3002"}/login`;

const PORTAL_CARDS = [
  {
    id: "studio",
    badge: "Agency & Services",
    title: "Codex Studio",
    description:
      "Bespoke web applications, mobile apps, high-converting brand websites, UI/UX design systems, and AI workflow automation.",
    ctaLabel: "Start a Project",
    href: "/contact",
    external: false,
    featured: false,
    icon: Briefcase,
  },
  {
    id: "business-os",
    badge: "Flagship SaaS ERP",
    title: "Codex Business OS",
    description:
      "Multi-tenant Clothing & Fashion ERP — manage products, size/color variants, stock, orders, production, courier & COD reconciliation.",
    ctaLabel: "Business Login",
    href: ERP_LOGIN_URL,
    external: true,
    featured: true,
    icon: Layers,
  },
  {
    id: "community",
    badge: "Talent Ecosystem",
    title: "Codex Community",
    description:
      "Hands-on supervised real-world projects, senior mentorship, and verified Impact Passports for emerging developers and designers.",
    ctaLabel: "Member Login",
    href: COMMUNITY_LOGIN_URL,
    external: true,
    featured: false,
    icon: GraduationCap,
  },
];

export function EcosystemPortalsSection() {
  return (
    <section className="relative bg-brand-black section-padding border-t border-white/[0.06]">
      <Container>
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-14 space-y-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-blue/35 bg-brand-blue/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-sky-300">
            Codex Ecosystem
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Built to Build, Scale &amp; Connect.
          </h2>
          <p className="text-sm sm:text-base text-white/65">
            Explore our core platforms or jump straight into your workspace portal.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {PORTAL_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -6 }}
                className={`group relative flex flex-col justify-between rounded-3xl p-7 sm:p-8 border transition-all duration-300 ${
                  card.featured
                    ? "border-brand-blue/60 bg-gradient-to-b from-brand-blue/15 via-[#151513] to-[#131311] shadow-xl shadow-brand-blue/10"
                    : "border-white/10 bg-[#151513] hover:border-brand-blue/45"
                }`}
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-brand-blue/15 border border-brand-blue/30 text-brand-blue flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="rounded-full border border-white/12 bg-white/[0.05] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white/75">
                      {card.badge}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    <h3 className="text-2xl font-bold text-white">{card.title}</h3>
                    <p className="text-sm leading-relaxed text-white/70">
                      {card.description}
                    </p>
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-white/10">
                  {card.external ? (
                    <a
                      href={card.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex w-full items-center justify-between rounded-full px-5 py-3 text-sm font-semibold transition-all ${
                        card.featured
                          ? "bg-brand-blue text-white hover:bg-[#0e63db] shadow-md shadow-brand-blue/30"
                          : "border border-white/15 bg-white/[0.04] text-white hover:border-brand-blue hover:bg-brand-blue/15"
                      }`}
                    >
                      <span>{card.ctaLabel}</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  ) : (
                    <Link
                      href={card.href}
                      className="inline-flex w-full items-center justify-between rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white hover:border-brand-blue hover:bg-brand-blue/15 transition-all"
                    >
                      <span>{card.ctaLabel}</span>
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
