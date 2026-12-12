# StrideShip Website — Design Research & Implementation Blueprint

> Replaces the current landing page. Research date: 10 Dec 2026.
> Inputs: `iics_2026_competitor_research.md`, `./screenshots/` (Stage 1), `./screenshots/inspiration/` (raft.ai captures taken for this doc), Parallel MCP benchmark searches.
> Rule carried over from Stage 1: nothing is invented. Any number on the page must be **measured by us** before it ships. Where this doc shows a number, it is a placeholder marked `⟦MEASURE⟧` or `⟦SAMPLE⟧`.

---

## 0. Read This First — Three Conflicts With the Existing Repo

1. **Positioning conflict.** `PRODUCT.md` and `DESIGN.md` still describe StrideShip as a *bespoke systems firm* ("not software, not SaaS") and mandate Work Sans + a Libre Baskerville italic accent. This brief positions StrideShip as an **AI-native freight/customs ERP**, and bans the italic-serif accent gimmick. `PRODUCT.md` and `DESIGN.md` must be rewritten to match this blueprint, otherwise future generations will drift back. Voice rules worth keeping: precise, understated, real logistics vocabulary, no "seamless", no hyperbole.
2. **Stack conflict.** The repo is **Next.js 16 + React 19 + Tailwind 4** (with `framer-motion`, `gsap`, `lenis` installed), not Svelte. The brief says "Svelte / HTML / Tailwind / CSS". This blueprint is framework-neutral (plain CSS + a tiny state machine) and gives **React/Next as the primary target, with a Svelte 5 note per section**. Per `AGENTS.md`, read `node_modules/next/dist/docs/` before writing any Next code; this Next has breaking changes.
3. **Dependency conflict.** `lenis` (smooth-scroll hijack), `framer-motion` and `gsap` are exactly what makes sites choppy. The landing page should ship **none of them** (see §2.3 budget). Keep `gsap` out of the landing bundle entirely.

---

# 1. Visual & UX Teardown (What Works & Why)

## 1.1 raft.ai — what they did, why it works, how we adapt it originally

Fetched via Parallel `web_fetch` (home, `/platform`, `/customs-automation`, `/freight-forwarding`) and screenshotted at 1440×900 in Edge. Fonts observed in the DOM: **TWK Lausanne** (grotesque sans) for headings/body and **KH Teka Mono** (monospace) for labels ("VERTICALS WE SERVE", "CAPABILITIES", "01 INTELLIGENT INBOX").

### Raft hero — atmospheric still, headline top-left, two CTAs bottom-left

![Raft hero](./screenshots/inspiration/raft_home_0.png)

| What they did | Why it works | How we adapt it (originally) |
|---|---|---|
| Full-bleed, high-res still image inside a rounded frame; headline top-left, CTAs bottom-left; floating pill nav on top. Motion is minimal. | One image is cheap, instant and sets mood. Text placement leaves the image's focal object (the cliff house) unobstructed. | Same *principle* (one still + two CTAs), different subject: a **night-port / container-yard photograph at blue hour** with navy tint, not a warm sunrise landscape. Headline sits on a calm area of the image. See §3.1 for the generation prompt. |
| Gradient-filled headline on a photo. | Reads as a "premium" gesture. | **Don't copy.** Gradient-clipped text over a photo is low-contrast and a common AI-slop marker. We use solid off-white on dark, ≥ 7:1 contrast. |

### Raft "See it in action" — glass app window with agent panel + document review + step progression

![Raft step 1](./screenshots/inspiration/raft_home_1.png)
![Raft step 2](./screenshots/inspiration/raft_home_2.png)

Section title: *"What does a 10x team look like?"* Left rail "Customs agent" (checklist, tool call, `search_parts_database(...)`, Approve / Reject). Centre "Review declaration" with header fields and invoice lines. Right: document skeleton. Scrolling advances the **same window** through states (skeleton → highlighted "Missing" HS codes → agent proposes 3 matches → Approve).

| What they did | Why it works | How we adapt it |
|---|---|---|
| A single persistent app window whose *state* changes as you scroll, rather than a new screenshot per step. | Visitor sees one "machine" doing a job, so cause and effect are legible. Cheap to render because it is DOM, not video. | Same mechanic, but **real India content**: a Shipping Bill, a DBK discrepancy, a WhatsApp RFQ. Four discrete steps, tied to real StrideShip features (§3.3). |
| Window uses a blurred photo behind frosted glass. | Frosted glass lets the section feel integrated with the hero's atmosphere. | We cap glass to **one layer** and give the app window a **solid-enough fill (≥ 88% opacity)** so text is always legible; blur radius ≤ 16px, applied once, to a static element. Their skeleton bars (grey placeholders) look unfinished at first glance; we show real, populated data from the start. |
| Scroll is long and "sticky" – visitor scrubs through steps. | Gives control without a click. | Steps are driven by `IntersectionObserver` sentinels (no scroll listeners) **and** are clickable tabs, so keyboard/touch users and anyone who dislikes scroll-jacking can jump directly. |

### Raft stats + testimonial cards

![Raft stats](./screenshots/inspiration/raft_home_3.png)

| What they did | Why it works | How we adapt it |
|---|---|---|
| Four plain numbers ("20M+ tasks", "5M+ shipments", "90% faster", "$150M+ savings") above customer quote cards with logos. | Big numerals are scannable; cards give human proof. | We have **no customers to quote**, so the strip becomes **engineering benchmarks we publish with method** (§3.4). No quote cards. No logos. |

### Raft "Verticals we serve" — large selector list with image panel and stat overlay

![Raft verticals](./screenshots/inspiration/raft_home_4.png)

| What they did | Why it works | How we adapt it |
|---|---|---|
| Left: three large labels (one active, others greyed); right: image panel with 3 stat tiles overlaid. Mono eyebrow label. | A selector replaces a three-column text grid; progressive disclosure by role. | A **role selector** — *Freight Forwarder / CHA / NVOCC* — that swaps the three capability bullets and the sample shipment. Done as three `<button role="tab">`s toggling `data-role`, no image panel (avoids a heavy asset). |

### Raft platform page — numbered layers + "An engineered platform, not a black box"

![Raft platform layers](./screenshots/inspiration/raft_platform_1.png)

| What they did | Why it works | How we adapt it |
|---|---|---|
| Dark ladder of five numbered layers (01–05) each a thin row: number, name, one-line description. Then a capability list with a sticky left index and a mini UI screenshot per item. | Communicates architecture in under 5 seconds; mono numerals signal engineering. | We reuse the **numbered-row idea** for the "How it works" accordion (§3.5), but each row *expands to show a live mini UI*, not a paragraph. |
| Copy: *"deterministic foundation… not a black box"*. | Addresses the #1 enterprise objection (can I trust the AI?). | Our equivalent is **"AI proposes. You approve. Everything is logged."** plus a visible audit trail in every mock. |

### Raft "Our Vision" (About page) — cinematic landscape, headline over image, no extra chrome

![Raft vision hero](./screenshots/inspiration/raft_about_0.png)

| What they did | Why it works | How we adapt it |
|---|---|---|
| Full-bleed coastline, one big headline, two CTAs. | Gives the brand an emotional beat after rational sections. | Our version uses **a ship-to-shore container crane silhouette at dusk** with a high-contrast headline (§3.6). Mounted in a `<picture>` with AVIF/WebP and a fixed height so no layout shift. |

### What raft.ai does that we deliberately do NOT copy

- Gradient headline text on a photo (readability, slop-adjacent).
- Customer logo + quote cards (we have none; faking them is banned).
- Greyed placeholder skeleton bars inside the product mock (looks unfinished).
- Generic "AI workforce for X" positioning. We say what we file, not what we are.
- Their navigation drawer of 10+ links; ours is 4 links plus a CTA.

### Honest limits of this teardown

Parallel `web_fetch` returns text only. Hover micro-videos in feature cards were **not observable** in headless captures, and no `.mp4/.webm` network requests were detected on load, so I cannot claim how Raft implements them. The hover-to-play spec in §2.3 and §3.5 is therefore our own design, not a reverse-engineering of Raft.

---

## 1.2 Takeaways from the Stage 1 Competitor Dossier

Patterns that genuinely communicate logistics workflows, with the screenshot where applicable:

1. **Sidecar — tabbed "Agents built for the whole workflow" with a miniature live UI mock** (Email / Call / Text / Portal in → "Reply drafted… Waiting for your approval").
   ![Sidecar workflow](./screenshots/sidecar_workflow.png)
   *Keep:* input → proposed action → human approval, all inside one card. This is the clearest "what does the AI actually do" in the set.
2. **Hans Infomatic — role selector + "By the numbers" band + architecture reference page.**
   ![Hans hero](./screenshots/hans_hero.png)
   *Keep:* collapsing 16 products into audience paths; mono eyebrow labels; photo carousel is a "what industries" shortcut. *Avoid:* the product sprawl and stock-photo row, which says "airport", not "software".
3. **Shipmnts — "Purpose-built for freight forwarding" + stat band + per-country compliance cards (GST/ICEGATE/MTO, Mirsal 2).**
   ![Shipmnts](./screenshots/shipmnts_hero.png)
   *Keep:* the **only public pricing** in the market, and compliance expressed as concrete named systems. *Avoid:* a cream/serif/orange palette that reads as generic SaaS.
4. **Winsoft — module pages that answer "How does eLMS connect with ICEGATE?" directly (FAQ-in-page).**
   ![Winsoft hero](./screenshots/winsoft_hero.png)
   *Keep:* specific, searchable answers per module. *Avoid:* the faux dashboard with decorative stats ("Automation coverage 84%") which Stage 1 flagged as unverifiable mock data.
5. **Softlink — pillar framing** ("Operations / Financial Control / Intelligence / Integration / Governance").
   ![Softlink hero](./screenshots/softlink_logisys_hero.png)
   *Keep:* naming the system's domains so a sprawling ERP is scannable. *Avoid:* dated density and logo-carousel-only proof.

**Cross-cutting dated/cluttered patterns to avoid:** logo walls with placeholder "Client N" tiles (Winsoft), non-logistics testimonials (sGate), boilerplate "AI and machine learning" paragraphs (Copper Hawk, CargoNet), cookie modals that blur the hero (Hans, Raft About), spam-injected title tags (CargoNet).

**White space nobody occupies:** no competitor *shows* an ICEGATE shipping-bill check, a DBK discrepancy, or a WhatsApp-to-quote conversion on the landing page. Everyone describes it. That is our centrepiece.

---

## 1.3 Discovered Benchmarks (from Parallel `web_search`)

Sources: Dardo, SUUR, Routeless, Studio Huncho, Kraftbase and BestSaaSWebDesigns 2026 teardowns of Linear, Railway, Ramp, Resend, Supabase, Vercel.

| Site | Pattern worth adapting | Evidence | Our original take |
|---|---|---|---|
| **Linear** (linear.app) | Product UI is the hero: one-line category headline, then a real, populated app view, then sections ordered like the buyer's own process; a dated changelog on the homepage as proof of cadence. (Studio Huncho; Routeless; Kraftbase) | "Show the product doing the job in the hero, with realistic data." | Our hero sits *over* a photo, but the **first scroll** lands in a populated Shipping Bill UI. Sections follow the forwarder's lifecycle: RFQ → rate → job → SB/BoE → DBK → audit. A **"Shipped" changelog strip** near the footer replaces fake testimonials as proof. |
| **Railway** (railway.com) | Atmosphere first, then a real interface: "Atmosphere buys attention, the interface earns trust, and the site does not try to make one do both jobs." (BestSaaSWebDesigns) | Hand-painted night sky above a real deployment canvas. | Hero photo (night port) → hard cut to a flat, real-UI section. Never blend photo and dense UI in one frame (Raft does; legibility suffers). |
| **Ramp** (ramp.com) | A live-feeling counter/ticker: "AGENTS AT WORK TODAY: receipts processed… fields coded…", plus an inline email field in the hero. (BestSaaSWebDesigns) | Numbers that "feel alive". | A ticker of **what the demo run is doing** (`fields extracted`, `DBK checks`), computed client-side from the demo state, labelled **"Demo run"** so it is never mistaken for customer volume. No fake aggregate counters. |
| **Resend / Supabase** | The "demo" is the real thing: a literal API call in the hero (Resend); in-page mini interactive demos instead of screenshots (Supabase). (Funky Rabbit) | Collapses the gap between "interested" and "I see how it works". | Our interactive ERP snippet is clickable, **not** a screenshot, and a "Try with your own RFQ text" textarea can run a pure-client mock extraction (Phase 3). |

Cross-site data points useful for decisions (Octo Agency, Oct 2026, 24 SaaS homepages): only 5 of 24 heroes told a first-time visitor *what, for whom, and one concrete thing it does*. Our hero must pass all three: **category** (freight ERP), **audience** (Indian forwarders, CHAs, NVOCCs), **specific** (RFQ → Shipping Bill → DBK, local-first).

---

# 2. StrideShip Anti-Slop Design System

**Concept: "Manifest & Harbour".** The page alternates between two surfaces taken from the trade itself:
- **Harbour** (dark, night-port blue-black): atmosphere sections (hero, vision, footer).
- **Manifest** (light, off-white paper with fine rule lines): all product/UI sections. ERP screens look best on paper, like a printed manifest, and light surfaces keep text legible without heavy glass.

Orange is the single loud colour (safety/buoy orange), used only for primary action and "needs attention". No purple, no teal-to-violet gradients, no neon glow.

## 2.1 Colour Tokens

```css
:root {
  /* HARBOUR (dark) */
  --h-900: #070D14;   /* page base on dark sections */
  --h-800: #0C1620;   /* raised panel */
  --h-700: #122130;   /* card on dark */
  --h-600: #1B2E42;   /* hairline fill / hover */
  --h-line: rgba(255,255,255,.10);   /* 1px borders on dark */
  --h-line-strong: rgba(255,255,255,.18);

  /* MANIFEST (light) */
  --m-50:  #F4F5F1;   /* page base on light sections (warm paper) */
  --m-100: #ECEEE8;   /* sunken / table header */
  --m-200: #DADDD3;   /* hairline */
  --m-300: #C2C7BA;   /* strong hairline */
  --m-surface: #FBFBF8; /* app window fill */

  /* TEXT */
  --t-ink:   #0E1A24;   /* primary on light, 15.4:1 on --m-50 */
  --t-ink-2: #3B4A57;   /* secondary on light, 8.2:1 */
  --t-ink-3: #66727D;   /* tertiary on light, 4.7:1 (labels only, >=13px) */
  --t-on-dark:   #EEF2F5;  /* primary on harbour, 15:1 on --h-900 */
  --t-on-dark-2: #A9B6C2;  /* secondary on dark, 8.6:1 */
  --t-on-dark-3: #7B8A98;  /* tertiary on dark, 4.9:1 (labels only) */

  /* BRAND / ACTION */
  --signal:      #E8590C;   /* primary CTA fill. White text 4.6:1 – use 16px+ semibold */
  --signal-hover:#CF4D07;
  --signal-wash: #FDEBDD;   /* attention background on light */
  --steel:       #5B7C99;   /* links, selected tab underline on light */
  --steel-dark:  #8DB0CB;   /* same role on dark */

  /* SEMANTIC STATUS (shipment/compliance) */
  --ok:      #1F8A5B;  --ok-wash:   #E2F3EA;   /* compliant / matched / filed */
  --warn:    #B7791F;  --warn-wash: #FBF0D9;   /* DBK discrepancy, needs review */
  --risk:    #C0392B;  --risk-wash: #FBE5E1;   /* mismatch blocks filing */
  --info:    #3A6EA5;  --info-wash: #E3EDF7;   /* in progress / agent working */
  --muted-s: #7A8691;                             /* draft / not started */

  /* GLASS (use once per viewport, see rules) */
  --glass-dark-bg:   rgba(12,22,32,.86);
  --glass-dark-edge: inset 0 1px 0 rgba(255,255,255,.07);
  --glass-light-bg:  rgba(251,251,248,.90);
  --glass-light-edge:inset 0 1px 0 rgba(255,255,255,.9);
  --shadow-app: 0 1px 0 rgba(14,26,36,.04), 0 12px 32px -12px rgba(14,26,36,.28);
}
```

Status rule: colour is **never the only signal**. Every status chip pairs colour + glyph + word (`✓ Matched`, `▲ Review`, `✕ Mismatch`).

## 2.2 Typography

Zero serif, zero italics-as-ornament, zero script.

| Role | Family | Why |
|---|---|---|
| Display + UI + body | **Geist** (variable, self-hosted) — neo-grotesque, tight, very legible at small sizes | Engineered, neutral, free (OFL). Distinct from Work Sans and Inter. |
| Data / technical | **Geist Mono** (self-hosted) | HS codes, SB numbers, container numbers, ICEGATE statuses, latency numbers, eyebrow labels. Tabular figures built in. |

Fallback: `system-ui` with `size-adjust` metrics-matched `@font-face` fallback to prevent layout shift. Only two files, WOFF2, **Latin subset**, `font-display: swap`, `<link rel="preload" as="font" crossorigin>` for Geist 500/600 variable and Geist Mono 400 only. Budget: ≤ 70 KB fonts total.

| Token | Spec |
|---|---|
| `display` | Geist 600, `clamp(2.75rem, 5.2vw, 4.75rem)`, line-height 1.02, tracking `-0.035em`, max 14 characters per line target |
| `h2` | Geist 600, `clamp(1.875rem, 3.2vw, 2.75rem)`, lh 1.08, `-0.025em` |
| `h3` | Geist 600, 1.25rem, lh 1.25, `-0.01em` |
| `body` | Geist 400, 1.0625rem (17px), lh 1.55, max-width 56ch |
| `eyebrow` | Geist Mono 500, 0.75rem, uppercase, tracking `0.08em` — e.g. `01 · RFQ INTAKE` |
| `data` | Geist Mono 400, 0.8125rem, `font-variant-numeric: tabular-nums` |
| `ui-label` (inside mocks) | Geist 500, 0.75rem |

Emphasis inside headlines is done with **weight (500 → 700) or the signal colour on one noun**, never with italics or a second font.

## 2.3 Component & Motion Rules

### Layout
- 12-column grid, max width 1200px, gutters 24px (16px mobile). Section vertical padding `clamp(72px, 10vw, 144px)`.
- Alternate Harbour / Manifest at most **4 times** on the page. Hard edge between them (no gradient fades).
- Every section opens with its **visual artifact**; the heading + ≤ 2 lines of copy sit beside or beneath it, never above a wall of text. **Max copy per section: one headline (≤ 12 words), one sub-line (≤ 22 words), ≤ 3 micro-labels.**

### Borders, radii, surfaces
- Hairlines: 1px `--m-200` (light) / `--h-line` (dark). No thick borders, no coloured left-border stripes on cards.
- Radius scale: 4px (chips, inputs), 8px (cards), 12px (app window). **No pill-shaped everything.** Pills only for status chips and the nav.
- Cards: no icon-in-a-circle, no emoji, no lucide icon grids. Use **inline mini-UI** instead of icons. Where an icon is unavoidable (arrow, plus/minus, check), use 16px inline SVG with `currentColor`.

### Glassmorphism rules (strict)
1. **Max one glass element per viewport.** Candidates: the floating nav and the app window; they never overlap.
2. `backdrop-filter: blur(14px) saturate(1.1)` on a **static** element only; never on an element that animates its own transform/opacity (it re-rasterises each frame). Animate a child instead.
3. Fill opacity ≥ 86% (`--glass-*-bg`) + 1px inner highlight (`--glass-*-edge`) + `--shadow-app`. Text inside glass must pass 4.5:1 against the *worst-case* backdrop; verify against the hero image's lightest region.
4. `@supports not (backdrop-filter: blur(1px))` → solid `--h-800` / `--m-surface`.
5. Mobile (< 768px): drop blur entirely, use the solid fill.

### Accordions / drawers (progressive disclosure)
- Native `<details name="capabilities"><summary>` (exclusive group) or a button + `aria-expanded` pattern. Animate with `grid-template-rows: 0fr → 1fr` + `opacity` (no height animation, no layout thrash; supported in all browsers in the repo's `browserslist`).
- Closed row shows: mono index `01`, title (≤ 4 words), one status-chip-style tag, plus/minus glyph. Open row shows a **live mini-UI first**, then ≤ 3 bullets of specs in mono.
- 200ms open / 160ms close, `cubic-bezier(0.2, 0, 0, 1)`.
- First item open by default; others closed. No auto-collapsing carousels.

### Motion budget (hard)
| Rule | Value |
|---|---|
| Animatable properties | **`transform` and `opacity` only.** `filter`/`backdrop-filter`/`width`/`height`/`top`/`left`/`box-shadow` are never animated |
| Allowed durations | 120ms (hover), 200ms (state changes), 350ms (step transitions), 600ms max (entrance). Nothing else |
| Easing | `cubic-bezier(0.2, 0, 0, 1)` in, `cubic-bezier(0.4, 0, 1, 1)` out. No springs, no bounces |
| Concurrent animations | ≤ 6 elements animating at once |
| Scroll listeners | **Zero** `scroll` event listeners. Use `IntersectionObserver` (step sentinels, reveal-once) and CSS (`position: sticky`) only |
| JS animation libs | **None** on the landing page. No GSAP, Framer Motion, Lenis |
| `will-change` | Only on the 2 elements that parallax (hero layers), removed on `prefers-reduced-motion` |
| Reduced motion | `@media (prefers-reduced-motion: reduce)`: parallax off, step transitions become instant cross-fades, marquee paused, video never autoplays |
| Layout shift | CLS ≤ 0.02. Every image/video has width/height or `aspect-ratio` |

### Performance budget (page-level)
| Metric | Target (mid-range Android, Slow 4G for the cold-load figures; desktop for the rest) |
|---|---|
| LCP | ≤ 1.0s desktop, ≤ 1.8s mobile (hero image is the LCP element: preload it) |
| Total blocking time | ≤ 50 ms |
| INP | ≤ 100 ms |
| CLS | ≤ 0.02 |
| JS shipped (gzip), whole landing page | ≤ 45 KB (most of it the showcase state machine; the rest of the page is server-rendered HTML/CSS) |
| CSS (gzip) | ≤ 22 KB, critical CSS inlined |
| Fonts | ≤ 70 KB |
| Hero image | ≤ 140 KB AVIF at 1920w (≤ 70 KB at 1080w mobile), `fetchpriority="high"` |
| Below-fold images | `loading="lazy"` + `decoding="async"` |
| Videos | each ≤ 500 KB, none loaded before first hover/tap/intersect (see §3.5) |
| Total first-load transfer | ≤ 350 KB, excluding lazy media |
| Frame rate | 60fps while scrolling at 4× CPU throttle in DevTools |

CI gate: Lighthouse CI on the built page with the above thresholds; fail the build if exceeded. (Existing `lighthouse-*.json` reports in repo root can serve as the baseline for the old page.)

---

# 3. Section-by-Section Landing Page Architecture

Page flow: **Nav → 1 Hero → 2 Ecosystem strip → 3 See It In Action → 4 Hard numbers → 5 Capabilities → 6 Vision → 7 CTA + Footer.**
Total page height target: ≈ 7 screens desktop. (Linear ≈ 11, Vercel ≈ 6, per Kraftbase/Studio Huncho.)

### Global nav (sticky, glass #1 on the hero, solid after the hero)
`StrideShip` wordmark · `Platform` · `How it works` · `Docs` *(only if real)* · `Book a demo` (signal button).
Four items max. No mega-menu. Implementation: static HTML; solid background swaps via an `IntersectionObserver` on a 1px sentinel at the end of the hero — toggles a `data-solid` attribute; CSS transitions `opacity` of a pseudo-element.

---

## 3.1 Hero

- **Goal (3 seconds):** *This is a freight/customs system for India. It turns emails and WhatsApps into filed paperwork. It is fast because it runs on my machine.*
- **Visual / interactive element:**
  - **Background:** static hero photograph (you generate), 3 layers for parallax (see prompt). Layer A: sky/water (far), Layer B: gantry cranes + stacked containers (mid), Layer C: foreground quay edge + one container with the StrideShip mark (near). Exported as 3 transparent-edge AVIFs that stack, **or** (simpler, recommended for Phase 1) one flattened image plus a separate foreground PNG/AVIF cutout.
  - **Foreground artifact (bottom-right, overlapping the photo):** a **solid, flat "Shipping Bill" status card** (not glass): `SB 7•••••• · INNSA1 · FILED ✓` with three mono rows and one amber chip `▲ DBK: 1 item to review`. It is HTML, ~1.2 KB, gives the first real-product glimpse above the fold (Linear/Railway lesson).
  - **Parallax:** pure CSS, no JS (see below).
  - **CTAs:** `Book a 20-minute demo` (signal) and `Watch a Shipping Bill get checked ↓` (ghost, smooth-scrolls to §3.3).
- **Hero image generation prompt** (for your image tool):
  > *Photorealistic wide architectural photograph of an Indian container terminal at blue hour, shot from slightly elevated quay level. Ship-to-shore gantry cranes silhouetted against a deep indigo-to-slate sky with a thin band of pale amber at the horizon; calm dark water in the foreground reflecting crane lights. Stacked containers in muted maritime colours (rust red, faded blue, grey, off-white), no readable logos or text. Sodium and cool-white terminal floodlights, soft haze, subtle film grain, low contrast, desaturated, 35mm lens, f/8, extremely sharp, 3:2 aspect ratio, 3840×2560, clear empty dark area on the upper-left third for text, bottom-right empty quay area for UI overlay. No people, no watermarks, no text, no logos, no futuristic holograms, no neon, no lens flare, no AI glow.*
  - Deliver: (1) the full image, (2) the same scene with the **near-quay layer isolated on transparent** (or request a "depth mask"), (3) a 1080×1350 portrait crop for mobile.
  - Negative notes: avoid Mumbai skyline tropes and readable signage; avoid warm sunrise palette (that is Raft's).
- **Exact headline & micro-copy:**
  - Eyebrow (mono): `FREIGHT & CUSTOMS ERP · BUILT FOR INDIA`
  - **H1:** `From RFQ to Shipping Bill, without re-keying.`
  - Sub: `StrideShip reads your emails and WhatsApps, builds the job, checks the ICEGATE filing and the drawback claim, and waits for your approval. It runs on your machine, so it is instant.`
  - Trust micro-line under CTAs (mono, 13px): `Local-first · Rust + SQLite · Works offline · AI proposes, you approve`
  - Audience line (small): `For freight forwarders, CHAs and NVOCCs.`
- **Technical implementation:**
  - Server-rendered. Hero `<picture>`: `<source type="image/avif" srcset="hero-960.avif 960w, hero-1440.avif 1440w, hero-1920.avif 1920w">`, `<img fetchpriority="high" decoding="async" width="1920" height="1280">`; `<link rel="preload" as="image" imagesrcset=... fetchpriority="high">` in `<head>`.
  - Parallax, **no JS**, using scroll-driven animations with a safe fallback:
    ```css
    .hero { position: relative; overflow: clip; contain: layout paint; height: min(92svh, 920px); }
    .hero__far, .hero__near { position: absolute; inset: 0; will-change: transform; }
    @supports (animation-timeline: scroll()) {
      .hero__far  { animation: far  linear both; animation-timeline: view(); animation-range: exit; }
      .hero__near { animation: near linear both; animation-timeline: view(); animation-range: exit; }
      @keyframes far  { to { transform: translate3d(0, 4%, 0) scale(1.02); } }
      @keyframes near { to { transform: translate3d(0, -6%, 0); } }
    }
    @media (prefers-reduced-motion: reduce) { .hero__far, .hero__near { animation: none; will-change: auto; } }
    ```
    Where `animation-timeline` is unsupported (older Safari/Firefox), the hero is simply static. Acceptable: it is subtle by design.
  - Text legibility: place a CSS `linear-gradient` scrim (static, `background-image`, not animated) on the upper-left under the headline.
  - Svelte 5 note: identical; the hero is static markup in `+page.svelte`, no `$state`.

---

## 3.2 Ecosystem & Compliance Strip

- **Goal:** *This plugs into the systems I already use and the government systems I must use.*
- **Visual:** a single-row **marquee of system "plates"** — each plate is a mono wordmark in a bordered 8px rectangle with a status dot (not logo images; avoids trademark/logo licensing and looks like a port equipment label):
  `ICEGATE` · `e-Sanchit` · `DGFT` · `Tally` · `WhatsApp` · `NVOCC rate sheets (PDF/XLSX)` · `Carrier emails` · `Excel` · `Duty Drawback (DBK)` · `EPCG / Advance Authorisation`
  Under it, a small honest legend: `● Live  ◐ In build  ○ Planned` — **every plate carries one of the three dots, and the dots must reflect reality at launch.** A plate may only show `● Live` if it works today. This turns the strip into a credibility asset, not a lie.
- **Copy:**
  - Eyebrow: `WORKS WITH THE SYSTEMS YOU ALREADY FILE IN`
  - No headline. One line only: `Everything StrideShip touches, and how far along it is.`
- **Implementation:**
  - Pure CSS marquee: a flex track duplicated once (`aria-hidden` on the clone), `animation: marquee 40s linear infinite` on `transform: translate3d(-50%,0,0)`. `animation-play-state: paused` on `:hover` and `:focus-within`, and under reduced motion.
  - Edge fade via `mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)` — static mask, not animated.
  - No JS. ~1 KB of CSS. Plates are `<li>`s in an accessible `<ul>` (the clone is hidden from AT).
  - Svelte 5 note: `{#each plates as p}` rendered twice.

---

## 3.3 "See StrideShip In Action" — Interactive ERP Showcase (centrepiece)

- **Goal:** *I watch one real export shipment go from a WhatsApp message to a checked Shipping Bill and a drawback claim, with the AI visibly proposing and me approving.*
- **Layout:** Manifest (light) section. Left: sticky step list (4 steps). Right: **one persistent app window** (glass-light) with two panes: **Agent rail** (left, 30%) and **Document canvas** (right, 70%). Below the window: the "Demo run" ticker. Mobile: step list becomes a horizontal tab bar above the window; window stacks the rail under the canvas.
- **Shipment used (all `⟦SAMPLE⟧` and labelled "Sample data" in the window chrome):** an export of cotton knit T-shirts, Tiruppur → Nhava Sheva (`INNSA1`), 1×40'HC, shipper "Sample Exports Pvt Ltd", buyer in Hamburg. Use fictional entities only. Numbers below are illustrative and must be replaced by values from a real, anonymised test case before launch.

### The four steps

| # | Step title (sticky list) | Agent rail shows | Document canvas shows | Status chips |
|---|---|---|---|---|
| **01** | `A WhatsApp arrives` | WhatsApp bubble: *"Need FCL 1x40HC Tiruppur to Hamburg, cotton knit tees, ready 18 Dec. Rate?"* → agent line `RFQ Intake Agent · reading…` | An **RFQ draft form** auto-filling field by field: Mode `Sea FCL`, POL `INMAA/INTUT`, POD `DEHAM`, Equipment `40HC × 1`, Commodity `Cotton knit T-shirts`, Ready `18-Dec`, with the source words highlighted in the bubble | `● Extracted 7/7 fields` `Source: WhatsApp` |
| **02** | `Rates come from your own sheets` | Agent: `Rate Aggregator · 3 NVOCC sheets matched` | A **comparison table**: Carrier / Transit / All-in / Valid till, three rows from uploaded rate sheets (PDF, XLSX, email), cheapest flagged, a "Why" tooltip showing the source file and row. Button: `Draft quote` | `✓ Sheets parsed` `Quote drafted — awaiting approval` |
| **03** | `The Shipping Bill is checked before it's filed` | Checklist: `✓ Invoice ↔ packing list`, `✓ IEC/GSTIN`, `▲ HS code vs description`, `▲ FOB value mismatch` and a `Tool call` card (mono) like `check_sb(sb_draft_id) → 2 findings` | **Shipping Bill draft** (header + item row): `SB No. —  · Port INNSA1 · Invoice value USD ⟦SAMPLE⟧` with two fields highlighted amber: HS code `6109 10 00` flagged "description says *knitted*; confirm chapter 61 vs 62"; FOB `⟦SAMPLE⟧ vs invoice ⟦SAMPLE⟧` flagged. Inline `Accept suggestion` / `Edit` | `▲ 2 findings` → after accept `✓ Ready to file` |
| **04** | `Drawback is validated, then tracked` | `DBK Agent · schedule lookup`; `Advance/EPCG status: linked licence ⟦SAMPLE⟧, balance OK` | **DBK panel**: Tariff item, rate, cap, expected claim amount, with a single red `✕ Mismatch: item description differs from DBK schedule wording` resolved to green `✓ Matches`. Below: a small timeline: `Filed → LEO → Shipped → DBK scroll` | `✓ DBK validated` `Audit log: 14 actions` |

Every step ends with an **approval gesture** rendered in the mock (`Approve` / `Edit` buttons, cursor ring) because Stage 1 showed this is the trust story that wins (Hans, Sidecar, Softlink all gate on human approval).

- **Visual language inside the window:** `--m-surface` fill, 1px `--m-200` rules, Geist 12px labels, Geist Mono data, status chips per §2.1, **no skeleton bars** (show real content immediately), a visible audit-log counter at the bottom.
- **Copy (outside the window):**
  - Eyebrow: `SEE IT WORK`
  - **H2:** `One shipment, four checks, nothing filed without your approval.`
  - Step captions ≤ 10 words each (table above).
  - Footer microline under the window: `Sample data. Interface shown is the real product layout.` — **only true if the mock is built from the real components; otherwise change to "Illustrative interface".**
- **Technical implementation (zero lag):**
  - **State machine:** one root `<div class="showcase" data-step="1">`. Everything visible is pre-rendered DOM for all 4 steps; each step's elements carry `data-s="1|2|3|4"` and CSS decides visibility:
    ```css
    .showcase [data-s] { opacity: 0; transform: translate3d(0, 8px, 0); pointer-events: none;
      transition: opacity .2s cubic-bezier(.2,0,0,1), transform .35s cubic-bezier(.2,0,0,1); position: absolute; inset: 0; }
    .showcase[data-step="1"] [data-s="1"],
    .showcase[data-step="2"] [data-s="2"],
    .showcase[data-step="3"] [data-s="3"],
    .showcase[data-step="4"] [data-s="4"] { opacity: 1; transform: none; pointer-events: auto; }
    ```
    Panes sit in a `display: grid` stack (`grid-area: 1 / 1`) to avoid `position: absolute` height collapse, and each pane has `contain: layout paint style` so repaint stays local.
  - **Persistent elements** (window chrome, header fields that persist across steps, status chip row) stay mounted; only chip text and highlight classes change. Field-by-field "typing" in step 1 is done with **CSS `@keyframes` using `opacity` + `transform` per row with `animation-delay` steps**, triggered by a `data-step` change (class toggled once). No `width` animation, no JS typewriter.
  - **Scroll progression, no scroll listeners:** the section is `height: 400svh` with the window `position: sticky; top: 12svh`. Four invisible sentinel `<div>`s (each 100svh) sit in the flow; one `IntersectionObserver` (`rootMargin: "-45% 0px -45% 0px"`) sets `data-step` when a sentinel crosses the viewport midline. Total JS ≈ 25 lines (< 1 KB gz).
  - **Click path:** the sticky step list items are `<button role="tab" aria-selected>`; clicking calls `el.scrollIntoView({block:'center'})` on the matching sentinel (so scroll and tab state never diverge). Arrow keys move between tabs. With `prefers-reduced-motion` or `< 768px`, skip the tall scroll section entirely: render a normal tabbed UI (no sticky pinning), because scroll-pinning on mobile is where most janky scrollytelling dies.
  - **Demo run ticker:** computed from `data-step` (static values per step, e.g. `fields extracted 7 · findings 2 · DBK checks 1`), purely labels. Never a fake live counter.
  - **Assets:** zero images. The WhatsApp bubble, table, SB form, DBK panel are HTML. Total HTML ≈ 12–16 KB uncompressed. This is the cheapest and most credible way to "show".
  - **Svelte 5 note:** `let step = $state(1)`; a `use:observe` action sets it; markup identical. In Next: a single `'use client'` component for the observer + tabs; all four pane trees are **server components passed as children**, so they ship as HTML not JS.
  - **Accessibility:** step content is real text in DOM, `aria-live="polite"` on the status chip row only, window labelled `role="img"`-free (it is text); reduced-motion = instant swaps.
- **Test:** scroll the section at 4× CPU throttle; every frame must stay < 16.6 ms in the Performance panel.

---

## 3.4 Hard Numbers / Engineering Strip (replaces fake testimonials)

- **Goal:** *These people measure things, and the thing is fast and local.*
- **Visual:** four large mono numerals in a single rule-separated row (Hans/Shipmnts stat-band pattern), each with a one-line definition and a **"How we measured"** disclosure (`<details>`). On a Harbour (dark) band so it separates cleanly from the light showcase above and capabilities below.
- **Candidate stats — every one needs a benchmark script in the repo and a date stamp.** Values are placeholders:

  | Stat | Placeholder | Measurement method to publish |
  |---|---|---|
  | `Local query p95` | `⟦MEASURE⟧ ms` | `SQLite` job search over a ⟦N⟧-job synthetic dataset on a named laptop CPU, p95 over 1,000 runs |
  | `Cold start to usable` | `⟦MEASURE⟧ s` | App launch → job list interactive, named hardware |
  | `RFQ → draft quote` | `⟦MEASURE⟧ s` | median over ⟦N⟧ real-style test emails/WhatsApps; state the model/extractor used and field accuracy |
  | `Fields checked per Shipping Bill` | `⟦COUNT⟧` | count of validation rules actually implemented (a feature fact, not a performance claim) |

  Allowed **true-by-construction** claims even before benchmarks: `0 cloud round-trips for a job lookup`, `Works with no internet`, `1 local database file you own`, `Every AI action logged`. These can be shown as a second row of mono "tags".
- **Banned here:** "99% accuracy", "10× faster", "trusted by X teams" without a published method. Stage 1 found competitors doing exactly this and it reads as marketing (DocSynecX "99.0% accuracy / 10x faster", Winsoft's decorative "84% automation").
- **Exact copy:**
  - Eyebrow: `ENGINEERING, NOT ADJECTIVES`
  - **H2:** `Measured on a laptop, not a data centre.`
  - Footer line: `Benchmarks re-run every release. Method and raw numbers on /benchmarks.`  *(Only add if the page exists.)*
- **Implementation:**
  - Static server-rendered HTML. Count-up animations are **banned** (they cost frames and read as slop). Numerals simply fade-in via the generic reveal (below).
  - Generic reveal-once: one shared `IntersectionObserver` adds `.in` to any `[data-reveal]`; CSS: `opacity 0 → 1, translate3d(0,12px,0) → 0` over 350ms; observer disconnects after reveal. ~12 lines JS shared across the page.
  - `<details>` for the method disclosure (no JS).

---

## 3.5 Core Platform Capabilities — Hover-to-Play Cards + Expandable Drawers

- **Goal:** *There are three things it does for me: quote, clear and remember. I can see each one working.*
- **Visual:** Manifest section. **Three large horizontal "capability rows"** (not a bento grid, not three equal icon cards). Each row is an exclusive accordion item (`<details name="cap">`): left = mono index + title + one-line promise; right = a **micro-demo tile (16:10)**. Closed state shows the tile's poster. Open state shows the tile **plus** a spec drawer.

  | # | Row title | One-line promise | Micro-demo tile content (what plays) | Drawer (specs, mono, ≤ 3 bullets + 1 link) |
  |---|---|---|---|---|
  | **01** | `RFQ & Rate Aggregation` | `Emails, WhatsApps and carrier sheets become a comparable quote.` | WhatsApp text → fields highlight → 3 NVOCC rows slide into a comparison table → cheapest chip pulses once | `Inputs: email, WhatsApp, PDF/XLSX rate sheets` · `Output: quote draft with source row per rate` · `You approve before it leaves` |
  | **02** | `Customs, ICEGATE & DBK` | `Shipping Bills and Bills of Entry checked before you file.` | SB form with two amber fields → cursor accepts → chips flip to green → DBK line `✕ → ✓` | `SB/BoE draft checks: ⟦COUNT⟧ rules` · `DBK schedule validation, Advance Authorisation / EPCG tracking` · `Status: ICEGATE connectivity ⟦Live / In build⟧` |
  | **03** | `Company Brain` | `What your best operator knows, searchable by everyone.` | A question typed into a mono prompt, "Which consignee needs a CoO for Hamburg?", answer card with **3 cited source lines** (past job, email, SOP) | `Built from your jobs, emails and SOPs` · `Every answer cites its source` · `Stays on your machine` |

- **Hover-to-play mechanics (two tiers, choose per tile by what is cheaper):**
  - **Tier A (default, preferred): CSS/SVG animated UI mocks.** The tile is real HTML with `@keyframes` driven by a `.playing` class (`animation-play-state: paused` by default; `running` on `:hover`, `:focus-visible`, or `.is-active`). Zero network cost, zero decode, instant start, crisp at any DPI. Must be built by the same people building §3.3 so components are reused.
  - **Tier B (only if Tier A cannot express it): looped video.** Spec:
    - Encode **WebM (VP9) primary + MP4 (H.264 Baseline) fallback**, 960×600, 24fps, 3–5s seamless loop, **≤ 450 KB each**, no audio track, `-crf` tuned, `-movflags +faststart`.
    - Markup: `<video muted loop playsinline preload="none" poster="cap-01.avif" width="960" height="600">` with both `<source>`s. The poster (AVIF, ≤ 25 KB) *is* the closed state, so layout never shifts.
    - Loading: on first `pointerenter`/`focus`/`IntersectionObserver` with `rootMargin: 300px` set `preload="auto"` and call `play()`; on `pointerleave` call `pause()`; touch devices play when the tile is ≥ 60% visible and pause when not (one shared IO).
    - **Never** autoplay more than one video at a time. Reduced-motion: show the poster only, add a "Play" `<button>`.
  - Hover feedback on card: `transform: translate3d(0,-2px,0)` + border colour step; 120ms.
- **Exact headline & copy:**
  - Eyebrow: `WHAT IT DOES`
  - **H2:** `Quote it. Clear it. Remember it.`
  - Sub-line (≤ 22 words): `Three jobs that eat a forwarder's week, handled in one local system.`
  - Below the three rows, a single quiet link: `Full module list →` (to `/platform`), not on the landing page.
- **Technical implementation:**
  - Server-rendered `<details name="cap">` (exclusive accordion works natively in current Chromium/Safari/Firefox; fallback is simply that several can be open at once). Open/close animation: wrap drawer content in `<div class="drawer"><div>…</div></div>` with `.drawer { display:grid; grid-template-rows:0fr; transition: grid-template-rows .2s ease, opacity .2s; } details[open] .drawer { grid-template-rows:1fr; }`. Use the `::details-content` pseudo-element + `interpolate-size` where supported, falling back to the grid-rows trick.
  - Mock animations are authored as one small CSS file (`/styles/mocks.css`, ≤ 6 KB gz) with `animation-play-state` switched by a single class on the tile. No JS for Tier A.
  - Role selector (from Raft "verticals" pattern): above the rows, 3 tabs `Forwarder | CHA | NVOCC` swap **only** the drawer bullets and one sample line via `data-role` CSS (all variants in the DOM, hidden via `[hidden]`/CSS). No re-render, no fetch.
  - Svelte 5 note: `<details>` is native; Tier A requires no runes; Tier B uses a 15-line `use:hoverplay` action.

---

## 3.6 "Our Vision" — Atmospheric Section

- **Goal:** *These people are building the system of record for Indian trade, and it will be local-first.*
- **Visual:** full-bleed (100vw × `min(80svh, 760px)`) Harbour section. A second photograph: **a container ship alongside a Gujarat/Maharashtra-style port at dawn, shot from the water**, with the lower third darkened for text. Headline bottom-left over the dark band. Two small mono stat-lines on the right (true-by-construction facts only).
- **Generation prompt:**
  > *Photorealistic wide shot of a large container ship moored at an Indian deep-water port at first light, viewed from low across calm water. Ship stacked with muted-colour containers, gantry cranes beside it, soft mist, steel-blue and pale-grey palette with a thin warm line on the horizon, very low contrast, subtly desaturated, shallow haze separating depth layers, crisp detail on the vessel hull and cranes, 21:9 aspect ratio 3840×1646, dark smooth water in the lower third for text overlay, no people, no readable names or logos, no text, no sun flare, no painterly or illustrated look.*
- **Exact headline & copy:**
  - Eyebrow: `OUR VISION`
  - **H2 (solid off-white, no gradient):** `India's trade moves on paperwork. We are building the system that does it with you.`  *(If too long, use: `The operating system for Indian trade.`)*
  - Sub: `Local-first, so it is fast and yours. AI-native, so it reads what your team reads. Compliant by design, so nothing is filed unchecked.`
  - Link: `Read the engineering notes →` *(only if a page exists; otherwise omit)*
- **Implementation:**
  - `<picture>` with AVIF/WebP, `loading="lazy"`, explicit `aspect-ratio: 21 / 9`; ≤ 120 KB AVIF at 1920w; solid `#0C1620` background-colour as the placeholder (no blur-up JS).
  - Optional subtle parallax using the same CSS scroll-timeline snippet as the hero, `translate3d` only, ≤ 3% travel.
  - Text over image: static gradient scrim, contrast verified ≥ 7:1.

---

## 3.7 Final CTA + Footer

- **Goal:** *I know exactly what happens when I click, and it is low-commitment.*
- **Visual:** Manifest light band with a **single inline form** (Ramp's inline-field pattern): `Work email` + `Book a 20-minute demo` (signal). Left of it, a compact "what happens next" 3-step mono list: `01 You send one real RFQ or Shipping Bill · 02 We run it through StrideShip live · 03 You decide`. Second action under it: `See the sample Shipping Bill again ↑`.
- **Exact copy:**
  - **H2:** `Bring one real shipment.`
  - Sub: `We will run it through StrideShip on a call and show you what it catches.`
  - Micro-line: `20 minutes · No commitment · If there is nothing to fix, we will tell you.` (kept from `PRODUCT.md`, the one line from the old voice worth keeping.)
- **Footer architecture (Raft/Vercel-style, but 4 columns max):**
  | Product | Resources | Company | Legal |
  |---|---|---|---|
  | Platform · Customs & DBK · RFQ & Rates · Company Brain | Docs · Changelog · Benchmarks · Security | About · Contact · Careers *(only if open roles)* | Privacy · Terms · DPDP notice |
  Bottom row: `© 2026 StrideShip` · mono build string `v0.x · built <date>` · region `Mumbai, India` *(only if true)*.
- **Changelog strip (replaces testimonials as proof of motion):** above the footer, the **latest 3 shipped items with dates** (e.g. `09 Dec — DBK schedule check added to SB review`). Pulled at build time from a static `changelog.json`. If there are fewer than 3 real entries, omit the strip rather than pad it.
- **Implementation:**
  - Form posts to the existing `resend` integration (it's already a dependency) through a Next route handler; progressive enhancement: works with JS disabled; `required` + `type="email"`; honeypot field; success state swaps the button text in place with no layout shift.
  - Footer is static HTML; no accordion on desktop; on mobile, columns collapse into `<details>` (native).
  - Cookie consent: **do not ship a blocking cookie modal.** If analytics is added, use a cookieless tool and a small non-modal notice at the bottom (Stage 1 and the Raft About capture show modals that obscure the hero).

---

# 4. Implementation Checklist & Asset List

## 4.1 Prioritised build order

### Phase 1 — Core layout & design tokens (target: 1–2 days)
1. Rewrite `PRODUCT.md` and `DESIGN.md` to match this blueprint; remove the "italic serif accent" rule and the "bespoke firm / not SaaS" positioning.
2. Create `tokens.css` (§2.1, §2.2) and a minimal reset; self-host Geist + Geist Mono (WOFF2, Latin subset, preload two files).
3. Build the static shells: Nav, Hero (with placeholder image and the SB status card), Ecosystem strip (CSS marquee), Hard Numbers (placeholders), Capabilities (static, `<details>`), Vision (placeholder image), CTA + Footer. **No client JS yet.** Verify Lighthouse on mobile ≥ 95 performance with placeholders.
4. Remove from the landing route: `lenis`, `framer-motion`, `gsap`, heavy hero canvas/scroll-sequence code (`scrollforhero/` folder in repo root suggests one existed — do not reuse). Add the CI Lighthouse gate (§2.3).
5. Wire the CTA form to `resend` through a route handler; add the honeypot.

### Phase 2 — Interactive ERP showcase (target: 2–3 days)
6. Build the `Showcase` component (§3.3): static four-state DOM, CSS-only transitions, `IntersectionObserver` step sentinel, tab buttons, reduced-motion and mobile tabbed fallback.
7. Replace `⟦SAMPLE⟧` values with a **real, anonymised test case** run through the actual product (SB check findings, DBK result); screenshot the real UI and make the mock match it. If the product cannot yet produce a step, label that step `Illustrative`.
8. Build the real hero SB status card and ensure it matches step 3 of the showcase (visual consistency = credibility).
9. Instrument: INP and long-task observer in dev only, to check the 4× throttle target.

### Phase 3 — Hover micro-demos, benchmarks and polish (target: 2–3 days)
10. Build the three Tier-A CSS/SVG micro-demos (§3.5) reusing Phase 2 components; only fall back to Tier B video where unavoidable.
11. Write the benchmark scripts (Rust `criterion`/hyperfine runs for lookup p95, cold start; extraction test set for RFQ speed/accuracy) and publish `/benchmarks` with raw outputs; replace the `⟦MEASURE⟧` placeholders.
12. Add the changelog strip fed from `changelog.json`.
13. Final art pass: real hero + vision images (AVIF/WebP/JPEG fallback), contrast check against the lightest hero region, OG image, favicon.
14. Accessibility pass: keyboard path through showcase tabs and accordions, focus rings (2px `--steel`), `prefers-reduced-motion`, 200% zoom, screen-reader reading order.
15. Performance sign-off against §2.3 on a real mid-range Android + desktop with 4× CPU throttle.

## 4.2 Asset list

| # | Asset | Spec | Source | Phase |
|---|---|---|---|---|
| A1 | **Hero photograph** (night container terminal, blue hour) | 3840×2560 master → AVIF 960/1440/1920w ≤ 140 KB, WebP + JPEG fallback; plus mobile 1080×1350 crop | You generate (prompt in §3.1) | 1 (placeholder) / 3 (final) |
| A2 | **Hero near-layer cutout** (quay edge/container, transparent bg) | AVIF/PNG with alpha, ≤ 60 KB | You generate (or mask A1) | 3 |
| A3 | **Vision photograph** (container ship at dawn, 21:9) | 3840×1646 master → AVIF 1920w ≤ 120 KB, WebP, JPEG | You generate (prompt in §3.6) | 3 |
| A4 | **OG / social image** | 1200×630, HTML-rendered screenshot of the Showcase step 3 over the hero tint | Screenshot from real UI | 3 |
| A5 | **Geist + Geist Mono** | WOFF2 subset, ≤ 70 KB | Download (OFL) | 1 |
| A6 | **Real product screenshots / test case** (SB review, DBK panel, RFQ comparison) | Used as the *reference* the HTML mocks must match | Record from the actual app | 2 |
| A7 | **Anonymised sample dataset** (1 export, 3 NVOCC rate sheets as PDF/XLSX, 1 WhatsApp thread, 1 SB with deliberate errors) | Fictional entities, real structure | You prepare | 2 |
| A8 | **Micro-demo screen recordings** *(only if Tier B needed)* | 960×600, 24fps, 3–5s loops, no audio; export WebM (VP9) + MP4 (H.264) ≤ 450 KB each; poster AVIF ≤ 25 KB each | Record the real app, e.g. with OBS at 1920×1200 then `ffmpeg` downscale | 3 |
| A9 | **Poster frames** for A8 | AVIF 960×600 | Extract from A8 | 3 |
| A10 | **Benchmark outputs** (raw logs + scripts) | Text, committed in repo; hardware named | You run | 3 |
| A11 | **`changelog.json`** | Real dated entries only | Your git history | 3 |
| A12 | **Favicon / wordmark SVG** | Existing `Strideship logos/` folder in repo | Existing | 1 |

`ffmpeg` references (for A8), to hit the size budget:
```
ffmpeg -i in.mov -vf "scale=960:-2,fps=24" -an -c:v libvpx-vp9 -b:v 0 -crf 38 -row-mt 1 out.webm
ffmpeg -i in.mov -vf "scale=960:-2,fps=24" -an -c:v libx264 -profile:v baseline -crf 30 -movflags +faststart out.mp4
ffmpeg -i in.mov -vf "scale=960:-2" -frames:v 1 poster.png   # then convert to AVIF
```

## 4.3 Definition of done

- A new visitor can say, after 10 seconds without reading body copy: *"It reads my WhatsApp, builds the quote, checks the Shipping Bill and drawback, and I approve."* (Test with 5 people from the target audience; record what they say.)
- Every number on the page links to a method or is a labelled `Sample data`.
- No fabricated names, quotes, logos, counts or "trusted by" lines. Plates in the ecosystem strip show truthful `Live / In build / Planned` status.
- Lighthouse CI passes the §2.3 budget; scroll stays 60fps at 4× CPU throttle through the showcase.
- Zero banned items present: image-sequence scrollytelling, italic-serif accent headlines, bento grids with filler icons, walls of text, fake social proof.

## 4.4 Open decisions for you

1. **Positioning:** confirm that the public positioning is now *"AI-native freight & customs ERP (product)"*, replacing the old *"bespoke systems firm"* messaging in `PRODUCT.md`.
2. **Framework:** keep Next.js (recommended, since the repo already is Next 16) or rebuild the marketing site in SvelteKit. The blueprint works for either; Next lets you reuse `resend` and the existing deploy.
3. **ICEGATE status plates:** decide, per integration, what is truly `Live` today, because the strip's credibility depends on it.
4. **Pricing:** Stage 1 showed Shipmnts is the only competitor with public pricing. If StrideShip has a model, a `Pricing` link in the nav would be a differentiator; not included here because no pricing was provided.
