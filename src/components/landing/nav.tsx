import Link from "next/link";

export const BOOK_URL = "/book-a-demo";

export function LandingNav() {
  return (
    <header className="ss-nav">
      <nav className="ss-nav__bar" aria-label="Primary">
        <Link href="/" className="ss-nav__logo" aria-label="StrideShip home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand-logo.svg" alt="StrideShip" width={120} height={20} />
        </Link>
        <div className="ss-nav__links">
          <a href="#see-it">How it works</a>
          <a href="#capabilities">Platform</a>
          <Link href="/blog">Blog</Link>
          <Link href="/connect">Contact</Link>
        </div>
        <a className="btn glass-tile" href={BOOK_URL}>
          Book a demo
        </a>
      </nav>
    </header>
  );
}
