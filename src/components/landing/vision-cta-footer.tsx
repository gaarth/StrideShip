import { BookDemoLink } from "@/components/sections/route-visuals";

export function LandingVision() {
  return (
    <section className="vision-feature" aria-labelledby="vision-h">
      <div className="wrap vision-feature__content" data-reveal>
        <div className="section-intro">
          <p className="kicker">Our vision</p>
          <h2 id="vision-h" className="ss-h2">The operating system for Indian trade.</h2>
          <p className="lede">Keep shipment data local, check it against your rules, and give your team the final say before filing.</p>
        </div>
        <ul className="vision-feature__facts">
          <li>Local-first · Rust + SQLite</li>
          <li>Built for ICEGATE, DGFT and Drawback workflows</li>
          <li>Every AI action is logged and approved</li>
        </ul>
      </div>
    </section>
  );
}

export function LandingCTA() {
  return (
    <section className="sec" aria-labelledby="cta-h">
      <div className="wrap route-end route-end--branded" data-reveal>
        <div>
          <h2 id="cta-h" className="ss-h2">Bring one real shipment.</h2>
          <p>We’ll run a redacted example through StrideShip with you.</p>
        </div>
        <BookDemoLink label="Book a 20-minute demo" />
      </div>
    </section>
  );
}
