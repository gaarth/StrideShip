"use client";

import { HelpCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

/**
 * Engineering strip. No fabricated numbers.
 * When benchmarks are measured, set BENCH values (and publish the method).
 * Until then tiles show "Benchmark pending".
 */
export const BENCH: { lookupMs: number | null; rfqSeconds: number | null; hardware: string } = {
  lookupMs: null,
  rfqSeconds: null,
  hardware: "named laptop CPU, results published per release",
};

export function LandingStats() {
  return (
    <section className="ss-stats sec ss-feature-surface" aria-labelledby="stats-h">
      <div className="wrap">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between" data-reveal>
          <div>
            <p className="eyebrow text-slate-600">Engineering, not adjectives</p>
            <h2 id="stats-h" className="ss-h2 mt-3 text-slate-900">
              Measured on a laptop, not a data centre.
            </h2>
          </div>

          <Dialog>
            <DialogTrigger asChild>
              <Button
                type="button"
                className="h-9 w-fit rounded-lg px-4 text-[12.5px] font-medium"
              >
                <HelpCircle data-icon="inline-start" className="size-3.5" />
                <span>Benchmark methodology</span>
              </Button>
            </DialogTrigger>
            <DialogContent className="glass-panel border-slate-200 text-slate-900 sm:max-w-md">
              <DialogHeader>
                <DialogTitle className="text-slate-900">How StrideShip measures local performance</DialogTitle>
                <DialogDescription className="text-slate-600">
                  We do not publish synthetic or extrapolated latency figures. Every benchmark tile reports real
                  measurements once verified on a named consumer laptop.
                </DialogDescription>
              </DialogHeader>
              <div className="flex flex-col gap-3 text-[13px] text-slate-600">
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <div className="font-semibold text-slate-900">Local Job Lookup (p95 ms)</div>
                  <p className="mt-1 text-slate-600">
                    Measured across 1,000 indexed local SQLite queries on a {BENCH.hardware}.
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <div className="font-semibold text-slate-900">RFQ-to-Quote Median (s)</div>
                  <p className="mt-1 text-slate-600">
                    Median over a fixed test corpus of WhatsApp threads, Outlook attachments, and multi-tab Excel sheets,
                    reported alongside field extraction accuracy.
                  </p>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="ss-stats__row" data-reveal>
          <div className="ss-stat">
            <div className="ss-stat__n mono">0</div>
            <p>cloud round-trips to look up a job, invoice, or past consignee.</p>
          </div>
          <div className="ss-stat">
            <div className="ss-stat__n mono">1</div>
            <p>local SQLite database file, on your office machine and owned by you.</p>
          </div>
          <div className="ss-stat">
            <div className="ss-stat__n mono">
              {BENCH.lookupMs ?? <span className="ss-stat__pending">—</span>}
              <small>ms p95</small>
            </div>
            <p>local job search.</p>
            {BENCH.lookupMs === null && (
              <Badge variant="outline" className="mt-3 rounded-full border-slate-200 bg-white/55 text-[11px] text-slate-600">
                Benchmark pending
              </Badge>
            )}
          </div>
          <div className="ss-stat">
            <div className="ss-stat__n mono">
              {BENCH.rfqSeconds ?? <span className="ss-stat__pending">—</span>}
              <small>s median</small>
            </div>
            <p>RFQ message to draft quote.</p>
            {BENCH.rfqSeconds === null && (
              <Badge variant="outline" className="mt-3 rounded-full border-slate-200 bg-white/55 text-[11px] text-slate-600">
                Benchmark pending
              </Badge>
            )}
          </div>
        </div>

        <p className="mono" style={{ fontSize: ".8125rem", color: "var(--t-ink-2)" }} data-reveal>
          Works offline · Every AI action logged · AI proposes, you approve
        </p>
      </div>
    </section>
  );
}
