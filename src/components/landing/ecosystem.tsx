"use client";

import Image from "next/image";
import { ArrowRight, CheckCircle2, FileInput, Layers3 } from "lucide-react";
import { CONNECTORS } from "@/lib/connectors-data";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function LandingEcosystem() {
  return (
    <section className="sec integration-section" aria-labelledby="eco-h">
      <div className="wrap">
        <div className="section-intro" data-reveal>
          <p className="eyebrow">Integrations</p>
          <h2 id="eco-h" className="ss-h2">Works with the systems you already use.</h2>
          <p className="lede">Choose a system to see what StrideShip reads, checks, and hands back to your desk.</p>
        </div>
        <Tabs defaultValue="icegate" className="integration-board">
          <TabsList aria-label="Connected systems" className="integration-dock">
            {CONNECTORS.map((connector) => (
              <TabsTrigger key={connector.id} value={connector.id} className="integration-tool">
                <Image src={connector.logo} alt="" width={24} height={24} />
                <span>{connector.shortLabel}</span>
              </TabsTrigger>
            ))}
          </TabsList>
          {CONNECTORS.map((connector) => (
            <TabsContent key={connector.id} value={connector.id} className="integration-detail">
              <div className="integration-heading">
                <div>
                  <p className="route-note">{connector.category}</p>
                  <h3>{connector.name}</h3>
                </div>
                <span className="route-chip">{connector.status}</span>
              </div>
              <div className="integration-flow">
                <div><FileInput aria-hidden="true" /><span>Source</span><p>{connector.sampleField.source}</p></div>
                <ArrowRight className="flow-arrow" aria-hidden="true" />
                <div><Layers3 aria-hidden="true" /><span>StrideShip reads</span><p>{connector.sampleField.parsed}</p></div>
                <ArrowRight className="flow-arrow" aria-hidden="true" />
                <div><CheckCircle2 aria-hidden="true" /><span>Desk review</span><p>{connector.sampleField.check}</p></div>
              </div>
              <p className="route-note">{connector.direction} · Illustrative workflow</p>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
