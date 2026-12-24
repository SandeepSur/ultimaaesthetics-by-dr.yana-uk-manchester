"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const CONTOUR_PATHS = Array.from({ length: 14 }, (_, i) => {
  const yOffset = i * 36;
  const wave1 = 80 + (i % 3) * 18;
  const wave2 = -60 - (i % 4) * 14;
  return `M -80 ${120 + yOffset} C 220 ${120 + yOffset - wave1}, 520 ${120 + yOffset + wave2}, 860 ${100 + yOffset} S 1240 ${140 + yOffset - wave1 * 0.6}, 1520 ${90 + yOffset}`;
});

export function ContourLines({
  className = "",
  triggerOnMount = false,
}: {
  className?: string;
  triggerOnMount?: boolean;
}) {
  const svgRef = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      const svg = svgRef.current;
      if (!svg) return;

      const paths = Array.from(svg.querySelectorAll("path"));
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        paths.forEach((path) => {
          const length = path.getTotalLength();
          gsap.set(path, {
            strokeDasharray: length,
            strokeDashoffset: length,
          });
        });

        const drawConfig: gsap.TweenVars = {
          strokeDashoffset: 0,
          duration: 1.6,
          stagger: 0.05,
          ease: "power2.out",
        };

        if (!triggerOnMount) {
          drawConfig.scrollTrigger = {
            trigger: svg,
            start: "top 85%",
            once: true,
          };
        }

        gsap.to(paths, {
          ...drawConfig,
          onComplete: () => {
            gsap.to(svg, {
              x: 18,
              y: -12,
              duration: 12,
              ease: "sine.inOut",
              repeat: -1,
              yoyo: true,
            });
          },
        });
      });

      return () => mm.revert();
    },
    { scope: svgRef }
  );

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      viewBox="0 0 1440 720"
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none absolute inset-0 h-full w-full select-none ${className}`}
      fill="none"
    >
      {CONTOUR_PATHS.map((d, index) => (
        <path
          key={index}
          d={d}
          stroke="#F6F1E8"
          strokeOpacity={0.17}
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}
