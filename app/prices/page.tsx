import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FinalCta } from "@/components/FinalCta";
import { TREATMENTS } from "@/data/services";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Treatments and Prices | Ultima Aesthetics by Dr Yana",
  description:
    "Treatment times and prices at Ultima Aesthetics by Dr Yana in Westhoughton, Bolton.",
};

export default function PricesPage() {
  return (
    <>
      <Header activePath="/prices" />
      <main>
        <section className="bg-[#FFFFFF] py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-10">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#1C1C1C]/70">
              Price list
            </p>
            <h1 className="mt-3 font-serif text-4xl sm:text-5xl text-[#0B0B0B]">
              Treatments and prices
            </h1>

            <ul className="mt-12 divide-y divide-[#0B0B0B]/20 border-y border-[#0B0B0B]/20">
              {TREATMENTS.map((treatment) => (
                <li
                  key={treatment.slug}
                  className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <Link
                      href={`/treatments/${treatment.slug}`}
                      className="font-serif text-2xl text-[#0B0B0B] hover:underline underline-offset-4"
                    >
                      {treatment.name}
                    </Link>
                    <p className="mt-1 text-sm text-[#1C1C1C]/75">
                      {treatment.time}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-6 sm:justify-end">
                    <span className="font-serif text-2xl text-[#0B0B0B]">
                      {treatment.price}
                    </span>
                    <a
                      href={SITE.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center rounded-full bg-[#0B0B0B] px-6 py-2.5 text-sm font-medium text-[#FFFFFF] transition-opacity hover:opacity-90"
                    >
                      Book
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
