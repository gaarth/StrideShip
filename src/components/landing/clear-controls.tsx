"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, CheckCircle2, Lock, RotateCcw, SlidersHorizontal, ShieldCheck } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export function LandingClearControls() {
  const [approved, setApproved] = useState(false);

  return (
    <section className="ss-feature-surface py-20 md:py-28 border-y border-slate-200/70" aria-labelledby="controls-h">
      <div className="wrap">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="eyebrow text-slate-600">Human-in-the-loop governance</p>
          <h2 id="controls-h" className="ss-h2 mx-auto mt-3 text-slate-900">
            Clear controls for your team
          </h2>
          <p className="lede mx-auto mt-3 text-slate-600">
            StrideShip prepares the quote, the checklist diff, and the Drawback claim. Your team approves, and every
            action stays on record in local SQLite.
          </p>
        </motion.div>

        <div className="mt-14 flex flex-col gap-12 md:gap-16">
          {/* Row 1: Your firm's rules, followed */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-14"
          >
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 feature-preview p-6 sm:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-white/[0.04] blur-3xl"
              />
              <Card className="relative mx-auto max-w-md border-slate-200 bg-white p-5 text-[#0e1a24] shadow-[0_16px_35px_-20px_rgba(38,61,80,0.35)] ring-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[14px] font-semibold tracking-tight text-slate-900">
                    Quote draft · Q-0412
                  </span>
                  <span className="text-[11.5px] font-medium text-slate-500">Meridian Apparels</span>
                </div>

                <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <p className="text-[12px] leading-snug text-slate-700">
                    FCL quotes carry at least <strong className="font-semibold text-slate-900">12% margin</strong>.
                    Door delivery only when the shipper asks.
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1.5 rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10.5px] font-semibold text-emerald-800">
                    <SlidersHorizontal className="size-3" />
                    Rule #SOP-14 · Pricing
                  </span>
                </div>

                <div className="mt-3 flex items-center justify-between rounded-lg border border-emerald-200 bg-emerald-50/75 px-3 py-2 text-[12px]">
                  <span className="text-slate-600">Margin 8.4%</span>
                  <span className="font-semibold text-emerald-900">→ Raised to 12.0%</span>
                </div>

                <div className="mt-2 flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px]">
                  <span className="text-slate-700">Door delivery</span>
                  <span className="inline-flex items-center gap-1 font-medium text-slate-600">
                    <Check className="size-3.5 text-[#507460]" />
                    Left out, not asked for
                  </span>
                </div>

                <Separator className="my-3 bg-slate-200" />
                <div className="flex items-center justify-between text-[11px] text-slate-500">
                  <span>Draft follows your SOP · Ready for desk review</span>
                  <span className="mono">nvocc_a.xlsx:12</span>
                </div>
              </Card>
            </div>

            <div className="max-w-lg lg:pl-4">
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="rounded-full border-slate-200 bg-white/65 text-slate-600">
                  Pricing Rules
                </Badge>
                <Badge variant="outline" className="rounded-full border-slate-200 bg-white/65 text-slate-600">
                  Deterministic Checks
                </Badge>
              </div>
              <h3 className="mt-4 text-[1.85rem] font-semibold tracking-tight text-slate-900 md:text-[2.2rem]">
                Your firm&apos;s rules, followed
              </h3>
              <p className="mt-3 text-[1rem] leading-relaxed text-slate-600">
                We encode your SOPs, minimum margin floors, detention buffers, and CHA checklist rules straight into
                your local workspace. Every generated draft is checked against those rules before it appears on screen.
              </p>
              <ul className="mt-5 flex flex-col gap-2.5 text-[0.9rem] text-slate-600">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="size-4 shrink-0 text-[#507460]" />
                  <span>Cites exact workbook tab &amp; row on every freight component</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="size-4 shrink-0 text-[#507460]" />
                  <span>Prevents under-margin quoting and omitted port surcharges</span>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Row 2: You approve what goes out */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-14"
          >
            <div className="order-2 max-w-lg lg:order-1 lg:pr-4">
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="rounded-full border-slate-200 bg-white/65 text-slate-600">
                  Human Sign-Off
                </Badge>
                <Badge variant="outline" className="rounded-full border-slate-200 bg-white/65 text-slate-600">
                  Local Audit Trail
                </Badge>
              </div>
              <h3 className="mt-4 text-[1.85rem] font-semibold tracking-tight text-slate-900 md:text-[2.2rem]">
                You approve what goes out
              </h3>
              <p className="mt-3 text-[1rem] leading-relaxed text-slate-600">
                AI never emails a shipper or touches ICEGATE silently. Your team reviews the exact diff, edits any
                charge or HSN line, and clicks approve—writing an immutable local audit entry.
              </p>
              <div className="mt-5 flex items-center gap-3 text-[0.875rem] text-slate-600">
                <Lock className="size-4 text-slate-600" />
                <span>Try clicking &ldquo;Approve &amp; log&rdquo; on the right to see the sign-off gate.</span>
              </div>
            </div>

            <div className="order-1 relative overflow-hidden rounded-2xl border border-slate-200 feature-preview p-6 sm:p-10 lg:order-2">
              <Card className="relative mx-auto max-w-md border-slate-200 bg-white p-5 text-[#0e1a24] shadow-[0_16px_35px_-20px_rgba(38,61,80,0.35)] ring-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[14px] font-semibold tracking-tight text-slate-900">
                    Dispatch &amp; SB #INNSA1-0412
                  </span>
                  <Badge
                    variant="outline"
                    className={`rounded-full text-[11px] font-semibold ${
                      approved
                        ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                        : "border-amber-300 bg-amber-50 text-amber-800"
                    }`}
                  >
                    {approved ? "Approved" : "Waiting for you"}
                  </Badge>
                </div>

                <div className="mt-3 rounded-lg border border-slate-200 bg-slate-50 p-3.5">
                  <div className="text-[12.5px] font-medium text-slate-900">
                    2 × 40&apos;HC Nhava Sheva (INNSA) to Hamburg (DEHAM), USD 2,061 all-in · SB + DBK 610901 ready.
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
                    <span className="inline-flex items-center gap-1 rounded bg-white px-2 py-0.5 border border-slate-200 text-slate-700">
                      <ShieldCheck className="size-3 text-[#507460]" />
                      0 checklist errors
                    </span>
                    <span className="mono">Prepared locally · 14:38 IST</span>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-end gap-2">
                  {approved ? (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setApproved(false)}
                      className="rounded-lg border-slate-300 text-slate-700 hover:bg-slate-100"
                    >
                      <RotateCcw data-icon="inline-start" className="size-3.5" />
                      <span>Reset preview</span>
                    </Button>
                  ) : (
                    <>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => setApproved(true)}
                        className="rounded-lg border-slate-300 text-slate-700 hover:bg-slate-100"
                      >
                        Edit diff
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        onClick={() => setApproved(true)}
                        className="rounded-lg px-4"
                      >
                        Approve &amp; log
                      </Button>
                    </>
                  )}
                </div>

                <Separator className="my-3 bg-slate-200" />
                <div className="flex items-center justify-between text-[11.5px]">
                  <span className="text-slate-600">
                    {approved ? "Sent to Meridian Apparels + CHA queue" : "Nothing goes out until your team approves"}
                  </span>
                  <span className={`font-semibold ${approved ? "text-emerald-700" : "text-slate-400"}`}>
                    {approved ? "✓ Logged · Rohan R." : "Hold active"}
                  </span>
                </div>
              </Card>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
