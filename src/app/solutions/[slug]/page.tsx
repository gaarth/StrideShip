import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowUpRight, CheckCircle2, FileInput, ListChecks, Send } from "lucide-react";
import { SOLUTIONS_DESKS, getSolutionDesk } from "@/lib/solutions-data";
import { BookDemoLink, FreightPhoto } from "@/components/sections/route-visuals";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function generateStaticParams() {
  return SOLUTIONS_DESKS.map((desk) => ({ slug: desk.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const desk = getSolutionDesk((await params).slug);
  if (!desk) return { title: "Solution Not Found" };
  return {
    title: `${desk.title} Operations & AI ERP`,
    description: desk.tagline,
    alternates: { canonical: `/solutions/${desk.slug}` },
  };
}

export default async function SolutionDeskPage({ params }: { params: Promise<{ slug: string }> }) {
  const desk = getSolutionDesk((await params).slug);
  if (!desk) notFound();

  return (
    <main className="route-page">
      <section className="wrap route-hero">
        <div className="route-hero-copy">
          <Link href="/solutions" className="route-back">← All solutions</Link>
          <h1>{desk.title}</h1>
          <p>{desk.tagline}</p>
          <div className="route-actions">
            <BookDemoLink />
            <a href="#workflows" className="route-inline-link">See workflows <ArrowDown size={16} /></a>
          </div>
          <dl className="route-stat">
            <div><dt>Workflows</dt><dd>{desk.operations.length}</dd></div>
            <div><dt>Sources and systems</dt><dd>{desk.primarySystems.length}</dd></div>
          </dl>
        </div>
        <FreightPhoto src={desk.image} alt="" />
      </section>

      <section className="wrap route-section" id="workflows" aria-labelledby="workflows-heading" data-reveal>
        <div className="section-intro">
          <p className="eyebrow">How it works</p>
          <h2 id="workflows-heading">From source to review.</h2>
        </div>
        <Tabs defaultValue={desk.operations[0].id} className="workflow-tabs">
          <TabsList className="workflow-tablist" aria-label={`${desk.shortTitle} workflows`}>
            {desk.operations.map((operation) => (
              <TabsTrigger key={operation.id} value={operation.id}>{operation.label}</TabsTrigger>
            ))}
          </TabsList>
          {desk.operations.map((operation) => (
            <TabsContent className="workflow-panel" key={operation.id} value={operation.id}>
              <div className="workflow-copy">
                <h3>{operation.headline}</h3>
                <p>{operation.summary}</p>
                <ol className="workflow-stages">
                  {[
                    { label: "Read", icon: FileInput, items: operation.inputs },
                    { label: "Check", icon: ListChecks, items: operation.checks },
                    { label: "Prepare", icon: Send, items: operation.outputs },
                  ].map(({ label, icon: Icon, items }) => (
                    <li key={label}>
                      <Icon aria-hidden="true" />
                      <div><h4>{label}</h4><ul>{items.map((item) => <li key={item}>{item}</li>)}</ul></div>
                    </li>
                  ))}
                </ol>
              </div>
              <figure className="workflow-sample">
                <figcaption className="route-note">Example workspace</figcaption>
                <div className="sample-window">
                  <header><h4>{operation.sample.title}</h4><span className="route-chip">{operation.sample.badge}</span></header>
                  <dl>{operation.sample.rows.map(({ label, value, status }) => (
                    <div key={label} data-tone={status}><dt>{label}</dt><dd>{value}</dd></div>
                  ))}</dl>
                </div>
              </figure>
            </TabsContent>
          ))}
        </Tabs>
      </section>

      <section className="wrap route-section route-benefits" aria-labelledby="benefits-heading" data-reveal>
        <div className="section-intro">
          <p className="eyebrow">What changes for your team</p>
          <h2 id="benefits-heading">Where StrideShip helps</h2>
        </div>
        <div className="benefit-grid">
          {desk.afterItems.map((benefit, index) => (
            <article key={benefit} className="benefit-box">
              <CheckCircle2 aria-hidden="true" />
              <p className="route-note">{desk.beforeItems[index]}</p>
              <h3>{benefit}</h3>
            </article>
          ))}
        </div>
        <dl className="systems-strip"><dt>Sources and systems</dt><dd>{desk.primarySystems.map((system) => <span className="route-chip" key={system}>{system}</span>)}</dd></dl>
      </section>

      <section className="wrap route-section route-faq" aria-labelledby="desk-faq" data-reveal>
        <h2 id="desk-faq">Common questions</h2>
        <div>{desk.faqs.map(({ q, a }) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
      </section>

      <section className="wrap route-section route-end" aria-labelledby="desk-demo" data-reveal>
        <div><h2 id="desk-demo">See it on a real job.</h2><p>Bring a redacted example from your desk and walk through it with us.</p></div>
        <BookDemoLink />
      </section>

      <nav className="wrap related-desks" aria-label="Explore other solutions">
        {SOLUTIONS_DESKS.filter(({ slug }) => slug !== desk.slug).map(({ slug, shortTitle }) => (
          <Link key={slug} href={`/solutions/${slug}`}>{shortTitle} <ArrowUpRight size={14} /></Link>
        ))}
      </nav>
    </main>
  );
}
