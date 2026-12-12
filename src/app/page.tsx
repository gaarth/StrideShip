import type { Metadata } from "next";
import "@/components/landing/landing.css";
import { ssSans } from "@/components/landing/fonts";
import { Navbar } from "@/components/sections/navbar";
import { LandingHero } from "@/components/landing/hero";
import { LandingAdaptiveDesk } from "@/components/landing/adaptive-desk";
import { LandingEcosystem } from "@/components/landing/ecosystem";
import { LandingEveryDesk } from "@/components/landing/every-desk";
import { LandingShowcase } from "@/components/landing/showcase";
import { LandingClearControls } from "@/components/landing/clear-controls";
import { LandingStats } from "@/components/landing/stats";
import { LandingCapabilities } from "@/components/landing/capabilities";
import { LandingVision, LandingCTA } from "@/components/landing/vision-cta-footer";
import { Reveal } from "@/components/landing/reveal";

export const metadata: Metadata = {
  title: "StrideShip | Freight & Customs ERP for Indian Forwarders and CHAs",
  description:
    "AI-native, local-first freight and customs ERP. RFQ extraction, NVOCC rate aggregation, ICEGATE Shipping Bill and Bill of Entry checks, duty drawback validation. Built for Indian freight forwarders, CHAs and NVOCCs.",
  alternates: { canonical: "/" },
};

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "StrideShip",
  applicationCategory: "BusinessApplication",
  description:
    "Local-first, AI-native freight forwarding and Indian customs ERP: RFQ extraction, NVOCC rate-sheet aggregation, ICEGATE Shipping Bill and Bill of Entry checks, duty drawback validation and Advance Authorisation / EPCG tracking.",
  provider: { "@id": "https://strideship.dev/#organization" },
  audience: { "@type": "Audience", audienceType: "Freight forwarders, customs house agents, NVOCCs" },
};

export default function Home() {
  return (
    <div className={`ss ${ssSans.variable}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
      <link rel="preload" as="image" href="/images/landing/hero-desktop.jpg?v=3840" fetchPriority="high" />
      <Reveal />
      <Navbar />
      <main>
        <LandingHero />
        <LandingAdaptiveDesk />
        <LandingEcosystem />
        <LandingEveryDesk />
        <LandingShowcase />
        <LandingClearControls />
        <LandingStats />
        <LandingCapabilities />
        <LandingVision />
        <LandingCTA />
      </main>
    </div>
  );
}
