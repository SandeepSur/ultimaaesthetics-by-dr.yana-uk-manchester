"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SITE } from "@/data/site";
import { ContourLines } from "@/components/ContourLines";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const progressLine = progressLineRef.current;
      if (!section) return;

      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const stepCards = section.querySelectorAll("[data-step-card]");

          if (progressLine) {
            gsap.set(progressLine, { scaleX: 0.25 });
          }

          ScrollTrigger.create({
            trigger: section,
            start: "top top",
            end: "+=1400",
            pin: true,
            pinSpacing: true,
            scrub: true,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const idx = Math.min(
                SITE.steps.length - 1,
                Math.floor(self.progress * SITE.steps.length)
              );
              setActiveStep(idx);

              if (progressLine) {
                gsap.set(progressLine, {
                  scaleX: Math.max(0.15, self.progress),
                });
              }

              stepCards.forEach((card, i) => {
                gsap.set(card, {
                  opacity: i <= idx ? 1 : 0.35,
                });
              });
            },
          });
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const currentStep = SITE.steps[activeStep] ?? SITE.steps[0];

  return (
    <section
      ref={sectionRef}
      data-theme="black"
      className="relative overflow-hidden bg-[#0B0B0B] py-16 sm:py-24 lg:min-h-screen lg:flex lg:items-center lg:pt-28 lg:pb-20 text-[#FFFFFF]"
    >
      <ContourLines />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#F6F1E8]/80">
              Your visit
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-5xl text-[#FFFFFF]">
              How it works
            </h2>
          </div>

          {/* Huge step number on desktop */}
          <div className="hidden lg:flex items-baseline gap-4">
            <span className="font-serif text-7xl xl:text-8xl leading-none text-[#F6F1E8]">
              {currentStep.number}
            </span>
            <span className="text-xs uppercase tracking-[0.2em] text-[#F6F1E8]/60">
              / 04
            </span>
          </div>
        </div>

        {/* Thin progress line */}
        <div className="mt-8 h-px w-full bg-[#F6F1E8]/20">
          <div
            ref={progressLineRef}
            className="hidden lg:block h-px w-full origin-left bg-[#F6F1E8]"
          />
        </div>

        <ol className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {SITE.steps.map((step, index) => (
            <li
              key={step.number}
              data-step-card
              className="flex flex-col transition-opacity duration-300"
            >
              <span
                className={`font-serif text-3xl ${
                  index === activeStep ? "text-[#F6F1E8]" : "text-[#F6F1E8]/65"
                }`}
              >
                {step.number}
              </span>
              <h3 className="mt-4 font-serif text-2xl text-[#FFFFFF]">
                {step.title}
              </h3>
              <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#F6F1E8]/80">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
