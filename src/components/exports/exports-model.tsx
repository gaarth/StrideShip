import Image from "next/image";
import { ArrowDownRight } from "lucide-react";
import { JV_MODEL_STEPS } from "@/lib/exports-data";

export function ExportsModel() {
  return (
    <section id="how-it-works" className="sec exports-section" aria-labelledby="exports-model-title">
      <div className="wrap">
        <div className="exports-model__intro">
          <div className="exports-heading">
            <p className="eyebrow">Our JV model</p>
            <h2 className="ss-h2" id="exports-model-title">How StrideShip Exports works</h2>
            <p className="lede">
              We bring buyer access, trade documentation, and customs clearance together so your team can focus on production.
            </p>
            <a className="exports-link" href="#inquiry-form">
              Explore a manufacturing partnership <ArrowDownRight aria-hidden size={17} />
            </a>
          </div>
          <div className="exports-photo exports-model__photo">
            <Image
              src="/images/exports/warehouse.jpg"
              alt="Warehouse shelving with stacked pallets ready for distribution"
              fill
              sizes="(max-width: 760px) 100vw, 55vw"
            />
          </div>
        </div>
        <ol className="exports-model__phases">
          {JV_MODEL_STEPS.map((step) => (
            <li key={step.number}>
              <p className="exports-meta">Phase {step.number}</p>
              <h3>{step.title}</h3>
              <p>{step.summary}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
