import Image from "next/image";
import Link from "next/link";
import { SOLUTIONS_DESKS } from "@/lib/solutions-data";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__content">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <Link href="/">
              <Image src="/brand-logo.svg" alt="StrideShip home" width={106} height={22} />
            </Link>
            <p>
              Local-first freight and customs ERP for Indian forwarders, CHAs, NVOCCs, and exporters.
            </p>
            <p className="mt-3">
              Mumbai, Maharashtra ·{" "}
              <a href="mailto:ceo@strideship.dev" className="underline underline-offset-4 hover:text-white">
                ceo@strideship.dev
              </a>
            </p>
          </div>

          <div>
            <h2>Platform</h2>
            <ul>
              <li>
                <Link href="/#see-it">4-Step Shipment Check</Link>
              </li>
              <li>
                <Link href="/#capabilities">Core Capabilities</Link>
              </li>
              <li>
                <Link href="/#desks">Connected Desks</Link>
              </li>
              <li>
                <Link href="/solutions">All Solutions</Link>
              </li>
              <li><Link href="/exports#how-it-works">Export partnerships</Link></li>
              <li><Link href="/exports#inquiry-form">Buyer inquiries</Link></li>
            </ul>
          </div>

          <div>
            <h2>Solutions</h2>
            <ul>
              {SOLUTIONS_DESKS.map((desk) => (
                <li key={desk.slug}>
                  <Link href={`/solutions/${desk.slug}`}>{desk.shortTitle}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2>Resources</h2>
            <ul>
              <li>
                <Link href="/blog">Blog &amp; Guides</Link>
              </li>
              <li>
                <Link href="/faq">FAQ</Link>
              </li>
              <li>
                <Link href="/exports">Exports JV</Link>
              </li>
            </ul>
          </div>

          <div>
            <h2>Company</h2>
            <ul>
              <li>
                <Link href="/about">About</Link>
              </li>
              <li>
                <Link href="/connect">Contact</Link>
              </li>
              <li>
                <Link href="/privacy">Privacy</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bar">
          <span>© 2026 StrideShip · Built in India</span>
          <a href="https://www.linkedin.com/company/strideship/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </div>

      <Image
        src="/images/footer-harbour.webp"
        alt=""
        width={3840}
        height={480}
        sizes="(max-width: 700px) 1280px, 100vw"
        className="site-footer__art"
      />
    </footer>
  );
}
