# PRODUCT.md — StrideShip

> Source of truth for copy and positioning. Visual rules live in `DESIGN.md`; the full rationale is in `strideship_website_blueprint.md`.

## What StrideShip is
A **local-first, AI-native freight forwarding and Indian customs ERP** (Rust, Svelte, SQLite). It reads RFQs from email and WhatsApp, aggregates NVOCC rate sheets, checks ICEGATE Shipping Bills and Bills of Entry, validates duty drawback (DBK), tracks Advance Authorisation / EPCG, and keeps a searchable "Company Brain" of how the team operates.

## Who it is for
Indian freight forwarders, CHAs and NVOCCs. Operators who live in ICEGATE, rate sheets, WhatsApp and Excel, and who are tired of re-keying.

## Core claims (only claim what is true)
- AI proposes, a human approves, every action is logged.
- Local-first: fast, works offline, data stays on the user's machine.
- Integration status is always shown honestly (Live / In build / Planned) in the ecosystem strip in `src/components/landing/ecosystem.tsx`.
- No fabricated customers, quotes, logos or benchmark numbers. Benchmarks are filled in `src/components/landing/stats.tsx` only after they are measured.

## Voice
Precise, understated, real logistics vocabulary (ICEGATE, DBK, SB/BoE, NVOCC, Nhava Sheva). Short sentences. No "seamless", no hype, no buzzwords. Each section leads with a visual artifact; copy is secondary.

## Kept phrases
- "If there is nothing to fix, we will tell you."
- "AI proposes, you approve."
