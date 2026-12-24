"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SITE } from "@/data/site";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP);
}

export function RatingStrip() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useGSAP(
    () => {
      const track = trackRef.current;
      if (!track) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        tweenRef.current = gsap.to(track, {
          xPercent: -50,
          duration: 32,
          ease: "none",
          repeat: -1,
        });
      });

      return () => {
        tweenRef.current = null;
        mm.revert();
      };
    },
    { scope: containerRef }
  );

  const items = SITE.trustStrip;

  return (
    <section
      ref={containerRef}
      data-theme="black"
      aria-label="Clinic credentials"
      onMouseEnter={() => tweenRef.current?.pause()}
      onMouseLeave={() => tweenRef.current?.play()}
      className="bg-[#0B0B0B] text-[#F6F1E8] border-y border-[#F6F1E8]/20 py-4 overflow-hidden"
    >
      <div
        ref={trackRef}
        className="flex w-max items-center motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center"
      >
        {[0, 1].map((dup) => (
          <div
            key={dup}
            aria-hidden={dup === 1 ? "true" : undefined}
            className={`flex shrink-0 items-center gap-8 px-4 text-xs sm:text-sm font-medium tracking-[0.14em] uppercase ${
              dup === 1 ? "motion-reduce:hidden" : ""
            }`}
          >
            {items.map((item) => (
              <span key={`${dup}-${item}`} className="inline-flex items-center gap-8 whitespace-nowrap">
                <span>{item}</span>
                <span aria-hidden="true" className="text-[#F6F1E8]/45">
                  ·
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
