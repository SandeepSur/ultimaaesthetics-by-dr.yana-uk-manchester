"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);
  const [overBlack, setOverBlack] = useState(false);

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);

    const imgs = Array.from(document.querySelectorAll("img"));
    imgs.forEach((img) => {
      if (!img.complete) {
        img.addEventListener("load", refresh, { once: true });
      }
    });

    return () => {
      window.removeEventListener("load", refresh);
    };
  }, []);

  useGSAP(() => {
    const bar = barRef.current;
    if (!bar) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.set(bar, { scaleX: 0 });
      gsap.to(bar, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });
    });

    const blackSections = Array.from(
      document.querySelectorAll<HTMLElement>('[data-theme="black"]')
    );

    const updateBarTheme = () => {
      const topY = 2;
      const isOver = blackSections.some((section) => {
        const rect = section.getBoundingClientRect();
        return rect.top <= topY && rect.bottom >= topY;
      });
      setOverBlack(isOver);
    };

    updateBarTheme();
    window.addEventListener("scroll", updateBarTheme, { passive: true });
    window.addEventListener("resize", updateBarTheme, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateBarTheme);
      window.removeEventListener("resize", updateBarTheme);
      mm.revert();
    };
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] w-full"
    >
      <div
        ref={barRef}
        className={`h-full w-full origin-left transition-colors duration-200 ${
          overBlack ? "bg-[#F6F1E8]" : "bg-[#0B0B0B]"
        }`}
      />
    </div>
  );
}
