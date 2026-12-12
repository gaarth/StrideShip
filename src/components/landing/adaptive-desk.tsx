"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, AlertTriangle, GitBranch, MessageSquareCode, ShieldAlert, ArrowRight, Check } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

const reviewStack = [
  {
    id: "held",
    tone: "risk" as const,
    status: "Held for review",
    title: "FOB value differs by USD 90 across CI & Packing List",
    detail: "Commercial Invoice USD 48,920 vs Packing List USD 48,830 · Line 03",
    footer: "Blocked from ICEGATE checklist export",
  },
  {
    id: "recommended",
    tone: "warn" as const,
    status: "Review recommended",
    title: "Net weight 4,820 kg in SB draft vs 4,280 kg on PL",
    detail: "Possible transposed digits caught · Drawback cap impacted by ₹4,210",
    footer: "Waiting for Rohan (CHA Lead)",
  },
  {
    id: "ready",
    tone: "ok" as const,
    status: "Ready to file",
    title: "SB #INNSA1-0412 · Meridian Apparels · Margin & DBK verified",
    detail: "All 4 documents reconciled · e-Sanchit PDF/A-1b bundle signed",
    footer: "Reviewed & approved by your team",
  },
];

export function LandingAdaptiveDesk() {
  const [activeReviewIdx, setActiveReviewIdx] = useState(2);
  const [selectedRuleNode, setSelectedRuleNode] = useState<"intake" | "lane" | "sheet" | "gate">("sheet");

  const ruleNotes: Record<typeof selectedRuleNode, string> = {
    intake: "Watches WhatsApp desk groups & Outlook shared inbox locally.",
    lane: "Matches port pairs (INNSA → DEHAM) and container equipment (40'HC).",
    sheet: "Cites exact file, sheet tab & row from verified NVOCC workbooks.",
    gate: "Holds draft for CHA / Pricing lead before anything leaves the office.",
  };

  return (
    <section className="ss-feature-surface py-20 md:py-28 border-b border-slate-200/70" aria-labelledby="adapt-h">
      <div className="wrap">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="eyebrow text-slate-600">Built for live freight desks</p>
          <h2 id="adapt-h" className="ss-h2 mt-3 text-slate-900">
            Adapts to the changes in your work
          </h2>
          <p className="lede mt-4 text-slate-600">
            We configure StrideShip around your port lanes, SOPs, and CHA checklists—and recalibrate cleanly as
            carrier surcharges and firm rules move.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-12 md:gap-16">
          {/* Card 1: Collaborative by design */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.05 }}
          >
            <Card className="ss-feature-row grid items-center gap-6 bg-transparent p-0 text-slate-900 shadow-none ring-0 md:grid-cols-2 md:gap-12">
              <div className="relative flex min-h-72 flex-col justify-center overflow-hidden rounded-2xl border border-slate-200 feature-preview p-4 text-[#0e1a24]">
                <div
                  className="pointer-events-none absolute inset-0 opacity-45"
                  style={{
                    backgroundImage: "radial-gradient(rgba(14,26,36,0.14) 1px, transparent 1px)",
                    backgroundSize: "14px 14px",
                  }}
                />
                <div className="relative rounded-xl border border-slate-200/90 bg-white p-4 shadow-[0_12px_32px_-12px_rgba(14,26,36,0.2)]">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="flex size-7 items-center justify-center rounded-md bg-slate-200 text-[10px] font-semibold text-slate-900">
                        MA
                      </span>
                      <div>
                        <div className="text-[12.5px] font-semibold leading-tight text-slate-900">
                          Meridian Apparels
                        </div>
                        <div className="text-[10.5px] text-slate-500">Booking #SS-0412 · Account update</div>
                      </div>
                    </div>
                    <Badge className="h-5 rounded-md bg-slate-100 px-2 text-[10px] font-medium text-slate-700 hover:bg-slate-100">
                      POD changed
                    </Badge>
                  </div>

                  <p className="mt-3 text-[12px] font-medium leading-snug text-slate-800">
                    Discharge shifted from Hamburg to Rotterdam. CFS gate-in requires updated VGM cut-off.
                  </p>

                  <Separator className="my-3 bg-slate-200/80" />

                  <div className="mb-2 text-[10px] font-medium uppercase tracking-wider text-slate-400">
                    Synced across all active desks
                  </div>
                  <div className="flex flex-col gap-1.5">
                    {[
                      { code: "PR", label: "Arjun · Pricing desk", state: "Recalculated" },
                      { code: "CH", label: "Rohan · Customs / CHA", state: "SB Updated" },
                      { code: "OP", label: "Meera · CFS & Trucking", state: "Confirmed" },
                    ].map((row) => (
                      <div
                        key={row.code}
                        className="flex items-center justify-between rounded-lg border border-slate-200/80 bg-slate-50/70 px-2.5 py-1.5 text-[11px]"
                      >
                        <div className="flex items-center gap-2">
                          <span className="mono rounded bg-slate-200/80 px-1.5 py-0.5 text-[9.5px] font-semibold text-slate-700">
                            {row.code}
                          </span>
                          <span className="font-medium text-slate-800">{row.label}</span>
                        </div>
                        <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
                          {row.state}
                          <CheckCircle2 className="size-3.5" />
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <CardContent className="max-w-md px-0 py-0">
                <h3 className="text-[1.65rem] md:text-[2rem] font-semibold tracking-tight text-slate-900">Collaborative by design</h3>
                <p className="mt-2 text-[0.9rem] leading-relaxed text-slate-600">
                  StrideShip carries shipment context across WhatsApp, Outlook, and CHA desks—so exceptions are
                  caught once and approved together before anything files.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Card 2: Built around your firm */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.12 }}
          >
            <Card className="ss-feature-row ss-feature-row--reverse grid items-center gap-6 bg-transparent p-0 text-slate-900 shadow-none ring-0 md:grid-cols-2 md:gap-12">
              <div className="relative flex min-h-72 flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 feature-preview p-4 text-[#0e1a24]">
                <div
                  className="pointer-events-none absolute inset-0 opacity-45"
                  style={{
                    backgroundImage: "radial-gradient(rgba(14,26,36,0.14) 1px, transparent 1px)",
                    backgroundSize: "14px 14px",
                  }}
                />
                <div className="relative my-auto flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedRuleNode("intake")}
                    className={`flex items-center gap-2.5 self-start rounded-xl border bg-white px-3 py-2 text-left text-[11.5px] font-medium shadow-sm transition-all cursor-pointer ${
                      selectedRuleNode === "intake"
                        ? "border-slate-900 ring-2 ring-slate-900/10"
                        : "border-slate-200 hover:border-slate-400"
                    }`}
                  >
                    <span className="flex size-5 items-center justify-center rounded-md bg-slate-200 text-slate-900">
                      <MessageSquareCode className="size-3" />
                    </span>
                    <span>When a quote request lands</span>
                  </button>

                  <div className="ml-5 h-3 w-px bg-slate-300" />

                  <button
                    type="button"
                    onClick={() => setSelectedRuleNode("lane")}
                    className={`ml-3 flex items-center gap-2 self-start rounded-xl border bg-white px-3 py-2 text-left text-[11.5px] shadow-sm transition-all cursor-pointer ${
                      selectedRuleNode === "lane"
                        ? "border-slate-900 ring-2 ring-slate-900/10"
                        : "border-slate-200 hover:border-slate-400"
                    }`}
                  >
                    <GitBranch className="size-3.5 text-slate-600" />
                    <span className="text-slate-500">Filter</span>
                    <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10.5px] font-medium text-slate-700">
                      Lane
                    </span>
                    <span className="mono font-semibold text-slate-900">INNSA → DEHAM</span>
                  </button>

                  <div className="ml-8 h-3 w-px bg-slate-300" />

                  <button
                    type="button"
                    onClick={() => setSelectedRuleNode("sheet")}
                    className={`ml-6 flex items-center gap-2 self-start rounded-xl border bg-white px-3 py-2 text-left text-[11.5px] shadow-sm transition-all cursor-pointer ${
                      selectedRuleNode === "sheet"
                        ? "border-slate-900 ring-2 ring-slate-900/10"
                        : "border-slate-200 hover:border-slate-400"
                    }`}
                  >
                    <span className="text-slate-500">Quote from</span>
                    <span className="mono rounded bg-emerald-50 px-1.5 py-0.5 text-[10.5px] font-semibold text-emerald-800 border border-emerald-200">
                      NVOCC A · Row 12
                    </span>
                  </button>

                  <div className="ml-11 h-3 w-px bg-slate-300" />

                  <button
                    type="button"
                    onClick={() => setSelectedRuleNode("gate")}
                    className={`ml-9 flex items-center gap-2 self-start rounded-xl border bg-white px-3 py-2 text-left text-[11.5px] shadow-sm transition-all cursor-pointer ${
                      selectedRuleNode === "gate"
                        ? "border-slate-900 ring-2 ring-slate-900/10"
                        : "border-slate-200 hover:border-slate-400"
                    }`}
                  >
                    <span className="text-slate-500">Require</span>
                    <span className="rounded bg-slate-200 px-2 py-0.5 text-[10.5px] font-semibold text-slate-900">
                      Pricing &amp; CHA lead
                    </span>
                  </button>
                </div>

                <div className="relative mt-2 rounded-lg border border-slate-200/80 bg-white/90 px-3 py-2 text-[11px] text-slate-600">
                  {ruleNotes[selectedRuleNode]}
                </div>
              </div>

              <CardContent className="max-w-md px-0 py-0">
                <h3 className="text-[1.65rem] md:text-[2rem] font-semibold tracking-tight text-slate-900">Built around your firm</h3>
                <p className="mt-2 text-[0.9rem] leading-relaxed text-slate-600">
                  Configure StrideShip from your own SOPs, margin floors, and customs escalation rules—tested on real
                  shipments before expanding to the full desk.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Card 3: Monitored before filing */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="ss-feature-row grid items-center gap-6 bg-transparent p-0 text-slate-900 shadow-none ring-0 md:grid-cols-2 md:gap-12">
              <div className="relative flex min-h-72 flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 feature-preview p-4 text-[#0e1a24]">
                <div
                  className="pointer-events-none absolute inset-0 opacity-45"
                  style={{
                    backgroundImage: "radial-gradient(rgba(14,26,36,0.14) 1px, transparent 1px)",
                    backgroundSize: "14px 14px",
                  }}
                />

                <div className="relative flex items-center justify-between text-[11px] font-semibold text-slate-700">
                  <span>Pre-Filing Gate · Click to inspect</span>
                  <span className="mono text-[10px] text-slate-500">3 checks</span>
                </div>

                <div className="relative my-auto flex flex-col gap-2">
                  {reviewStack.map((item, idx) => {
                    const isActive = idx === activeReviewIdx;
                    const badgeStyle =
                      item.tone === "risk"
                        ? "bg-red-50 text-red-700 border-red-200"
                        : item.tone === "warn"
                        ? "bg-amber-50 text-amber-800 border-amber-200"
                        : "bg-emerald-50 text-emerald-700 border-emerald-200";
                    const Icon =
                      item.tone === "risk" ? ShieldAlert : item.tone === "warn" ? AlertTriangle : Check;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveReviewIdx(idx)}
                        className={`w-full rounded-xl border bg-white p-3 text-left transition-all cursor-pointer ${
                          isActive
                            ? "border-slate-900 shadow-[0_12px_28px_-10px_rgba(14,26,36,0.22)] scale-[1.01]"
                            : "border-slate-200/90 opacity-78 hover:opacity-100"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[10.5px] font-semibold ${badgeStyle}`}
                          >
                            <Icon className="size-3" />
                            {item.status}
                          </span>
                          <span className="mono text-[10px] text-slate-400">0{idx + 1}</span>
                        </div>
                        <div className="mt-1.5 text-[12px] font-semibold leading-snug text-slate-900">
                          {item.title}
                        </div>
                        {isActive && (
                          <div className="mt-1.5 border-t border-slate-100 pt-1.5 text-[10.5px] text-slate-600">
                            <div>{item.detail}</div>
                            <div className="mt-1 font-medium text-slate-800">→ {item.footer}</div>
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="relative flex items-center justify-between text-[10.5px] text-slate-500">
                  <span>Every edit logged locally in SQLite</span>
                  <ArrowRight className="size-3.5" />
                </div>
              </div>

              <CardContent className="max-w-md px-0 py-0">
                <h3 className="text-[1.65rem] md:text-[2rem] font-semibold tracking-tight text-slate-900">Audited before filing</h3>
                <p className="mt-2 text-[0.9rem] leading-relaxed text-slate-600">
                  Every discrepancy is flagged with source provenance and held until a human signs off—nothing hits
                  ICEGATE or a customer inbox unverified.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
