"use client";

import { useState } from "react";
import { Play, Pause } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const CAPS = [
  {
    idx: "01",
    title: "RFQ & rate aggregation",
    promise: "Emails, WhatsApps and carrier sheets become one comparable quote.",
    tag: "Pricing Desk",
    specs: [
      "Inputs: email, WhatsApp, PDF and XLSX rate sheets",
      "Output: quote draft with the source row behind every rate",
      "Enforces firm margin floors & detention free-day minimums",
      "Nothing leaves the desk without your approval",
    ],
    tile: (
      <div className="tm">
        <div className="row a1">
          <b>WhatsApp</b>
          <span>1×40HC Tiruppur → Hamburg</span>
        </div>
        <div className="row a2">
          <b>NVOCC A</b>
          <span className="mono">USD 2,140 (Row 12)</span>
        </div>
        <div className="row a3">
          <b>NVOCC B</b>
          <span className="mono">USD 2,215 (PDF p2)</span>
        </div>
        <div className="row a4 pulse" style={{ background: "var(--ok-wash)", borderColor: "#8bc7a6" }}>
          <b>Quote drafted</b>
          <span className="mono">✓ awaiting approval</span>
        </div>
      </div>
    ),
  },
  {
    idx: "02",
    title: "Customs, ICEGATE & DBK",
    promise: "Shipping Bills and Bills of Entry checked before you file.",
    tag: "Customs & CHA",
    specs: [
      "Invoice, packing list and SB draft cross-checked field by field",
      "Duty Drawback schedule validation, Advance Authorisation & EPCG tracking",
      "e-Sanchit PDF/A-1b, DPI, and document-code pre-flight audit",
      "ICEGATE connectivity is in build, and every flag shows its exact rule",
    ],
    tile: (
      <div className="tm">
        <div className="row a1">
          <b>FOB value</b>
          <span className="flip mono">
            <span className="w chip chip-risk">✕ mismatch</span>
            <span className="g chip chip-ok">✓ matched</span>
          </span>
        </div>
        <div className="row a2">
          <b>Net weight</b>
          <span className="flip mono">
            <span className="w chip chip-warn">▲ review</span>
            <span className="g chip chip-ok">✓ matched</span>
          </span>
        </div>
        <div className="row a3">
          <b>DBK wording</b>
          <span className="flip mono">
            <span className="w chip chip-risk">✕ differs</span>
            <span className="g chip chip-ok">✓ matches</span>
          </span>
        </div>
        <div className="row a4">
          <b>Audit log</b>
          <span className="mono">3 actions recorded</span>
        </div>
      </div>
    ),
  },
  {
    idx: "03",
    title: "Company Brain",
    promise: "What your best operator knows, searchable by everyone.",
    tag: "Local Memory",
    specs: [
      "Indexed locally from past jobs, consignee emails, and port SOPs",
      "Every answer cites its exact source job ID and date",
      "New operators see special port, CoO, or packaging rules immediately",
      "Stays on your hardware with zero third-party model retention",
    ],
    tile: (
      <div className="tm">
        <div className="prompt mono a1">› Which consignee needs a CoO for Hamburg?</div>
        <div className="ans a2">
          Meridian Apparels needs a Chamber Certificate of Origin for EU shipments. Raised on the last 3 jobs.
        </div>
        <div className="cite mono a3">Job EXP-0388 · email 14 Nov</div>
        <div className="cite mono a4">SOP: EU documents · v3</div>
      </div>
    ),
  },
];

export function LandingCapabilities() {
  const [playingIdx, setPlayingIdx] = useState<string | null>(null);

  return (
    <section id="capabilities" className="ss-cap sec" aria-labelledby="cap-h">
      <div className="wrap">
        <div className="ss-cap__head" data-reveal>
          <p className="eyebrow">Core capabilities</p>
          <h2 id="cap-h" className="ss-h2">
            Quote it. Clear it. Remember it.
          </h2>
          <p className="lede">Three jobs that eat a forwarder&apos;s week, handled inside one local system.</p>
        </div>

        <Accordion type="single" collapsible defaultValue="01" className="border-t border-[#b4c3d4]">
          {CAPS.map((c) => {
            const isPlaying = playingIdx === c.idx;
            return (
              <AccordionItem key={c.idx} value={c.idx} className="border-b border-[#b4c3d4]">
                <AccordionTrigger className="grid grid-cols-[44px_1fr_24px] items-center gap-4 py-7 text-left hover:no-underline md:grid-cols-[56px_1fr_24px]">
                  <span className="mono text-[0.9rem] font-medium text-[#66727d]">{c.idx}</span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="text-[1.35rem] font-semibold tracking-tight text-[#0e1a24] md:text-[1.9rem]">
                        {c.title}
                      </span>
                      <Badge
                        variant="outline"
                        className="rounded-full border-[#b4c3d4] bg-white/75 text-[11px] font-medium text-[#3b4a57]"
                      >
                        {c.tag}
                      </Badge>
                    </div>
                    <p className="mt-1 text-[0.95rem] font-normal text-[#3b4a57]">{c.promise}</p>
                  </div>
                </AccordionTrigger>

                <AccordionContent className="pb-8 pt-1">
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-[56px_1.1fr_1fr] md:gap-8">
                    <div className="hidden md:block" />

                    <div
                      className={`ss-tile ${isPlaying ? "is-on" : ""}`}
                      tabIndex={0}
                      aria-label={`${c.title} preview`}
                    >
                      {c.tile}
                      <div className="absolute right-3 bottom-2.5 flex items-center gap-2">
                        <Button
                          type="button"
                          size="xs"
                          onClick={() => setPlayingIdx(isPlaying ? null : c.idx)}
                          className="glass-tile h-7 rounded-lg px-2.5 text-[10.5px] font-medium"
                        >
                          {isPlaying ? <Pause className="size-2.5" /> : <Play className="size-2.5" />}
                          <span>{isPlaying ? "Pause" : "Replay"}</span>
                        </Button>
                      </div>
                    </div>

                    <ul className="mono flex flex-col justify-center gap-3 text-[0.82rem]">
                      {c.specs.map((s) => (
                        <li
                          key={s}
                          className="flex gap-2.5 border-b border-dashed border-[#b4c3d4] pb-3 text-[#3b4a57] last:border-b-0 last:pb-0"
                        >
                          <span className="font-semibold text-[#0d0d0d]">→</span>
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </div>
    </section>
  );
}
