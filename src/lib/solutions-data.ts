export type RoleOperationTab = {
  id: string;
  label: string;
  headline: string;
  summary: string;
  inputs: string[];
  checks: string[];
  outputs: string[];
  sample: {
    title: string;
    badge: string;
    rows: { label: string; value: string; status?: "ok" | "warn" | "risk" }[];
  };
};

export type SolutionDesk = {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  heroSummary: string;
  image: string;
  deskCode: string;
  primarySystems: string[];
  headlineStat: {
    label: string;
    value: string;
    detail: string;
  };
  beforeItems: string[];
  afterItems: string[];
  operations: RoleOperationTab[];
  faqs: { q: string; a: string }[];
};

export const SOLUTIONS_DESKS: SolutionDesk[] = [
  {
    slug: "freight-forwarders",
    title: "Freight Forwarders",
    shortTitle: "Freight Forwarders",
    tagline: "Turn scattered WhatsApp RFQs and NVOCC tariffs into margin-checked quotes.",
    heroSummary:
      "Your pricing desk spends half the morning hunting across 18 Excel sheets, PDF circulars, and Outlook threads before quoting a single container. StrideShip normalises every tariff locally and drafts transparent quotes in seconds.",
    image: "/images/desks/forwarders.jpg",
    deskCode: "DESK 01 · FORWARDING",
    primarySystems: ["WhatsApp", "Microsoft Outlook", "Microsoft Excel", "NVOCC Rate Sheets", "Carrier Email"],
    headlineStat: {
      label: "Quote Workflow",
      value: "1 Desk",
      detail: "WhatsApp RFQ, NVOCC Excel matrix, and margin approval in one local workspace.",
    },
    beforeItems: [
      "Re-keying lane, container size, and cargo weight from WhatsApp into three different Excel tabs",
      "Quoting expired carrier rates or forgetting BAF/PSS/THC surcharges buried in PDF footnotes",
      "Inconsistent margin floors across sales reps with zero visibility into quoted vs booked P&L",
    ],
    afterItems: [
      "Instant structured intake from WhatsApp, Outlook, and PDF packing lists with missing-field prompts",
      "Side-by-side NVOCC comparison citing exact workbook, tab, and row number on every line",
      "Automated firm margin rules and detention free-time checks before any quote leaves the desk",
    ],
    operations: [
      {
        id: "rfq",
        label: "RFQ Intake & Quoting",
        headline: "Normalise every rate sheet before quoting.",
        summary:
          "Drop carrier Excel workbooks and PDF rate cards once. When an RFQ arrives on WhatsApp or Outlook, StrideShip pulls valid buy-rates, layers local port charges, and enforces your margin floor.",
        inputs: ["WhatsApp RFQ messages & voice transcripts", "Multi-tab carrier Excel / PDF tariffs", "Customer tier & margin floor rules"],
        checks: ["Rate validity & GRI expiry verification", "THC / BAF / LSS surcharge completeness", "Minimum margin floor & credit hold check"],
        outputs: ["Ranked 3-option quote comparison", "Client-ready email / WhatsApp draft", "Row-level cost provenance log"],
        sample: {
          title: "Quote Draft · Q-0412 (INNSA → DEHAM)",
          badge: "Margin Rule Applied",
          rows: [
            { label: "Cargo & Equipment", value: "2 × 40'HC · Garments · 18,000 kg", status: "ok" },
            { label: "Best Buy Rate (NVOCC A)", value: "USD 1,840 all-in (Row 12)", status: "ok" },
            { label: "Margin Rule", value: "Raised 8.4% → 12.0% firm floor", status: "warn" },
            { label: "Detention Free Days", value: "14 days at POD verified", status: "ok" },
          ],
        },
      },
      {
        id: "booking",
        label: "Booking & Cut-Offs",
        headline: "Never miss a VGM, SI, or terminal gate-in shift.",
        summary:
          "Carrier rollout and cut-off emails are parsed automatically against active bookings so operations teams catch shifted windows before cargo misses the vessel.",
        inputs: ["Carrier booking confirmations", "Terminal VGM & Form-13 notices", "Vessel schedule amendments"],
        checks: ["SI vs Commercial Invoice weight match", "Gate-in & VGM cut-off collision detection", "Container seal & ISO code syntax check"],
        outputs: ["Live shipment milestone board", "Client amendment notice draft", "Trucking dispatch alert"],
        sample: {
          title: "Booking Monitor · MSC AURORA V.448W",
          badge: "Cut-off Shifted",
          rows: [
            { label: "SI Submission Deadline", value: "14 Dec · 16:00 IST", status: "ok" },
            { label: "VGM Cut-off Change", value: "Moved 15 Dec → 14 Dec 18:00", status: "risk" },
            { label: "Bookings Impacted", value: "3 active FCL jobs at JNPT", status: "warn" },
            { label: "Action Required", value: "CHA & transporter notified", status: "ok" },
          ],
        },
      },
      {
        id: "handover",
        label: "CHA & Job P&L Handoff",
        headline: "Clean handoffs from pricing to customs and billing.",
        summary:
          "Every approved booking passes its Commercial Invoice, Packing List, and quoted buy/sell ledger straight to the customs and finance desks with zero re-entry.",
        inputs: ["Approved quote & booking folder", "Vendor detention / CFS bills", "Job P&L variance rules"],
        checks: ["Quoted vs actual vendor cost variance", "Unbilled local charges & THC audit", "Complete document pack verification"],
        outputs: ["Structured CHA job packet", "Job margin summary", "Billing export draft"],
        sample: {
          title: "Job Handoff · #SS-2026-0412",
          badge: "Verified Pack",
          rows: [
            { label: "Quoted Revenue", value: "INR 1,94,200", status: "ok" },
            { label: "Actual Carrier + Local Cost", value: "INR 1,68,400", status: "ok" },
            { label: "Net Realised Margin", value: "13.3% (Above 12% target)", status: "ok" },
            { label: "CHA Packet", value: "CI + PL + Booking linked", status: "ok" },
          ],
        },
      },
    ],
    faqs: [
      {
        q: "Do my carrier rate sheets have to be uploaded to a public cloud?",
        a: "No. StrideShip runs locally on your machine using Rust and SQLite, so proprietary NVOCC contracts and client margins stay inside your office.",
      },
      {
        q: "Can it handle unstructured PDFs and image rate sheets?",
        a: "Yes. Rate tables from PDFs, Excel workbooks, and forwarded screenshots are parsed into a normalised lane matrix with source row citations.",
      },
    ],
  },
  {
    slug: "customs-brokers",
    title: "Customs Brokers (CHAs)",
    shortTitle: "Customs Brokers",
    tagline: "Catch transposed weights, HSN errors, and Drawback mismatches before ICEGATE.",
    heroSummary:
      "A single transposed digit between a Packing List and Shipping Bill holds a container at Nhava Sheva and triggers amendments. StrideShip reconciles every field locally before a draft ever reaches ICEGATE or e-Sanchit.",
    image: "/images/desks/customs.jpg",
    deskCode: "DESK 02 · CUSTOMS & CHA",
    primarySystems: ["ICEGATE", "e-Sanchit", "DGFT", "Duty Drawback", "EPCG / Adv. Auth."],
    headlineStat: {
      label: "Pre-Filing Audit",
      value: "4-Way Diff",
      detail: "Cross-checks CI, Packing List, CoO, and Shipping Bill / BoE line-by-line before upload.",
    },
    beforeItems: [
      "Manual eye-balling of 40-page Commercial Invoices against Packing Lists at 9 PM",
      "Missed RoDTEP / Drawback caps or wrong 8-digit ITC(HS) sub-headings triggering queries",
      "e-Sanchit rejections from non-PDF/A scans, low DPI, or missing document code tags",
    ],
    afterItems: [
      "Deterministic field-level diff catching net/gross weight swaps, FOB/CIF errors, and unit mismatches",
      "Automated 8-digit HSN duty, BCD/IGST, RoDTEP, and DBK serial checks with tariff citations",
      "PDF/A pre-flight validation and document-code tagging ready for clean e-Sanchit IRN generation",
    ],
    operations: [
      {
        id: "sb-boe",
        label: "SB & BoE Pre-Check",
        headline: "Every line item reconciled before ICEGATE upload.",
        summary:
          "Compare Commercial Invoice, Packing List, and Checklist side-by-side. StrideShip highlights transposed digits, missing port codes, and unit mismatches instantly.",
        inputs: ["Commercial Invoice & Packing List PDFs", "Checklist / Shipping Bill XML/JSON", "Previous importer/exporter HSN history"],
        checks: ["Net vs Gross weight & UQC consistency", "FOB, Freight, Insurance & CIF arithmetic", "Port code, IEC & AD code accuracy"],
        outputs: ["Annotated checklist diff report", "ICEGATE-ready draft verification", "Signed-off audit trail"],
        sample: {
          title: "Checklist Diff · SB #INNSA1-0412",
          badge: "2 Flags Caught",
          rows: [
            { label: "Line 03 · Net Weight", value: "4,820 kg (SB) vs 4,280 kg (PL)", status: "risk" },
            { label: "FOB Total Value", value: "USD 48,920 vs USD 48,830", status: "warn" },
            { label: "HSN 61091000", value: "Matched past 14 clearances", status: "ok" },
            { label: "AD Code & Port", value: "INNSA1 · Verified", status: "ok" },
          ],
        },
      },
      {
        id: "schemes",
        label: "DBK, RoDTEP & EPCG",
        headline: "Claim every rupee cleanly without post-export notices.",
        summary:
          "Validate All-Industry Drawback serials, RoDTEP value caps, and Advance Authorisation / EPCG obligation linkages automatically per line item.",
        inputs: ["Shipping Bill scheme selections", "CBIC DBK & DGFT RoDTEP schedules", "Active AA / EPCG licence ledger"],
        checks: ["AIR DBK % and per-kg cap compliance", "RoDTEP eligibility & restricted HSN flags", "Authorisation import-export norm balance"],
        outputs: ["Scheme benefit breakdown", "Short-claim opportunity alerts", "Endorsement ledger update"],
        sample: {
          title: "Incentive Check · 12,000 PCS Garments",
          badge: "Claim Optimised",
          rows: [
            { label: "DBK Serial 610901", value: "2.6% FOB · INR 84,610", status: "ok" },
            { label: "RoSCTL Entitlement", value: "INR 1,96,800 (Within cap)", status: "ok" },
            { label: "EPCG Endorsement", value: "Lic #031084921 linked", status: "ok" },
            { label: "Compliance Status", value: "Ready for final checklist", status: "ok" },
          ],
        },
      },
      {
        id: "esanchit",
        label: "e-Sanchit Readiness",
        headline: "Zero portal rejections on supporting documents.",
        summary:
          "Ensure every Commercial Invoice, Packing List, Certificate of Origin, and test report meets e-Sanchit PDF/A, size, DPI, and document-code rules.",
        inputs: ["Supporting PDFs & scanned images", "ICEGATE document type codes", "Digital signature requirements"],
        checks: ["PDF/A-1b format & 200+ DPI legibility", "Page count & file size compliance", "Mandatory annexure completeness"],
        outputs: ["Merged PDF/A upload bundles", "Document-code mapping sheet", "Missing signature alerts"],
        sample: {
          title: "e-Sanchit Pre-Flight · Bundle #0412",
          badge: "1 Signature Needed",
          rows: [
            { label: "Commercial Invoice (380000)", value: "PDF/A-1b · 300 DPI · Signed", status: "ok" },
            { label: "Packing List (271000)", value: "PDF/A-1b · 300 DPI · Signed", status: "ok" },
            { label: "Certificate of Origin (861000)", value: "Unsigned on Page 2", status: "warn" },
            { label: "IRN Queue Status", value: "Hold until CoO signed", status: "warn" },
          ],
        },
      },
    ],
    faqs: [
      {
        q: "Does StrideShip file directly to ICEGATE automatically without review?",
        a: "No. StrideShip runs deterministic pre-filing audits and prepares clean drafts, while your licensed CHA signatory approves and submits.",
      },
      {
        q: "Which ports and customs regimes are supported?",
        a: "Sea, Air, and ICD clearances including Nhava Sheva (INNSA1), Mundra (INMUN1), Chennai (INMAA1), and Delhi Air Cargo (INDEL4).",
      },
    ],
  },
  {
    slug: "nvoccs",
    title: "NVOCC Operators",
    shortTitle: "NVOCCs",
    tagline: "Manage slot allocations, dynamic rate distribution, and detention tracking.",
    heroSummary:
      "NVOCC desks juggle slot commitments with main-line carriers, dozens of co-loader rate requests, and container detention clocks across ICDs. StrideShip keeps slot yields and free-time exposure crystal clear.",
    image: "/images/desks/nvoccs.jpg",
    deskCode: "DESK 03 · NVOCC & SLOTS",
    primarySystems: ["Microsoft Excel", "NVOCC Rate Sheets", "WhatsApp", "Carrier Email", "Microsoft Teams"],
    headlineStat: {
      label: "Tariff Control",
      value: "Zero Drift",
      detail: "One canonical rate sheet distributed cleanly across forwarder tiers with full expiry alerts.",
    },
    beforeItems: [
      "Sending stale Excel rate sheets to 40 forwarders and honouring expired GRI rates by mistake",
      "Manual reconciliation of main-line carrier slot buys against NVOCC house bills",
      "Late detention & demurrage alerts discovered only after containers sit past free days at POD",
    ],
    afterItems: [
      "Versioned rate-card generation per forwarder tier with automatic GRI/BAF/PSS deltas",
      "Real-time slot allocation vs confirmed HBL bookings on every weekly sailing",
      "Proactive free-time countdowns flagged to operations and consignees days before demurrage starts",
    ],
    operations: [
      {
        id: "tariffs",
        label: "Rate Card Publishing",
        headline: "Distribute accurate buy/sell sheets in one click.",
        summary:
          "Maintain one master carrier buy matrix and publish clean, tier-specific forwarder rate cards without broken formulas or accidental cost leaks.",
        inputs: ["Master slot buy contracts", "Monthly GRI / BAF / LSS circulars", "Forwarder tier markup rules"],
        checks: ["Negative-margin lane detection", "Expired validity date pruning", "Surcharge footnote consistency"],
        outputs: ["Tiered XLSX / PDF rate cards", "Rate delta summary email", "Active quote validity ledger"],
        sample: {
          title: "Tariff Cycle · Dec West India → Europe",
          badge: "Published to 18 Tiers",
          rows: [
            { label: "INNSA → NLRTM 40'HC", value: "Base $1,340 · Margin +$180", status: "ok" },
            { label: "INMUN → DEHAM 20'GP", value: "Base $910 · GRI +$150 applied", status: "ok" },
            { label: "Surcharge Audit", value: "All PSS & BAF footnotes synced", status: "ok" },
            { label: "Stale Lanes Pruned", value: "4 expired feeders removed", status: "warn" },
          ],
        },
      },
      {
        id: "slots",
        label: "Slot & Container Inventory",
        headline: "Balance weekly carrier allocations and empty repositioning.",
        summary:
          "Track committed TEUs per vessel string against released booking orders and container pick-up orders from yards.",
        inputs: ["Weekly carrier slot agreements", "Issued DO / Empty pick-up orders", "Yard equipment inventory"],
        checks: ["Over-allocation warnings per sailing", "Equipment type mismatch (40'HC vs 40'GP)", "Unpicked empty booking flags"],
        outputs: ["Sailing utilisation sheet", "Pick-up reminder list", "Slot rollover reassignment"],
        sample: {
          title: "Vessel Allocation · CMA CGM V.812",
          badge: "92% Utilised",
          rows: [
            { label: "Committed Slot", value: "40 TEU (20 × 40'HC)", status: "ok" },
            { label: "Confirmed HBLs", value: "36 TEU gated in", status: "ok" },
            { label: "Unpicked Containers", value: "2 empties pending at yard", status: "warn" },
            { label: "Cut-off Buffer", value: "18 hours remaining", status: "ok" },
          ],
        },
      },
      {
        id: "detention",
        label: "Detention & Demurrage",
        headline: "Stop surprise container detention bills.",
        summary:
          "Monitor discharge dates, agreed free days, and empty return receipts across every active HBL so exceptions surface 72 hours early.",
        inputs: ["Carrier arrival notices", "Negotiated free-time clauses", "Empty depot return slips"],
        checks: ["72-hour free-time warning trigger", "Per-diem slab escalation calculation", "Disputed port holiday exclusions"],
        outputs: ["Daily detention exposure digest", "Consignee reminder draft", "Recovery invoice backup"],
        sample: {
          title: "Equipment Clock · Box #MSCU4829104",
          badge: "Day 11 of 14 Free",
          rows: [
            { label: "Discharge Date", value: "01 Dec · Rotterdam (NLRTM)", status: "ok" },
            { label: "Agreed Free Time", value: "14 calendar days combined", status: "ok" },
            { label: "Alert Status", value: "3 days left before $95/day slab", status: "warn" },
            { label: "Consignee Ping", value: "Drafted on Outlook + WhatsApp", status: "ok" },
          ],
        },
      },
    ],
    faqs: [
      {
        q: "Can we keep separate markup tiers for co-loaders vs direct shippers?",
        a: "Yes. You define deterministic tier markups and minimum spreads per corridor, and StrideShip verifies every outbound rate card against them.",
      },
    ],
  },
  {
    slug: "shippers-exporters",
    title: "Exporters & Importers",
    shortTitle: "Exporters & Importers",
    tagline: "Benchmark forwarder quotes, verify CHA checklists, and track export benefits.",
    heroSummary:
      "Manufacturing exporters and B2B importers lose margin between inconsistent forwarder quotes, delayed customs queries, and unclaimed duty benefits. StrideShip gives your EXIM desk full control.",
    image: "/images/desks/exporters.jpg",
    deskCode: "DESK 04 · EXIM & SHIPPERS",
    primarySystems: ["Microsoft Excel", "Microsoft Outlook", "DGFT", "Duty Drawback", "EPCG / Adv. Auth."],
    headlineStat: {
      label: "EXIM Visibility",
      value: "100% Clear",
      detail: "Normalise apples-to-apples forwarder quotes and verify every CHA checklist before filing.",
    },
    beforeItems: [
      "Comparing 5 forwarder quotes in wildly different formats with hidden destination charges",
      "Discovering Drawback or RoDTEP errors months after shipping when claims stall",
      "Chasing CHAs and transporters on WhatsApp for simple container & BL status updates",
    ],
    afterItems: [
      "Apples-to-apples landed cost comparison stripping out hidden origin/destination add-ons",
      "Independent pre-filing check on your CHA's Shipping Bill, HSN, and export incentives",
      "Unified shipment dossier linking PO, Commercial Invoice, BL, and EPCG/AA obligation credits",
    ],
    operations: [
      {
        id: "compare",
        label: "Quote Benchmarking",
        headline: "Compare every forwarder quote on true landed cost.",
        summary:
          "Drop quotes from multiple forwarders or CHAs and compare ocean freight, origin THC, documentation, and free days side-by-side.",
        inputs: ["Forwarder quote PDFs & emails", "Historical lane benchmark rates", "Incoterm responsibility matrix"],
        checks: ["Hidden destination surcharge detection", "Free-time sufficiency for consignee", "FX conversion consistency"],
        outputs: ["Normalised quote comparison matrix", "Negotiation target highlights", "Approved vendor award email"],
        sample: {
          title: "RFQ Benchmark · 4 × 40'HC Mumbai → Felixstowe",
          badge: "Saved USD 420",
          rows: [
            { label: "Forwarder A (All-in)", value: "USD 2,140 / cntr · 7d free", status: "warn" },
            { label: "Forwarder B (Normalised)", value: "USD 2,035 / cntr · 14d free", status: "ok" },
            { label: "Hidden Fee Flagged", value: "Quote A omitted UK ISPS ($45)", status: "risk" },
            { label: "Recommended Award", value: "Forwarder B · Saves $420 total", status: "ok" },
          ],
        },
      },
      {
        id: "precheck",
        label: "Invoice & CHA Audit",
        headline: "Verify your Commercial Invoice and CHA checklist early.",
        summary:
          "Catch quantity, net weight, and HSN mistakes between your ERP invoice, Packing List, and CHA draft before the truck reaches the port gate.",
        inputs: ["ERP Commercial Invoice & PL", "CHA draft Shipping Bill / BoE", "Letter of Credit (LC) terms"],
        checks: ["LC description & expiry compliance", "Net weight & carton count parity", "Correct DBK / RoDTEP scheme flags"],
        outputs: ["Pre-dispatch correction list", "Clean LC document checklist", "Signed approval to file"],
        sample: {
          title: "LC & Checklist Audit · Inv #EX-902",
          badge: "LC Discrepancy Prevented",
          rows: [
            { label: "LC Port of Discharge", value: "Jebel Ali (Matched)", status: "ok" },
            { label: "Carton Count Check", value: "420 ctns CI vs 402 ctns PL", status: "risk" },
            { label: "RoDTEP Flag", value: "Claimed · INR 34,200 verified", status: "ok" },
            { label: "Dispatch Status", value: "Hold PL correction (2 min fix)", status: "warn" },
          ],
        },
      },
      {
        id: "licences",
        label: "EPCG & AA Tracking",
        headline: "Never miss an Export Obligation milestone.",
        summary:
          "Automatically link cleared Shipping Bills to your Advance Authorisation and EPCG licences so EODC filing stays effortless.",
        inputs: ["DGFT EPCG & AA licences", "Cleared Shipping Bill e-BRCs", "Import BoE consumption logs"],
        checks: ["Obligation shortfall forecast", "6-year / 18-month window alerts", "Norm vs actual input ratio check"],
        outputs: ["Real-time EO fulfilment tracker", "EODC audit readiness pack", "90-day renewal alerts"],
        sample: {
          title: "Authorisation Tracker · #031084921",
          badge: "74% Fulfilled",
          rows: [
            { label: "Total Export Obligation", value: "USD 240,000", status: "ok" },
            { label: "Cleared & Linked SBs", value: "USD 177,600 (11 SBs)", status: "ok" },
            { label: "Remaining Balance", value: "USD 62,400 · Due in 140 days", status: "warn" },
            { label: "e-BRC Status", value: "9 of 11 realised on DGFT", status: "ok" },
          ],
        },
      },
    ],
    faqs: [
      {
        q: "Can our EXIM team use StrideShip alongside multiple external CHAs?",
        a: "Yes. Exporters import quotes and checklists from any CHA or forwarder to audit accuracy, fees, and incentive claims centrally.",
      },
    ],
  },
  {
    slug: "consolidators",
    title: "LCL & Air Consolidators",
    shortTitle: "Consolidators",
    tagline: "Calculate CBM/chargeable weight, manifest splits, and master BL reconciliation.",
    heroSummary:
      "LCL and Air Freight desks lose margin on wrong volumetric weight formulas, unbilled CFS stuffing extras, and mismatched HBL-to-MBL cargo totals. StrideShip reconciles every kilo and CBM before stuffing.",
    image: "/images/desks/consolidators.jpg",
    deskCode: "DESK 05 · LCL & AIR CONSOL",
    primarySystems: ["Microsoft Excel", "WhatsApp", "ICEGATE", "Carrier Email", "NVOCC Rate Sheets"],
    headlineStat: {
      label: "Console Accuracy",
      value: "W/M Match",
      detail: "Automated 1:1000 LCL and 1:6000 Air chargeable weight & HBL-to-MBL total checks.",
    },
    beforeItems: [
      "Manual CBM and volumetric weight math causing under-quoted shipments",
      "Master BL total packages or gross weight failing to equal sum of House BLs before IGM/EGM",
      "Forgotten CFS de-stuffing, palletisation, and hazmat surcharges eating console margin",
    ],
    afterItems: [
      "Instant W/M (Weight/Measure) and Air volumetric pricing with automatic minimum-charge rules",
      "Automated HBL-to-MBL sum verification before manifest submission",
      "Per-console revenue vs container buy-cost P&L visible prior to gate-in",
    ],
    operations: [
      {
        id: "wm",
        label: "W/M & Air Weight Quoting",
        headline: "Exact chargeable weight & minimum slabs every time.",
        summary:
          "Compute 1 CBM = 1,000 kg for LCL ocean or L×W×H / 6000 for Air cargo automatically from shipper dimension lists.",
        inputs: ["Dimension & carton lists", "LCL co-loader CBM slabs", "Airline slab tariffs (M, N, +45, +100, +300, +500)"],
        checks: ["Over-dimension & stackability flags", "Minimum CBM / KG floor enforcement", "DG / Hazmat class surcharge lookup"],
        outputs: ["Client W/M quote sheet", "Optimal airline slab selection", "Console margin projection"],
        sample: {
          title: "Console Quote · BLR → FRA Air + LCL",
          badge: "Volumetric Applied",
          rows: [
            { label: "Actual Gross Weight", value: "640 kg across 18 pallets", status: "ok" },
            { label: "Volumetric Weight (1:6000)", value: "912 kg (Chargeable)", status: "warn" },
            { label: "Airline +500kg Slab", value: "INR 148/kg + FSC + SSC", status: "ok" },
            { label: "Projected Console Yield", value: "16.4% net after CFS", status: "ok" },
          ],
        },
      },
      {
        id: "manifest",
        label: "HBL to MBL Reconciliation",
        headline: "Zero IGM/EGM mismatches across consolidated houses.",
        summary:
          "Sum packages, gross weights, CBM, and HS codes across all House BLs in a box and verify exact equality against the Master BL draft.",
        inputs: ["House BL drafts (10–30 per box)", "Master BL draft", "CFS stuffing tally sheet"],
        checks: ["Package count sum parity", "Gross weight & CBM tolerance check", "Consignee / notify formatting"],
        outputs: ["Console manifest audit report", "IGM/EGM split readiness", "CFS billing sheet"],
        sample: {
          title: "Console #CON-118 · 14 House BLs",
          badge: "1 HBL Mismatch",
          rows: [
            { label: "MBL Total Packages", value: "412 Pallets/Cartons", status: "ok" },
            { label: "Sum of 14 HBLs", value: "410 Packages (-2 short)", status: "risk" },
            { label: "Flagged House BL", value: "HBL #SS-118-09 (28 vs 30)", status: "warn" },
            { label: "Total CBM Verified", value: "58.40 CBM (40'HC 86% full)", status: "ok" },
          ],
        },
      },
      {
        id: "costing",
        label: "Console Profitability",
        headline: "See box-level profit before the container sails.",
        summary:
          "Compare total billed HBL revenue against box ocean freight, CFS stuffing, survey, and destination agent split.",
        inputs: ["All HBL debit notes", "Box MBL carrier invoice", "CFS & agent profit-share rules"],
        checks: ["Unbilled HBL local fee check", "Agent 50/50 split reconciliation", "Break-even CBM threshold"],
        outputs: ["Box P&L card", "Agent settlement summary", "Billing export"],
        sample: {
          title: "Box P&L · INNSA → JEA (40'HC)",
          badge: "Break-even Cleared",
          rows: [
            { label: "Break-even Load", value: "38.5 CBM", status: "ok" },
            { label: "Booked Load", value: "58.4 CBM (14 shippers)", status: "ok" },
            { label: "Gross Console Revenue", value: "USD 4,920", status: "ok" },
            { label: "Net Console Margin", value: "USD 1,410 (28.6%)", status: "ok" },
          ],
        },
      },
    ],
    faqs: [
      {
        q: "Can it handle mixed multi-shipper LCL manifests with 20+ House BLs?",
        a: "Yes. StrideShip sums packages, weights, CBM, and HS descriptions across all House BLs in seconds before you lock the Master BL.",
      },
    ],
  },
  {
    slug: "trade-finance",
    title: "Ops & Trade Finance",
    shortTitle: "Trade Finance",
    tagline: "Reconcile vendor bills, GST disbursements, and job margins with audit trails.",
    heroSummary:
      "Freight operations leak 3–6% margin through missed vendor overcharges, unbilled CFS/detention receipts, and manual GST invoice matching. StrideShip connects every shipment file directly to job-level profitability.",
    image: "/images/desks/finance.jpg",
    deskCode: "DESK 06 · OPS & FINANCE",
    primarySystems: ["Microsoft Excel", "TallyPrime", "Microsoft Outlook", "Carrier Email", "ICEGATE"],
    headlineStat: {
      label: "Audit Integrity",
      value: "Every Rupee",
      detail: "Match vendor bills against approved quotes and prepare clean job vouchers for TallyPrime.",
    },
    beforeItems: [
      "Vendor carrier & CFS bills paid without checking against the originally quoted buy rate",
      "Reimbursable customs duty and port receipts forgotten during customer invoicing",
      "Hours spent re-keying GST HSN codes, TDS deductions, and job numbers into Tally",
    ],
    afterItems: [
      "Automated 3-way match between Quoted Buy Rate, Booking Order, and Vendor Tax Invoice",
      "Zero-leakage disbursement tracker flagging unbilled port, CFS, and detention receipts",
      "Audit-ready job margin sheets and structured TallyPrime export previews (connector Planned)",
    ],
    operations: [
      {
        id: "audit",
        label: "Vendor Bill 3-Way Match",
        headline: "Catch carrier & CFS overcharges before payment.",
        summary:
          "Compare every incoming shipping line, airline, or CFS tax invoice against the contracted rate sheet and approved quote.",
        inputs: ["Vendor PDF tax invoices", "Contracted NVOCC/airline rate cards", "Approved job cost estimates"],
        checks: ["Line-rate vs contract variance", "Duplicate invoice & BL detection", "FX rate & GST slab verification"],
        outputs: ["Approved-for-payment stamp", "Dispute email draft to vendor", "Exception log"],
        sample: {
          title: "Invoice Audit · Carrier Bill #INV-7741",
          badge: "INR 8,400 Variance",
          rows: [
            { label: "Ocean Freight Line", value: "Matched contract ($1,390)", status: "ok" },
            { label: "Origin THC", value: "Billed INR 18,400 vs 10,000", status: "risk" },
            { label: "GST & SAC Code (9965)", value: "18% IGST verified", status: "ok" },
            { label: "Recommended Action", value: "Hold payment · Dispute drafted", status: "warn" },
          ],
        },
      },
      {
        id: "billing",
        label: "Disbursement Recovery",
        headline: "Never swallow an unbilled port or customs receipt.",
        summary:
          "Automatically sweep customs duty challans, CFS receipts, and survey slips tied to a job ID so customer invoices include 100% of pass-through costs.",
        inputs: ["ICEGATE duty challan receipts", "CFS & weighbridge slips", "Customer debit note drafts"],
        checks: ["Unbilled receipt gap check", "Taxable vs pure-agent GST split", "Customer credit limit status"],
        outputs: ["Complete customer debit note", "Attached backup receipt PDF", "Clean receivable record"],
        sample: {
          title: "Recovery Check · Job #SS-0412",
          badge: "2 Unbilled Slips",
          rows: [
            { label: "Freight & Agency Fee", value: "Included on Draft Inv #91", status: "ok" },
            { label: "CFS Examination Slip", value: "INR 3,250 missing from draft", status: "warn" },
            { label: "Stamp Duty Receipt", value: "INR 500 missing from draft", status: "warn" },
            { label: "Pure-Agent Split", value: "Verified per GST Rule 33", status: "ok" },
          ],
        },
      },
      {
        id: "tally",
        label: "TallyPrime Export (Planned)",
        headline: "Structured job costing built for Indian accounting.",
        summary:
          "Export clean job-wise sales, purchase, and reimbursement summaries structured for TallyPrime XML/CSV import without manual ledger re-keying.",
        inputs: ["Approved customer invoices", "Verified vendor bills", "Tally ledger & cost-centre map"],
        checks: ["Cost-centre (Job ID) completeness", "TDS section & GSTIN validation", "Balanced debit/credit check"],
        outputs: ["Tally XML preview (Planned)", "CSV reconciliation sheet", "Monthly job profitability report"],
        sample: {
          title: "Ledger Preview · TallyPrime (Planned)",
          badge: "Roadmap Connector",
          rows: [
            { label: "Cost Centre", value: "JOB-2026-0412 (INNSA → DEHAM)", status: "ok" },
            { label: "Sales Voucher", value: "INR 1,94,200 + GST", status: "ok" },
            { label: "Purchase Vouchers", value: "INR 1,68,400 (2 vendors)", status: "ok" },
            { label: "Connector Status", value: "Planned · CSV export available", status: "warn" },
          ],
        },
      },
    ],
    faqs: [
      {
        q: "Is direct TallyPrime sync live today?",
        a: "Direct TallyPrime XML push is marked Planned on our roadmap. Today you get verified job P&L, 3-way vendor invoice audits, and clean structured CSV exports.",
      },
    ],
  },
];

export function getSolutionDesk(slug: string): SolutionDesk | undefined {
  return SOLUTIONS_DESKS.find((d) => d.slug === slug);
}
