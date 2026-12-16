import Image from "next/image";
import { ArrowDownRight } from "lucide-react";

const stats = [
  ["4", "Priority export sectors"],
  ["30+", "Active global markets"],
  ["24h", "Sourcing response time"],
  ["100%", "Production authority retained"],
];

export function ExportsHero() {
  return (
    <section id="hero" className="exports-hero dark" aria-labelledby="exports-title">
      <Image
        className="exports-hero__photo"
        src="/images/exports/processing.jpg"
        alt="Stainless steel tanks on a manufacturing floor"
        fill
        preload
        sizes="100vw"
      />
      <div className="wrap exports-hero__inner">
        <div className="exports-hero__copy">
          <p className="eyebrow">StrideShip Exports JV</p>
          <h1 id="exports-title" className="ss-display">Indian manufacturing, global buyers.</h1>
          <p className="lede">
            We connect Indian manufacturers and vetted international buyers through structured joint ventures.
            StrideShip handles sales, compliance, documentation, and logistics while manufacturers retain
            production authority.
          </p>
          <div className="exports-hero__actions">
            <a className="exports-button exports-button--primary" href="#inquiry-form">
              I’m an Indian manufacturer <ArrowDownRight aria-hidden size={17} />
            </a>
            <a className="exports-button" href="#inquiry-form">
              I’m an international buyer <ArrowDownRight aria-hidden size={17} />
            </a>
          </div>
        </div>
        <dl className="exports-hero__stats">
          {stats.map(([value, label]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd className="mono">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
