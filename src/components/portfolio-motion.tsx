"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";

export function PortfolioMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", context => {
      gsap.from("[data-intro]", { y: 14, opacity: 0, duration: 0.55, stagger: 0.065, ease: "power2.out", clearProps: "transform,opacity" });
      const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            context.reveal(entry.target);
            observer.unobserve(entry.target);
          }
        }
      }, { threshold: 0.06 });
      context.add("reveal", (element: Element) => {
        gsap.from(element, { y: 14, opacity: 0.75, duration: 0.45, ease: "power2.out", clearProps: "transform,opacity" });
      });
      root.current?.querySelectorAll("[data-reveal]").forEach(element => observer.observe(element));
      return () => observer.disconnect();
    }, root);
    return () => media.revert();
  }, []);
  return <main className="portfolio" ref={root}>{children}</main>;
}
