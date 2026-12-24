import Link from "next/link";
import { TREATMENTS, type TreatmentItem } from "@/data/services";
import { Reveal } from "@/components/Reveal";
import { SiteImage } from "@/components/SiteImage";
import { TreatmentsAnimator } from "@/components/TreatmentsAnimator";

function TreatmentCard({
  treatment,
  large = false,
}: {
  treatment: TreatmentItem;
  large?: boolean;
}) {
  return (
    <Link
      href={`/treatments/${treatment.slug}`}
      className="group flex w-full flex-col border-b border-[#0B0B0B]/20 pb-6 transition-colors hover:border-[#0B0B0B]"
    >
      <div data-treatment-wipe className="overflow-hidden">
        <div className="transition-transform duration-700 ease-out group-hover:scale-[1.05]">
          <SiteImage
            filename={treatment.image}
            alt={treatment.alt}
            aspectClass="aspect-[4/5]"
            sizes={
              large
                ? "(max-width: 1024px) 100vw, 50vw"
                : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            }
          />
        </div>
      </div>

      <div className="mt-5 flex flex-1 flex-col justify-between">
        <div>
          <h3
            className={`font-serif text-[#0B0B0B] ${
              large ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"
            }`}
          >
            {treatment.name}
          </h3>
          <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#1C1C1C]/85">
            {treatment.cardLine}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between gap-4 border-t border-[#0B0B0B]/10 pt-3">
          <span className="text-xs sm:text-sm font-medium text-[#1C1C1C]/75">
            {treatment.time} · {treatment.price}
          </span>
          <span className="text-xs sm:text-sm font-medium text-[#0B0B0B] underline-offset-4 group-hover:underline">
            Know more →
          </span>
        </div>
      </div>
    </Link>
  );
}

export function TreatmentsGrid() {
  const featured = TREATMENTS.slice(0, 2);
  const rest = TREATMENTS.slice(2);

  return (
    <section id="treatments" className="bg-[#FFFFFF] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal>
          <div className="flex flex-col gap-4 border-b border-[#0B0B0B]/20 pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#1C1C1C]/70">
                Doctor-led care
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-5xl text-[#0B0B0B]">
                Treatments
              </h2>
            </div>
            <Link
              href="/prices"
              className="inline-flex items-center justify-center self-start rounded-full border border-[#0B0B0B] px-6 py-2.5 text-sm font-medium text-[#0B0B0B] transition-colors hover:bg-[#0B0B0B] hover:text-[#FFFFFF] sm:self-auto"
            >
              View full price list
            </Link>
          </div>
        </Reveal>

        <TreatmentsAnimator>
          {/* First two large */}
          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">
            {featured.map((treatment) => (
              <TreatmentCard
                key={treatment.slug}
                treatment={treatment}
                large
              />
            ))}
          </div>

          {/* Other five smaller */}
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
            {rest.map((treatment) => (
              <TreatmentCard key={treatment.slug} treatment={treatment} />
            ))}
          </div>
        </TreatmentsAnimator>
      </div>
    </section>
  );
}
