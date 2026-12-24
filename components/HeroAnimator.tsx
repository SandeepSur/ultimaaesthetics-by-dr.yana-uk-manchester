"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export function HeroAnimator({
  textSlot,
  imageSlot,
}: {
  textSlot: ReactNode;
  imageSlot: ReactNode;
}) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const lines = section.querySelectorAll("[data-hero-line]");
      const photoFrame = section.querySelector("[data-hero-photo]");
      const photoZoom = section.querySelector("[data-hero-zoom]");

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline();

        if (lines.length > 0) {
          gsap.set(lines, { y: 36, opacity: 0 });
          tl.to(lines, {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.14,
            ease: "power3.out",
          });
        }

        if (photoFrame) {
          gsap.set(photoFrame, { clipPath: "inset(100% 0% 0% 0%)" });
          tl.to(
            photoFrame,
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 0.9,
              ease: "power3.out",
            },
            "-=0.25"
          );
        }

        if (photoZoom) {
          gsap.fromTo(
            photoZoom,
            { scale: 1 },
            {
              scale: 1.08,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top top",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="bg-[#FFFFFF]">
      <div className="grid grid-cols-1 lg:grid-cols-12 lg:min-h-[640px]">
        {textSlot}
        {imageSlot}
      </div>
    </section>
  );
}
