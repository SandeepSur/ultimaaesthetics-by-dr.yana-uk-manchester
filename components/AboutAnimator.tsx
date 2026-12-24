"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export function AboutAnimator({
  imageSlot,
  textSlot,
}: {
  imageSlot: ReactNode;
  textSlot: ReactNode;
}) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const words = section.querySelectorAll("[data-about-word]");
      const parallax = section.querySelector("[data-about-parallax]");

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (words.length > 0) {
          gsap.set(words, { opacity: 0.22 });
          gsap.to(words, {
            opacity: 1,
            stagger: 0.08,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 75%",
              end: "center 45%",
              scrub: true,
            },
          });
        }

        if (parallax) {
          gsap.fromTo(
            parallax,
            { scale: 1.08, yPercent: -3 },
            {
              scale: 1.08,
              yPercent: 3,
              ease: "none",
              scrollTrigger: {
                trigger: section,
                start: "top bottom",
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
    <section
      id="about"
      ref={sectionRef}
      className="bg-[#FFFFFF] py-16 sm:py-24 border-t border-[#0B0B0B]/15"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
          {imageSlot}
          {textSlot}
        </div>
      </div>
    </section>
  );
}
