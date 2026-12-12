export type ConnectorStatus = "In build" | "Planned";

export type ConnectorInfo = {
  id: string;
  name: string;
  shortLabel: string;
  logo: string;
  microTag?: string;
  lane: "outer" | "inner";
  status: ConnectorStatus;
  category: "Messaging & Intake" | "Rate Sheets & Ops" | "Indian Customs & DGFT" | "Accounting";
  direction: string;
  summary: string;
  inputs: string[];
  outputs: string[];
  sampleField: {
    source: string;
    parsed: string;
    check: string;
  };
};

export const CONNECTORS: ConnectorInfo[] = [
  {
    id: "whatsapp",
    name: "WhatsApp",
    shortLabel: "WhatsApp",
    logo: "/logos/connectors/whatsapp.svg",
    lane: "outer",
    status: "In build",
    category: "Messaging & Intake",
    direction: "Inbound RFQs & Voice Notes",
    summary:
      "Reads messy WhatsApp RFQs, forwarded rate screenshots, and Hinglish shipment updates directly from desk groups without re-typing.",
    inputs: ["Forwarded RFQ threads", "Packing list photos & PDFs", "Container & BL status pings"],
    outputs: ["Structured RFQ record", "Customer quote reply draft", "Exception alert to desk lead"],
    sampleField: {
      source: "\"Need 2x40HC Nhava to Hamburg next wk, textile garments ~18T\"",
      parsed: "POL: INNSA · POD: DEHAM · 2×40'HC · 18,000 kg",
      check: "Matched 4 NVOCC tariffs · Flagged missing Incoterms",
    },
  },
  {
    id: "outlook",
    name: "Microsoft Outlook",
    shortLabel: "Outlook",
    logo: "/logos/connectors/outlook.svg",
    lane: "outer",
    status: "In build",
    category: "Messaging & Intake",
    direction: "Bidirectional Desk Mail",
    summary:
      "Ingests shipper bookings, Commercial Invoices, and carrier amendments from shared Outlook mailboxes and prepares human-approved replies.",
    inputs: ["Shipper .eml/.msg threads", "Commercial Invoice & PL attachments", "DO & BL release emails"],
    outputs: ["Drafted quote replies", "Checklist diff alerts", "Audit-linked thread history"],
    sampleField: {
      source: "RE: Revised CI + PL · Meridian Apparels (Inv #MA-8841)",
      parsed: "FOB USD 48,920 · 12,000 PCS · HS 6109.10",
      check: "Caught USD 90 FOB discrepancy vs Packing List",
    },
  },
  {
    id: "teams",
    name: "Microsoft Teams",
    shortLabel: "Teams",
    logo: "/logos/connectors/teams.svg",
    lane: "outer",
    status: "In build",
    category: "Messaging & Intake",
    direction: "Internal Desk Handoffs",
    summary:
      "Routes escalation cards, margin overrides, and customs query approvals to the exact pricing or CHA lead inside Teams.",
    inputs: ["Pricing approval requests", "CHA query escalations", "Shift handoff summaries"],
    outputs: ["1-click approval cards", "Margin rule override logs", "Port cut-off reminders"],
    sampleField: {
      source: "@Pricing-Desk · Quote Q-0412 margin below 12% floor",
      parsed: "Base USD 1,840 · Floor 12% → Drafted USD 2,061",
      check: "Waiting for Arjun (Pricing Lead) approval",
    },
  },
  {
    id: "excel",
    name: "Microsoft Excel",
    shortLabel: "Excel",
    logo: "/logos/connectors/excel.svg",
    lane: "outer",
    status: "In build",
    category: "Rate Sheets & Ops",
    direction: "Tariff & Packing List Parser",
    summary:
      "Normalises inconsistent carrier rate workbooks, surcharge tabs, and multi-tab exporter packing lists into one queryable local schema.",
    inputs: ["Carrier .xlsx/.csv tariff sheets", "Multi-tab surcharge addenda", "Exporter packing lists"],
    outputs: ["Normalised lane buy-rates", "Row-level source citations", "Margin-checked quote tables"],
    sampleField: {
      source: "nvocc_a_dec.xlsx · Sheet 'EU_West' · Row 12",
      parsed: "INNSA → DEHAM 40'HC · Ocean $1,390 + BAF $180 + THC $270",
      check: "All-in $1,840 · Validity verified through Dec 31",
    },
  },
  {
    id: "icegate",
    name: "ICEGATE",
    shortLabel: "ICEGATE",
    logo: "/logos/connectors/cbic-256.png",
    microTag: "ICE",
    lane: "outer",
    status: "In build",
    category: "Indian Customs & DGFT",
    direction: "Pre-Filing Validation & Status",
    summary:
      "Cross-checks Shipping Bill and Bill of Entry drafts against Commercial Invoice, Packing List, and Indian Customs Tariff rules before portal submission.",
    inputs: ["Shipping Bill / BoE JSON & XML", "Commercial Invoice + PL pairs", "Customs Tariff & BCD/IGST schedules"],
    outputs: ["Line-by-line mismatch report", "HSN duty & cess audit", "Ready-to-upload flatfile draft"],
    sampleField: {
      source: "SB Draft #INNSA1-0412 · Line 03 · HSN 61091000",
      parsed: "Net Wt 4,820 kg (SB) vs 4,280 kg (PL)",
      check: "BLOCKED before filing · Transposed digits caught",
    },
  },
  {
    id: "esanchit",
    name: "e-Sanchit",
    shortLabel: "e-Sanchit",
    logo: "/logos/connectors/cbic-256.png",
    microTag: "e-S",
    lane: "outer",
    status: "In build",
    category: "Indian Customs & DGFT",
    direction: "Document Readiness & IRN Prep",
    summary:
      "Verifies PDF/A compliance, document code mapping, resolution, and digital signature readiness for every supporting upload before IRN generation.",
    inputs: ["CI, PL, CoO, Test Certificates", "ICEGATE document type codes", "Signatory metadata"],
    outputs: ["PDF/A-1b compliant bundles", "Document code checklist", "Missing annexure flags"],
    sampleField: {
      source: "Bundle #SB-0412 · 4 supporting documents",
      parsed: "CI (380000) · PL (271000) · CoO (861000)",
      check: "Verified DPI >= 200 · Flagged unsigned CoO page 2",
    },
  },
  {
    id: "dgft",
    name: "DGFT",
    shortLabel: "DGFT",
    logo: "/logos/connectors/emblem-gold-256.png",
    microTag: "DGFT",
    lane: "inner",
    status: "In build",
    category: "Indian Customs & DGFT",
    direction: "ITC(HS) & Scrip Rules",
    summary:
      "Applies Foreign Trade Policy conditions, Restricted/SCOMET policy flags, and RoDTEP / RoSCTL caps per 8-digit ITC(HS) code.",
    inputs: ["8-digit ITC(HS) codes", "RoDTEP & RoSCTL rate schedules", "IEC & policy circulars"],
    outputs: ["Export policy clearance check", "RoDTEP cap calculation", "Notification citation"],
    sampleField: {
      source: "ITC(HS) 61091000 · Cotton T-shirts, knitted",
      parsed: "Policy: Free · RoSCTL eligible · Cap ₹16.40/pc",
      check: "Verified against current DGFT schedule",
    },
  },
  {
    id: "dbk",
    name: "Duty Drawback",
    shortLabel: "DBK",
    logo: "/logos/connectors/emblem-navy-256.png",
    microTag: "DBK",
    lane: "inner",
    status: "In build",
    category: "Indian Customs & DGFT",
    direction: "All-Industry & Brand Rate",
    summary:
      "Maps export line items to CBIC All-Industry Rate (AIR) Drawback schedules and reconciles FOB caps and unit weights.",
    inputs: ["Shipping Bill item lines", "CBIC Drawback Schedule", "FOB & unit weight figures"],
    outputs: ["DBK serial & rate validation", "Claim ceiling calculation", "Short-claim warnings"],
    sampleField: {
      source: "DBK Serial 610901 · Knitted cotton garments",
      parsed: "AIR 2.6% FOB · Cap ₹24.50/kg · Claimed ₹84,610",
      check: "Confirmed optimal AIR vs Brand Rate threshold",
    },
  },
  {
    id: "epcg",
    name: "EPCG / Adv. Auth.",
    shortLabel: "EPCG / AA",
    logo: "/logos/connectors/emblem-gold-256.png",
    microTag: "EPCG",
    lane: "inner",
    status: "In build",
    category: "Indian Customs & DGFT",
    direction: "Authorisation Ledger Tracking",
    summary:
      "Tracks export obligation balances, licence expiry windows, and BoE/SB utilisation across EPCG and Advance Authorisation files.",
    inputs: ["EPCG & AA licence copies", "Linked Shipping Bills & BoEs", "EODC milestone dates"],
    outputs: ["Remaining EO balance", "90-day expiry alerts", "Utilisation reconciliation"],
    sampleField: {
      source: "AA Licence #031084921 · Plastics & Film",
      parsed: "Obligation 74% fulfilled · ₹18.4L remaining",
      check: "2 Shipping Bills queued for endorsement linkage",
    },
  },
  {
    id: "nvocc",
    name: "NVOCC Rate Sheets",
    shortLabel: "NVOCC Sheets",
    logo: "/logos/connectors/pdf.svg",
    lane: "inner",
    status: "In build",
    category: "Rate Sheets & Ops",
    direction: "Multi-Format Tariff Ingestion",
    summary:
      "Parses unstructured PDF rate cards, image tables, and multi-sheet Excel tariffs from NVOCCs and co-loaders with line-number provenance.",
    inputs: ["PDF carrier tariffs", "Google Sheets / XLSX co-loader rates", "Surcharge notices (GRI/PSS/BAF)"],
    outputs: ["Comparable door/port matrix", "Free-time & detention comparison", "Validity expiry tracking"],
    sampleField: {
      source: "maersk_q4_west_india.pdf · Page 4 · Row 19",
      parsed: "INMUN → NLRTM 40'HC · Base $1,420 · 14d free time",
      check: "Ranked #2 on cost, #1 on free-day detention",
    },
  },
  {
    id: "carrier-mail",
    name: "Carrier Email",
    shortLabel: "Carrier Email",
    logo: "/logos/connectors/gmail.svg",
    lane: "inner",
    status: "In build",
    category: "Rate Sheets & Ops",
    direction: "Booking & Arrival Updates",
    summary:
      "Extracts vessel rollovers, SI cut-offs, VGM deadlines, and IGM/EGM confirmations directly from carrier operational emails.",
    inputs: ["Booking confirmations", "Vessel schedule change notices", "Arrival Notice & IGM emails"],
    outputs: ["Cut-off timeline updates", "Rollover customer alert drafts", "Demurrage countdowns"],
    sampleField: {
      source: "Notice: MSC AURORA V.448W · Gate-in cut-off shifted",
      parsed: "New VGM Cut-off: 14 Dec 18:00 IST (was 15 Dec)",
      check: "Flagged 3 active bookings on INNSA terminal",
    },
  },
  {
    id: "tally",
    name: "TallyPrime",
    shortLabel: "Tally",
    logo: "/logos/connectors/tally.svg",
    lane: "inner",
    status: "Planned",
    category: "Accounting",
    direction: "Voucher & Job Costing Export",
    summary:
      "Scheduled accounting connector to map approved job profitability, vendor bills, and GST/customs disbursements directly into TallyPrime ledgers.",
    inputs: ["Approved job P&L sheets", "CHA & carrier vendor invoices", "GST HSN & TDS breakups"],
    outputs: ["Tally XML voucher drafts", "Job-wise margin reconciliation", "Unbilled disbursement flags"],
    sampleField: {
      source: "Job #SS-2026-0412 · Margin Summary",
      parsed: "Revenue ₹1,94,200 · Cost ₹1,68,400 · Net 13.3%",
      check: "Planned connector · CSV/XML export preview ready",
    },
  },
];
