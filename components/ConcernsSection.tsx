import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE } from "@/data/site";
import { Reveal } from "@/components/Reveal";

export function ConcernsSection() {
  return (
    <section className="bg-[#F6F1E8] py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#1C1C1C]/70">
            Start with your concern
          </p>
          <h2 className="mt-3 font-serif text-3xl sm:text-5xl text-[#0B0B0B]">
            What&apos;s bothering you?
          </h2>
        </Reveal>

        <Reveal delay={0.08}>
          <ul className="mt-10 divide-y divide-[#0B0B0B]/20 border-y border-[#0B0B0B]/20">
            {SITE.concerns.map((concern) => (
              <li key={concern.slug}>
                <Link
                  href={`/treatments/${concern.slug}`}
                  className="group relative flex items-center justify-between gap-4 overflow-hidden px-2 py-5 sm:px-4 sm:py-6"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-[#0B0B0B] transition-transform duration-300 ease-out [@media(hover:hover)]:group-hover:scale-x-100"
                  />
                  <span className="relative z-10 font-serif text-xl sm:text-3xl text-[#0B0B0B] transition-colors duration-300 [@media(hover:hover)]:group-hover:text-[#FFFFFF]">
                    {concern.label}
                  </span>
                  <span className="relative z-10 inline-flex items-center gap-2 text-xs sm:text-sm font-medium uppercase tracking-[0.14em] text-[#0B0B0B] transition-colors duration-300 [@media(hover:hover)]:group-hover:text-[#FFFFFF]">
                    <span className="hidden sm:inline">View</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-300 [@media(hover:hover)]:group-hover:translate-x-1"
                      strokeWidth={1.5}
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
