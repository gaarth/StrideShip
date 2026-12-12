"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, ShieldCheck, Cpu, FileSearch2, MessagesSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const heroModules = [
  {
    code: "01",
    title: "Messy Intake",
    desc: "WhatsApp RFQs, Outlook threads & voice notes",
    icon: MessagesSquare,
  },
  {
    code: "02",
    title: "Tariff Matrix",
    desc: "NVOCC PDFs, multi-tab Excel & margin floors",
    icon: FileSearch2,
  },
  {
    code: "03",
    title: "Customs Pre-Check",
    desc: "ICEGATE SB/BoE, DBK, RoDTEP & e-Sanchit",
    icon: ShieldCheck,
  },
  {
    code: "04",
    title: "Local-First Core",
    desc: "Rust + SQLite on your machine, zero cloud lag",
    icon: Cpu,
  },
];

export function LandingHero() {
  return (
    <section className="ss-hero dark" id="hero" aria-labelledby="hero-h">
      <div className="ss-hero__img">
        {/* Full 3840x2160 master */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/landing/hero-desktop.jpg?v=3840"
          alt="Container ship alongside a quay under gantry cranes at blue hour"
          width={3840}
          height={2160}
          fetchPriority="high"
          decoding="async"
        />
      </div>

      <div className="ss-hero__inner justify-between pb-6 md:pb-8">
        <div className="my-auto pt-12 md:pt-8">
          <div className="ss-hero__copy">

            <motion.h1
              id="hero-h"
              className="ss-display"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            >
              From RFQ to Shipping Bill, without re-keying.
            </motion.h1>

            <motion.p
              className="lede"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            >
              StrideShip reads your emails and WhatsApps, normalises carrier rate sheets, audits your ICEGATE
              filing and Drawback claim, and waits for your sign-off. It runs locally on your desk machine so
              every check is instant.
            </motion.p>

            <motion.div
              className="ss-hero__cta"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            >
              <Button
                asChild
                className="h-12 rounded-xl px-6 text-[0.95rem] font-semibold"
              >
                <Link href="/book-a-demo">
                  <span>Book a 20-minute demo</span>
                  <ArrowUpRight data-icon="inline-end" className="size-4" />
                </Link>
              </Button>

              <Button
                asChild
                className="h-12 rounded-xl px-6 text-[0.95rem] font-medium"
              >
                <a href="#see-it">
                  <span>Watch a Shipping Bill get checked</span>
                  <ArrowDown data-icon="inline-end" className="size-4" />
                </a>
              </Button>
            </motion.div>

            <motion.p
              className="ss-hero__trust"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <span>Local-first · Rust + SQLite</span>
              <span>Works offline at ports &amp; ICDs</span>
              <span>AI proposes, your team approves</span>
            </motion.p>
          </div>
        </div>

        {/* Bottom operational strip — Raft-style dense clarity */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
          className="hidden lg:grid w-full grid-cols-4 gap-3 pt-4"
        >
          {heroModules.map((m) => {
            const Icon = m.icon;
            return (
              <div
                key={m.code}
                className="glass-panel flex items-start gap-3 rounded-xl px-4 py-3.5"
              >
                <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg border border-slate-300/70 bg-white/65 text-slate-700">
                  <Icon className="size-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[13.5px] font-semibold tracking-tight">{m.title}</p>
                  <p className="mt-0.5 text-[12px] leading-snug text-slate-700">{m.desc}</p>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
