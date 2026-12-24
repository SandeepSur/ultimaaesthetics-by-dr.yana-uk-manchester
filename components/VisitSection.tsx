import { SITE } from "@/data/site";
import { Reveal } from "@/components/Reveal";

export function VisitSection() {
  return (
    <section id="visit" className="bg-[#FFFFFF] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          <Reveal className="lg:col-span-5 flex">
            <div className="flex w-full flex-col justify-between bg-[#FFFFFF] p-7 sm:p-10 border border-[#0B0B0B]/20">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#1C1C1C]/70">
                  The clinic
                </p>
                <h2 className="mt-3 font-serif text-3xl sm:text-4xl text-[#0B0B0B]">
                  Visit us
                </h2>

                <dl className="mt-8 space-y-6 text-sm sm:text-base text-[#1C1C1C]">
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-[0.16em] text-[#1C1C1C]/65">
                      Address
                    </dt>
                    <dd className="mt-1.5 font-medium text-[#0B0B0B]">
                      {SITE.address.full}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs font-medium uppercase tracking-[0.16em] text-[#1C1C1C]/65">
                      Phone
                    </dt>
                    <dd className="mt-1.5">
                      <a
                        href={SITE.phoneHref}
                        className="font-medium text-[#0B0B0B] underline-offset-4 hover:underline"
                      >
                        {SITE.phoneDisplay}
                      </a>
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs font-medium uppercase tracking-[0.16em] text-[#1C1C1C]/65">
                      Appointments
                    </dt>
                    <dd className="mt-1.5 text-[#1C1C1C]/85">
                      {SITE.appointmentNote}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-8">
                <a
                  href={SITE.address.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full sm:w-auto items-center justify-center rounded-full bg-[#0B0B0B] px-7 py-3.5 text-sm font-medium text-[#FFFFFF] transition-opacity hover:opacity-90"
                >
                  Get directions
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7 flex">
            <div className="min-h-[340px] lg:min-h-[420px] w-full overflow-hidden border border-[#0B0B0B]/20 bg-[#F6F1E8]">
              <iframe
                title="Ultima Aesthetics by Dr Yana clinic location map"
                src={SITE.address.mapsEmbedUrl}
                className="h-full w-full min-h-[340px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
