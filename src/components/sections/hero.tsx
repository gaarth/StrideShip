const STILL_SRC = "/assets/hero-frames/ezgif-frame-001.jpg";
const VIDEO_SRC = "/assets/hero.mp4";

export function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-media">
        <picture className="hero-still">
          <source
            media="(max-width: 768px), (prefers-reduced-motion: reduce)"
            srcSet={STILL_SRC}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            alt=""
            aria-hidden="true"
            src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"
            width={3840}
            height={2160}
            decoding="async"
          />
        </picture>
        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source
            src={VIDEO_SRC}
            type="video/mp4"
            media="(min-width: 769px) and (prefers-reduced-motion: no-preference)"
          />
        </video>
        <div className="hero-mask" />
      </div>

      <div className="hero-content">
        <div className="hero-inner">
          <h1 className="hero-h1">
            Automating the manual infrastructure of global trade
          </h1>

          <div className="hero-cta">
            <a
              href="/book-a-demo"
              className="hero-demo-btn"
            >
              Book a Demo
            </a>
            <a href="#process" className="btn-secondary">
              View Process
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
