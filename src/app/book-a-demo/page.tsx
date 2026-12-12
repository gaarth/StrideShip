import type { Metadata } from "next";
import Link from "next/link";
import { DemoForm } from "@/components/landing/cta-form";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Book a demo",
  description: "Walk through a freight, customs, or trade finance workflow with the StrideShip team.",
  alternates: { canonical: "/book-a-demo" },
};

export default function BookDemoPage() {
  return (
    <main className="route-page">
      <div className="wrap demo-layout">
        <section className="demo-copy" aria-labelledby="demo-heading">
          <p className="eyebrow">20 minutes with StrideShip</p>
          <h1 id="demo-heading">Book a demo</h1>
          <p>Bring one redacted RFQ, Shipping Bill, or vendor invoice. We’ll show you how it moves through your desk.</p>
          <DemoForm />
          <div className="demo-links">
            <a href="https://cal.com/gaarth-godbole/audit-call" target="_blank" rel="noopener noreferrer">Pick a time directly ↗</a>
            <Link href="/privacy">Privacy policy</Link>
          </div>
        </section>
        <div className="demo-brand-panel">
          <Image src="/brand-logo.svg" alt="StrideShip" width={360} height={75} />
        </div>
      </div>
    </main>
  );
}
