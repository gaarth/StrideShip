import Image from "next/image";
import { ArrowDownRight } from "lucide-react";
import { PRODUCT_CATEGORIES } from "@/lib/exports-data";

const categoryImages: Record<string, { src: string; alt: string }> = {
  "superfoods-health-ingredients": {
    src: "/images/exports/turmeric.jpg",
    alt: "Turmeric roots and ground turmeric on a dark saucer",
  },
  "spices-agri-exports": {
    src: "/images/exports/spices.jpg",
    alt: "Whole and ground spices including cinnamon, turmeric, and star anise",
  },
  "essential-oils-natural-extracts": {
    src: "/images/exports/essential-oils.jpg",
    alt: "Amber glass bottles of essential oil surrounded by dried botanicals",
  },
  "natural-sweeteners": {
    src: "/images/exports/jaggery.jpg",
    alt: "Close-up of unrefined cane jaggery cubes",
  },
};

export function ExportsCategories() {
  return (
    <section id="sectors" className="sec exports-section exports-portfolio" aria-labelledby="exports-portfolio-title">
      <div className="wrap">
        <header className="exports-heading">
          <p className="eyebrow">Focus sectors</p>
          <h2 className="ss-h2" id="exports-portfolio-title">Sourcing &amp; export portfolios</h2>
          <p className="lede">
            Indian export sectors backed by audited processing facilities, compliant documentation,
            and direct farm and factory traceability.
          </p>
        </header>

        <div className="exports-portfolio__list">
          {PRODUCT_CATEGORIES.map((category) => (
            <article key={category.id} className="exports-product" aria-labelledby={category.slug}>
              <div className="exports-photo exports-product__photo">
                <Image
                  src={categoryImages[category.slug].src}
                  alt={categoryImages[category.slug].alt}
                  fill
                  sizes="(max-width: 760px) 100vw, (max-width: 1248px) 50vw, 600px"
                />
              </div>
              <div className="exports-product__copy">
                <header>
                  <h3 id={category.slug}>{category.title}</h3>
                  {!!category.hsCodes?.length && <p className="exports-meta">HS codes · {category.hsCodes.join(", ")}</p>}
                </header>
                <p>{category.description}</p>
                <div className="exports-product__advantage">
                  <h4>The India advantage</h4>
                  <p>{category.whyIndia}</p>
                </div>
                <ul className="exports-product__markets" aria-label="Target markets">
                  {category.targetMarkets.map((market) => <li key={market}>{market}</li>)}
                </ul>
                <a className="exports-link" href="#inquiry-form" aria-label={`Inquire about ${category.title}`}>
                  Inquire about this category <ArrowDownRight aria-hidden size={17} />
                </a>
              </div>
            </article>
          ))}
        </div>
        <p className="exports-credits">
          Representative photography. Jaggery photo by <a href="https://commons.wikimedia.org/wiki/File:Jaggery_cubes.jpg">Mangosapiens</a>
          {" · "}<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Display cropped and toned.
        </p>
      </div>
    </section>
  );
}
