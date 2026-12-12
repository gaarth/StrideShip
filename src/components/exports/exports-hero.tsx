"use client";

import { motion } from "framer-motion";

/* ── Smooth Counting Up Animation Component ────────────────────── */
function AnimatedCountUp({ target, suffix = "" }: { target: number; suffix?: string; duration?: number }) {
  return (
    <span style={{ fontFamily: "var(--font-worksans), system-ui, sans-serif", fontVariantNumeric: "tabular-nums" }}>
      {target}
      {suffix}
    </span>
  );
}

export function ExportsHero() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const statCards = [
    { target: 4, suffix: "", label: "Priority Export Sectors" },
    { target: 30, suffix: "+", label: "Active Global Markets" },
    { target: 24, suffix: "h", label: "Sourcing Response Time" },
    { target: 100, suffix: "%", label: "Production Authority Retained" },
  ];

  return (
    <section
      id="hero"
      style={{
        position: "relative",
        minHeight: "100svh",
        display: "flex",
        alignItems: "flex-end",
        overflow: "hidden",
        color: "#EEF2F5",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/landing/hero-desktop.jpg?v=3840"
        alt=""
        width={3840}
        height={2160}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "62% 50%" }}
      />
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(90deg, rgba(13,13,13,.84) 0%, rgba(13,13,13,.5) 46%, rgba(13,13,13,.28) 100%)",
        }}
      />
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "92%",
          maxWidth: "1200px",
          margin: "0 auto",
          paddingTop: "clamp(120px, 16vh, 180px)",
          paddingBottom: "clamp(48px, 7vh, 80px)",
        }}
      >
        {/* Hero Title */}
        <motion.h1
          initial={{ opacity: 1, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontSize: "clamp(2rem, 4.5vw, 4.2rem)",
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: "-0.04em",
            color: "#EEF2F5",
            maxWidth: "960px",
            marginBottom: "20px",
          }}
        >
          Connecting Indian manufacturers with vetted buyers through{" "}
          <span style={{ color: "#EEF2F5" }}>structured joint ventures</span>.
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 1, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontSize: "clamp(0.95rem, 1.2vw, 1.05rem)",
            fontWeight: 400,
            lineHeight: 1.6,
            color: "#C5D2DE",
            maxWidth: "680px",
            marginBottom: "48px",
          }}
        >
          Not a trading middleman. An execution and growth partner handling international sales,
          compliance, documentation, and trade logistics while manufacturers retain full production authority.
        </motion.p>

        {/* Dual CTAs */}
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          style={{
            display: "flex",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "12px",
            marginBottom: "64px",
          }}
        >
          <button
            onClick={() => scrollTo("inquiry-form")}
            className="glass-tile"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
              height: "48px",
              padding: "0 28px",
              borderRadius: "12px",
              fontSize: "0.9rem",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            I&apos;m an Indian Manufacturer
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>

          {/* CTA 2: Outline Transparent Pill */}
          <button
            onClick={() => scrollTo("inquiry-form")}
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
              height: "48px",
              padding: "0 28px",
              borderRadius: "9999px",
              border: "1px solid rgba(255, 255, 255, 0.45)",
              background: "transparent",
              color: "#FFFFFF",
              fontSize: "0.9rem",
              fontWeight: 600,
              cursor: "pointer",
              transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.12)";
              e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.7)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "transparent";
              e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.45)";
            }}
          >
            I&apos;m an International Buyer
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>
        </motion.div>

        {/* STAT CARDS ROW - Clean, flat, border-driven, no heavy drop shadows */}
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="stat-cards-container"
        >
          <style dangerouslySetInnerHTML={{__html: `
            .stat-cards-container {
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
              gap: 16px;
            }
            @media (max-width: 768px) {
              .stat-cards-container {
                display: flex;
                overflow-x: auto;
                scroll-snap-type: x mandatory;
                scrollbar-width: none; /* Firefox */
                -ms-overflow-style: none;  /* IE and Edge */
                padding-bottom: 8px; /* For scroll area */
              }
              .stat-cards-container::-webkit-scrollbar {
                display: none;
              }
              .stat-card {
                min-width: 220px;
                scroll-snap-align: start;
              }
            }
          `}} />
          
          {statCards.map((c, i) => (
            <div
              key={i}
              className="stat-card"
              style={{
                background: "linear-gradient(180deg, rgba(28, 28, 28, 0.62) 0%, rgba(13, 13, 13, 0.5) 100%)",
                backdropFilter: "blur(16px) saturate(1.4)",
                WebkitBackdropFilter: "blur(16px) saturate(1.4)",
                borderRadius: "16px",
                padding: "24px 20px",
                border: "1px solid rgba(255, 255, 255, 0.22)",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.28)",
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  fontSize: "clamp(1.75rem, 2.5vw, 2.2rem)",
                  fontWeight: 800,
                  letterSpacing: "-0.04em",
                  color: "#EEF2F5",
                  lineHeight: 1,
                  marginBottom: "8px",
                }}
              >
                <AnimatedCountUp target={c.target} suffix={c.suffix} />
              </div>
              <div
                style={{
                  fontSize: "0.85rem",
                  fontWeight: 500,
                  color: "#C5D2DE",
                  lineHeight: 1.4,
                }}
              >
                {c.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
