import { BEFORE_YOU_BOOK_TEXT, type TreatmentItem } from "@/data/services";
import { REVIEWS } from "@/data/reviews";
import { SITE } from "@/data/site";
import { Reveal } from "@/components/Reveal";
import { SiteImage } from "@/components/SiteImage";
import { HowItWorks } from "@/components/HowItWorks";
import { TreatmentFaq } from "@/components/TreatmentFaq";
import { ExploreOtherTreatments } from "@/components/ExploreOtherTreatments";
import { FinalCta } from "@/components/FinalCta";

export function TreatmentPageTemplate({
  treatment,
}: {
  treatment: TreatmentItem;
}) {
  const twoReviews = REVIEWS.slice(0, 2);
  const sharedFaqs = SITE.faqs.filter(
    (faq) =>
      faq.question === "Will I still look like me?" ||
      faq.question === "Is there an age limit?"
  );
  const combinedFaqs = [...treatment.faqs, ...sharedFaqs];

  return (
    <>
      {/* 1. Hero */}
      <section data-theme="black" className="bg-[#0B0B0B] text-[#FFFFFF]">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#F6F1E8]/80">
                Ultima Aesthetics · Westhoughton, Bolton
              </p>

              <h1 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.08] text-[#FFFFFF]">
                {treatment.name}
              </h1>

              <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[#F6F1E8]/90">
                {treatment.cardLine}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3 text-sm font-medium text-[#F6F1E8]">
                <span className="border border-[#F6F1E8]/40 px-4 py-1.5">
                  {treatment.time}
                </span>
                <span className="border border-[#F6F1E8]/40 px-4 py-1.5">
                  {treatment.price}
                </span>
              </div>

              <div className="mt-8">
                <a
                  href={SITE.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-[#FFFFFF] px-8 py-3.5 text-sm font-medium text-[#0B0B0B] transition-opacity hover:opacity-90"
                >
                  Book now
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <SiteImage
                filename={treatment.image}
                alt={treatment.alt}
                aspectClass="aspect-[4/5]"
                sizes="(max-width: 1024px) 100vw, 40vw"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. What it is & 3. What to expect */}
      <section className="bg-[#FFFFFF] py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-12 border-y border-[#0B0B0B]/20 py-12 md:grid-cols-2 md:gap-14">
            <Reveal>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#1C1C1C]/70">
                Overview
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl text-[#0B0B0B]">
                What it is
              </h2>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#1C1C1C]/90">
                {treatment.whatItIs}
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#1C1C1C]/70">
                Recovery
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl text-[#0B0B0B]">
                What to expect
              </h2>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#1C1C1C]/90">
                {treatment.whatToExpect}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. How it works */}
      <HowItWorks />

      {/* 5. Before you book */}
      <section className="bg-[#F6F1E8] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="border-l-2 border-[#0B0B0B] bg-[#FFFFFF] p-7 sm:p-10">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#1C1C1C]/70">
                Important information
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl text-[#0B0B0B]">
                Before you book
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#1C1C1C]/90">
                {BEFORE_YOU_BOOK_TEXT}
              </p>
              {treatment.urgentSafetyNote && (
                <p className="mt-5 border-t border-[#0B0B0B]/20 pt-5 text-base font-medium leading-relaxed text-[#0B0B0B]">
                  {treatment.urgentSafetyNote}
                </p>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. 2 reviews */}
      <section data-theme="black" className="bg-[#0B0B0B] py-16 sm:py-20 text-[#FFFFFF]">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#F6F1E8]/80">
              Patient feedback
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl text-[#FFFFFF]">
              {SITE.rating.label}
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {twoReviews.map((review, index) => (
              <Reveal key={review.author} delay={index * 0.08} className="flex">
                <article className="flex w-full flex-col justify-between bg-[#FFFFFF] p-7">
                  <p className="text-base leading-relaxed text-[#1C1C1C]">
                    “{review.text}”
                  </p>
                  <p className="mt-6 border-t border-[#0B0B0B]/15 pt-4 text-sm font-medium text-[#0B0B0B]">
                    {review.author}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Treatment FAQs + Will I still look like me? + Is there an age limit? */}
      <TreatmentFaq items={combinedFaqs} />

      {/* 8. Other treatments (hide current page) */}
      <ExploreOtherTreatments currentSlug={treatment.slug} />

      {/* 9. Final CTA */}
      <FinalCta />
    </>
  );
}
