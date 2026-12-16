"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

const STEPS = [
  { n: "01", t: "A WhatsApp arrives" },
  { n: "02", t: "Rates come from your own sheets" },
  { n: "03", t: "The Shipping Bill is checked before it is filed" },
  { n: "04", t: "Drawback is validated, then tracked" },
];

const TICKER_LABELS = ["fields extracted", "rate rows matched", "findings", "DBK checks"];
const TICKER_BY_STEP = [
  [7, 0, 0, 0],
  [7, 9, 0, 0],
  [7, 9, 2, 0],
  [7, 9, 2, 1],
];

function getPinGeometry(stage: HTMLDivElement, sticky: HTMLDivElement) {
  if (!stage.hasAttribute("data-pinned")) return;
  const top = Number.parseFloat(window.getComputedStyle(sticky).top);
  const travel = stage.offsetHeight - sticky.offsetHeight;
  return { distance: top - stage.getBoundingClientRect().top, travel };
}

export function LandingShowcase() {
  const [step, setStep] = useState(1);
  const stageRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);

  const go = (next: number) => {
    setStep(next);
    const stage = stageRef.current;
    const sticky = stickyRef.current;
    const fill = fillRef.current;
    if (!stage || !sticky || !fill) return;

    const geometry = getPinGeometry(stage, sticky);
    if (geometry && geometry.distance >= 0 && geometry.distance <= geometry.travel) {
      const midpoint = (next - 0.5) / STEPS.length;
      window.scrollTo({ top: window.scrollY - geometry.distance + geometry.travel * midpoint, behavior: "instant" });
    } else {
      fill.style.transform = `scaleY(${next / STEPS.length})`;
    }

    if (document.activeElement?.closest(".ss-pane")) {
      document.getElementById(`tab-${next}`)?.focus({ preventScroll: true });
    }
  };

  useEffect(() => {
    const stage = stageRef.current;
    const sticky = stickyRef.current;
    const fill = fillRef.current;
    if (!stage || !sticky || !fill) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce), (max-width: 560px)");
    let frame = 0;
    let previousProgress: number | undefined;

    const update = () => {
      frame = 0;
      const geometry = getPinGeometry(stage, sticky);
      if (!geometry) return;
      const progress = Math.min(1, Math.max(0, geometry.distance / geometry.travel));
      if (progress === previousProgress) return;
      previousProgress = progress;
      fill.style.transform = `scaleY(${progress})`;
      setStep(Math.min(STEPS.length, Math.floor(progress * STEPS.length) + 1));
    };

    const queueUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    const measure = () => {
      const height = sticky.offsetHeight;
      sticky.style.setProperty("--show-height", `${height}px`);
      const pinned = !preference.matches && height + 112 <= document.documentElement.clientHeight;
      stage.toggleAttribute("data-pinned", pinned);
      if (!pinned) previousProgress = undefined;
      queueUpdate();
    };

    const sizeObserver = new ResizeObserver(measure);
    sizeObserver.observe(sticky);
    measure();
    window.addEventListener("scroll", queueUpdate, { passive: true });
    window.addEventListener("resize", measure);
    preference.addEventListener("change", measure);
    return () => {
      sizeObserver.disconnect();
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queueUpdate);
      window.removeEventListener("resize", measure);
      preference.removeEventListener("change", measure);
    };
  }, []);

  const onKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const offset = ["ArrowDown", "ArrowRight"].includes(e.key) ? 1
      : ["ArrowUp", "ArrowLeft"].includes(e.key) ? -1 : 0;
    if (!offset) return;
    e.preventDefault();
    const next = (step - 1 + offset + STEPS.length) % STEPS.length;
    go(next + 1);
    e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus({ preventScroll: true });
  };

  return (
    <section
      id="see-it"
      className="ss-show sec"
      data-step={step}
      aria-labelledby="show-h"
    >
      <div className="wrap ss-show__head" data-reveal>
        <p className="eyebrow">See it work</p>
        <h2 id="show-h" className="ss-h2">
          One shipment, four checks, nothing filed without your approval.
        </h2>
      </div>

      <div className="wrap ss-show__stage" ref={stageRef}>
        <div className="ss-show__sticky" ref={stickyRef}>
          <div className="ss-show__grid">
            <div
              className="ss-steps"
              role="tablist"
              aria-orientation="vertical"
              aria-label="Workflow steps"
              onKeyDown={onKey}
            >
              {STEPS.map((s, i) => (
                <button
                  key={s.n}
                  type="button"
                  role="tab"
                  id={`tab-${i + 1}`}
                  aria-selected={step === i + 1}
                  aria-controls="show-win"
                  tabIndex={step === i + 1 ? 0 : -1}
                  className="ss-step"
                  onClick={() => go(i + 1)}
                >
                  <span className="eyebrow">{s.n}</span>
                  <span className="ss-step__t">{s.t}</span>
                </button>
              ))}
            </div>

            <div className="ss-show__preview">
              <div className="ss-show__progress" aria-hidden="true"><span ref={fillRef} /></div>
              <div className="ss-win" id="show-win" role="tabpanel" aria-labelledby={`tab-${step}`}>
                <div className="ss-win__bar">
                  <span className="ss-win__dots" aria-hidden>
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="ss-win__title mono">StrideShip · Job EXP-0412</span>
                </div>

                <div className="ss-win__body">
                  {/* Agent rail */}
                  <div className="ss-rail">
                    <div className="ss-pane" data-s="1" inert={step !== 1}>
                      <p className="ss-agent">
                        <i /> RFQ Intake Agent
                      </p>
                      <div className="ss-wa">
                        Need FCL <mark>1x40HC</mark> <mark>Tiruppur</mark> to <mark>Hamburg</mark>,{" "}
                        <mark>cotton knit tees</mark>, ready <mark>18 Dec</mark>. Rate?
                        <small>WhatsApp · 10:42</small>
                      </div>
                      <ul className="ss-check">
                        <li className="ok">
                          <b>✓</b> Mode, ports, equipment found
                        </li>
                        <li className="ok">
                          <b>✓</b> Commodity and ready date found
                        </li>
                        <li className="ok">
                          <b>✓</b> Matched to consignee history
                        </li>
                      </ul>
                      <div className="ss-actions">
                        <Button type="button" size="xs" onClick={() => go(2)} className="rounded-md">
                          Create RFQ →
                        </Button>
                        <Button type="button" size="xs" variant="outline" onClick={() => go(2)} className="rounded-md">
                          Edit
                        </Button>
                      </div>
                    </div>

                    <div className="ss-pane" data-s="2" inert={step !== 2}>
                      <p className="ss-agent">
                        <i /> Rate Aggregator
                      </p>
                      <ul className="ss-files mono">
                        <li>
                          <span>nvocc_a_dec.xlsx</span>
                          <span>3 rows</span>
                        </li>
                        <li>
                          <span>nvocc_b_rates.pdf</span>
                          <span>4 rows</span>
                        </li>
                        <li>
                          <span>Email · NVOCC C</span>
                          <span>2 rows</span>
                        </li>
                      </ul>
                      <ul className="ss-check">
                        <li className="ok">
                          <b>✓</b> Sheets parsed, validity dates read
                        </li>
                        <li className="ok">
                          <b>✓</b> Every rate keeps its source row
                        </li>
                      </ul>
                      <div className="ss-actions">
                        <Button type="button" size="xs" onClick={() => go(3)} className="rounded-md">
                          Draft quote →
                        </Button>
                        <Button type="button" size="xs" variant="outline" onClick={() => go(3)} className="rounded-md">
                          Why this rate?
                        </Button>
                      </div>
                    </div>

                    <div className="ss-pane" data-s="3" inert={step !== 3}>
                      <p className="ss-agent">
                        <i /> Customs Agent
                      </p>
                      <ul className="ss-check">
                        <li className="ok">
                          <b>✓</b> Invoice ↔ packing list pieces
                        </li>
                        <li className="ok">
                          <b>✓</b> IEC and GSTIN present
                        </li>
                        <li className="ok">
                          <b>✓</b> HS 6109 10 00 fits description
                        </li>
                        <li className="rk">
                          <b>✕</b> FOB differs from invoice
                        </li>
                        <li className="wn">
                          <b>▲</b> Net weight differs from packing list
                        </li>
                      </ul>
                      <div className="ss-tool mono">
                        check_sb(draft_id) → <em>2 findings</em>
                      </div>
                      <div className="ss-actions">
                        <Button type="button" size="xs" onClick={() => go(4)} className="rounded-md">
                          Accept fixes →
                        </Button>
                        <Button type="button" size="xs" variant="outline" onClick={() => go(4)} className="rounded-md">
                          Edit
                        </Button>
                      </div>
                    </div>

                    <div className="ss-pane" data-s="4" inert={step !== 4}>
                      <p className="ss-agent">
                        <i /> DBK Agent
                      </p>
                      <ul className="ss-check">
                        <li className="ok">
                          <b>✓</b> Schedule item located
                        </li>
                        <li className="ok">
                          <b>✓</b> Wording matched to schedule
                        </li>
                        <li className="ok">
                          <b>✓</b> Advance Authorisation linked, balance OK
                        </li>
                      </ul>
                      <div className="ss-tool mono">
                        dbk_validate(sb_id) → <em>matches</em>
                      </div>
                      <div className="ss-actions">
                        <Button type="button" size="xs" onClick={() => go(1)} className="rounded-md">
                          Approve &amp; file
                        </Button>
                        <Button type="button" size="xs" variant="outline" onClick={() => go(3)} className="rounded-md">
                          Hold
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Document canvas */}
                  <div className="ss-canvas">
                    <div className="ss-pane" data-s="1" inert={step !== 1}>
                      <div className="ss-canvas__h">
                        <strong>RFQ draft</strong>
                        <span className="chip chip-ok">● Extracted 7/7 fields</span>
                      </div>
                      <div className="ss-fields ss-fields--in">
                        {[
                          ["Mode", "Sea FCL"],
                          ["Equipment", "40HC × 1"],
                          ["Port of loading", "INMAA / INTUT"],
                          ["Port of discharge", "DEHAM"],
                          ["Commodity", "Cotton knit T-shirts"],
                          ["Cargo ready", "18-Dec"],
                          ["Source", "WhatsApp"],
                        ].map(([k, v], i) => (
                          <div key={k} className="ss-field" style={{ "--i": i } as React.CSSProperties}>
                            <span>{k}</span>
                            <b>{v}</b>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="ss-pane" data-s="2" inert={step !== 2}>
                      <div className="ss-canvas__h">
                        <strong>Rate comparison</strong>
                        <span className="chip chip-warn">▲ Quote awaiting approval</span>
                      </div>
                      <div className="ss-table-scroll">
                        <table className="ss-table">
                        <thead>
                          <tr>
                            <th>Carrier</th>
                            <th>Transit</th>
                            <th>All-in</th>
                            <th>Valid till</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="best">
                            <td>
                              NVOCC A
                              <br />
                              <span className="ss-src mono">nvocc_a_dec.xlsx · row 12</span>
                            </td>
                            <td className="mono">24 d</td>
                            <td className="mono">USD 2,140</td>
                            <td className="mono">31-Dec</td>
                          </tr>
                          <tr>
                            <td>
                              NVOCC B
                              <br />
                              <span className="ss-src mono">nvocc_b_rates.pdf · p2</span>
                            </td>
                            <td className="mono">27 d</td>
                            <td className="mono">USD 2,215</td>
                            <td className="mono">15-Jan</td>
                          </tr>
                          <tr>
                            <td>
                              NVOCC C
                              <br />
                              <span className="ss-src mono">email · 09 Dec</span>
                            </td>
                            <td className="mono">29 d</td>
                            <td className="mono">USD 2,260</td>
                            <td className="mono">20-Dec</td>
                          </tr>
                        </tbody>
                        </table>
                      </div>
                      <p className="ss-src">
                        Sample rates. Cheapest valid rate flagged; every figure links to its source row.
                      </p>
                    </div>

                    <div className="ss-pane" data-s="3" inert={step !== 3}>
                      <div className="ss-canvas__h">
                        <strong>Shipping Bill draft</strong>
                        <span className="chip chip-risk">✕ 2 findings</span>
                      </div>
                      <div className="ss-fields">
                        <div className="ss-field">
                          <span>Port code</span>
                          <b>INNSA1</b>
                        </div>
                        <div className="ss-field">
                          <span>HS code</span>
                          <b>6109 10 00</b>
                        </div>
                        <div className="ss-field hl-r">
                          <span>FOB value</span>
                          <b>USD 18,540.00</b>
                          <em className="why mono">Invoice says 18,450.00</em>
                        </div>
                        <div className="ss-field hl-w">
                          <span>Net weight</span>
                          <b>4,820 kg</b>
                          <em className="why mono">Packing list says 4,280 kg</em>
                        </div>
                        <div className="ss-field">
                          <span>Quantity</span>
                          <b>12,000 PCS</b>
                        </div>
                        <div className="ss-field">
                          <span>IEC</span>
                          <b>Present</b>
                        </div>
                      </div>
                      <p className="ss-src">
                        Two transposed digits caught before filing. Suggested fixes wait for your approval.
                      </p>
                    </div>

                    <div className="ss-pane" data-s="4" inert={step !== 4}>
                      <div className="ss-canvas__h">
                        <strong>Duty drawback and licences</strong>
                        <span className="chip chip-ok">✓ DBK validated</span>
                      </div>
                      <div className="ss-fields">
                        <div className="ss-field hl-ok">
                          <span>Schedule wording</span>
                          <b>Matches</b>
                        </div>
                        <div className="ss-field">
                          <span>Claim estimate</span>
                          <b>₹ 1,42,300</b>
                        </div>
                        <div className="ss-field">
                          <span>Advance Authorisation</span>
                          <b>AA-SAMPLE-001</b>
                        </div>
                        <div className="ss-field">
                          <span>Balance</span>
                          <b>Within limit</b>
                        </div>
                      </div>
                      <ol className="ss-timeline mono">
                        <li className="done">Checked</li>
                        <li>Filed</li>
                        <li>LEO</li>
                        <li>Shipped</li>
                        <li>DBK credited</li>
                      </ol>
                      <p className="ss-src">Sample figures. Audit log records every agent action and your approval.</p>
                    </div>
                  </div>
                </div>

                <div className="ss-ticker mono" aria-live="polite">
                  {TICKER_LABELS.map((k, i) => (
                    <span key={k}>
                      {k} <b>{TICKER_BY_STEP[step - 1][i]}</b>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
