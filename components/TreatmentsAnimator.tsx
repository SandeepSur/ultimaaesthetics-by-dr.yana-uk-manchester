"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export function TreatmentsAnimator({ children }: { children: ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const container = containerRef.current;
      if (!container) return;

      const wipes = container.querySelectorAll("[data-treatment-wipe]");
      if (wipes.length === 0) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(wipes, { clipPath: "inset(100% 0% 0% 0%)" });

        ScrollTrigger.batch(wipes, {
          start: "top 86%",
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 0.85,
              stagger: 0.14,
              ease: "power3.out",
            });
          },
        });
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return <div ref={containerRef}>{children}</div>;
}
