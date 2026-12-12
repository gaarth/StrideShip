"use client";

import { useEffect, type ReactNode } from "react";
import { MotionConfig } from "framer-motion";

/**
 * Initialize smooth scrolling after the first paint without remounting the page.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: import("lenis").default | undefined;
    let version = 0;

    const syncScroll = async () => {
      const request = ++version;
      lenis?.destroy();
      lenis = undefined;
      if (preference.matches) return;

      const { default: Lenis } = await import("lenis");
      if (request !== version) return;
      lenis = new Lenis({ autoRaf: true, lerp: 0.085, wheelMultiplier: 0.95 });
    };

    const timer = window.setTimeout(syncScroll, 200);
    preference.addEventListener("change", syncScroll);
    return () => {
      ++version;
      window.clearTimeout(timer);
      preference.removeEventListener("change", syncScroll);
      lenis?.destroy();
    };
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
