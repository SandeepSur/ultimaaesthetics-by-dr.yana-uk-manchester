import Link from "next/link";
import { TREATMENTS } from "@/data/services";
import { Reveal } from "@/components/Reveal";
import { SiteImage } from "@/components/SiteImage";

export function ExploreOtherTreatments({
  currentSlug,
}: {
  currentSlug: string;
}) {
  const others = TREATMENTS.filter((item) => item.slug !== currentSlug);

  return (
    <section className="bg-[#F6F1E8] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#1C1C1C]/70">
            More treatments
          </p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl text-[#0B0B0B]">
            Explore other treatments
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((treatment, index) => (
            <Reveal
              key={treatment.slug}
              delay={Math.min(index, 2) * 0.08}
              className="flex"
            >
              <Link
                href={`/treatments/${treatment.slug}`}
                className="group flex w-full flex-col bg-[#FFFFFF] border border-[#0B0B0B]/15"
              >
                <div className="overflow-hidden">
                  <SiteImage
                    filename={treatment.image}
                    alt={treatment.alt}
                    aspectClass="aspect-[4/5]"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <h3 className="font-serif text-xl sm:text-2xl text-[#0B0B0B]">
                      {treatment.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#1C1C1C]/85">
                      {treatment.cardLine}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#0B0B0B]/15 pt-3">
                    <span className="text-xs sm:text-sm font-medium text-[#1C1C1C]/75">
                      {treatment.time} · {treatment.price}
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-[#0B0B0B] underline-offset-4 group-hover:underline">
                      Know more →
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
