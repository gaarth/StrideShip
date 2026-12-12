"use client";

import { useEffect } from "react";

/** One shared IntersectionObserver: adds `.in` once to homepage section headings and marked content. No scroll listeners. */
export function Reveal() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".ss");
    if (!root) return;
    root.classList.add("rv");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            (e.target as HTMLElement).classList.add("in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    root.querySelectorAll("main > section:not(.ss-hero) h2, [data-reveal]").forEach((el) => {
      if (el.closest("[data-reveal]") !== el && el.closest("[data-reveal]")) return;
      el.setAttribute("data-reveal", "");
      io.observe(el);
    });
    return () => {
      io.disconnect();
      root.classList.remove("rv");
    };
  }, []);
  return null;
}
