import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SOLUTIONS_DESKS } from "@/lib/solutions-data";
import { BookDemoLink, FreightPhoto } from "@/components/sections/route-visuals";

export const metadata: Metadata = {
  title: "Solutions by Logistics Desk",
  description: "Explore StrideShip workflows for forwarding, customs, NVOCCs, shippers, consolidation, and trade finance.",
  alternates: { canonical: "/solutions" },
};

export default function SolutionsOverviewPage() {
  return (
    <main className="route-page">
      <section className="wrap route-index-intro">
        <div className="section-intro">
          <p className="eyebrow">Solutions</p>
          <h1>Six desks.<br />One shipment record.</h1>
          <p>See how your team goes from incoming documents to a checked handoff.</p>
        </div>
        <BookDemoLink />
      </section>
      <div className="wrap route-desk-grid">
        {SOLUTIONS_DESKS.map((desk) => (
          <Link key={desk.slug} href={`/solutions/${desk.slug}`} className="desk-tile">
            <FreightPhoto src={desk.image} alt="" sizes="(max-width: 760px) 92vw, (max-width: 960px) 46vw, 31vw" />
            <div className="desk-tile-copy">
              <h2>{desk.shortTitle} <ArrowUpRight size={20} /></h2>
              <p>{desk.tagline}</p>
              <div className="desk-tile-labels">{desk.operations.map(({ id, label }) => <span className="route-chip" key={id}>{label}</span>)}</div>
            </div>
          </Link>
        ))}
      </div>
      <section className="wrap route-section route-end">
        <div><h2>Walk through your own workflow.</h2><p>Pick one job and see how it moves across desks.</p></div>
        <BookDemoLink />
      </section>
    </main>
  );
}
