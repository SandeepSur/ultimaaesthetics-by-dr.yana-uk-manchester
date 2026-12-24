import { SITE } from "@/data/site";
import { Reveal } from "@/components/Reveal";
import { ContourLines } from "@/components/ContourLines";

export function FinalCta({ heading }: { heading?: string }) {
  return (
    <section
      data-theme="black"
      className="relative overflow-hidden bg-[#0B0B0B] py-16 sm:py-24 text-[#FFFFFF]"
    >
      <ContourLines />
      <Reveal className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8">
        <h2 className="font-serif text-4xl sm:text-5xl text-[#FFFFFF]">
          {heading ?? SITE.finalCta.heading}
        </h2>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a
            href={SITE.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-[#FFFFFF] px-8 py-3.5 text-sm font-medium text-[#0B0B0B] transition-opacity hover:opacity-90"
          >
            {SITE.finalCta.primaryCta}
          </a>
          <a
            href={SITE.phoneHref}
            className="inline-flex items-center justify-center rounded-full border border-[#F6F1E8]/65 px-8 py-3.5 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#FFFFFF]/10"
          >
            {SITE.finalCta.secondaryCta}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
