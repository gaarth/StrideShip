# DESIGN.md — StrideShip ("Manifest & Harbour")

Implemented in `src/components/landing/landing.css` (scoped under `.ss`). Full rationale: `strideship_website_blueprint.md`.

## Surfaces
- **Harbour (dark):** `#070D14` base, `#0C1620` panel, `#122130` card, hairline `rgba(255,255,255,.10)`.
- **Manifest (light):** `#F4F5F1` page, `#FBFBF8` app window, hairlines `#DADCD3` / `#C2C7BA`.

## Text
Ink `#0E1A24` / `#3B4A57` / `#66727D` on light. `#EEF2F5` / `#A9B6C2` / `#7B8A98` on dark.

## Action and status
- Signal (primary CTA): `#E8590C`. The only loud colour.
- Compliant `#1F8A5B`, Review `#B7791F`, Mismatch `#C0392B`, In progress `#3A6EA5`. Colour is never the only signal: always glyph plus word.

## Typography
Geist (UI and headings) and Geist Mono (HS codes, SB numbers, eyebrows, metrics). No serifs, no italic accent words, no gradient text.

## Motion and performance rules
- Animate `transform` and `opacity` only. Durations 120 / 200 / 350 / 600 ms max. No springs.
- No scroll listeners, no GSAP / Framer Motion / Lenis on the landing page. Use `IntersectionObserver`, `position: sticky` and CSS scroll-timeline.
- One glass element per viewport, blur ≤ 16px, none on mobile.
- Hover micro-demos are CSS mocks first; video only if unavoidable (≤ 500 KB, `preload="none"`, poster).
- Budget: LCP ≤ 1.0s desktop, CLS ≤ 0.02, landing JS ≤ 45 KB gzip.

## Bans
Heavy canvas or image-sequence scrollytelling, italic-serif accent headlines, bento grids with filler icons, walls of text, fake social proof.

## Gotcha
`globals.css` forces `* { font-weight: 400 !important }` and styles `h1–h6`/`em`. The landing CSS overrides these via the `--fw` variable pattern. Avoid Tailwind-colliding class names (`.h-2` is a Tailwind height utility); landing classes use the `ss-` prefix.
