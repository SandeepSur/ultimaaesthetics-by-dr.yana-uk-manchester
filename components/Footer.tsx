import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { SITE } from "@/data/site";

export function Footer() {
  return (
    <>
      <footer
        data-theme="black"
        className="bg-[#0B0B0B] text-[#FFFFFF] border-t border-[#F6F1E8]/20 py-14 sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <Link href="/" className="inline-flex flex-col leading-none">
                <span className="font-serif text-2xl tracking-[0.14em] text-[#FFFFFF]">
                  {SITE.name}
                </span>
                <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#F6F1E8]/80">
                  {SITE.subBrand}
                </span>
              </Link>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#F6F1E8]/80">
                {SITE.tagline}
              </p>
            </div>

            <nav className="md:col-span-4" aria-label="Footer navigation">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#F6F1E8]/70">
                Navigation
              </p>
              <ul className="mt-3 grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
                {SITE.nav.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-[#FFFFFF]/85 transition-opacity hover:opacity-70"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="md:col-span-4 space-y-2 text-sm text-[#FFFFFF]/85">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#F6F1E8]/70">
                Clinic details
              </p>
              <p>{SITE.address.full}</p>
              <p>
                <a href={SITE.phoneHref} className="hover:underline">
                  {SITE.phoneDisplay}
                </a>
              </p>
              <p className="pt-1 text-xs leading-relaxed text-[#F6F1E8]/75">
                {SITE.appointmentNote}
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-2 border-t border-[#F6F1E8]/20 pt-6 text-xs text-[#F6F1E8]/70 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} {SITE.legalName}. All rights reserved.
            </p>
            <p>{SITE.footer.note}</p>
          </div>
        </div>
      </footer>

      {/* Mobile-only sticky bottom bar */}
      <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-2.5 border-t border-[#0B0B0B]/15 bg-[#FFFFFF]/95 px-4 py-2.5 backdrop-blur-sm md:hidden">
        <a
          href={SITE.phoneHref}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-[#0B0B0B] bg-[#FFFFFF] px-4 py-2.5 text-sm font-medium text-[#0B0B0B]"
        >
          <Phone className="h-4 w-4" strokeWidth={1.5} />
          Call
        </a>
        <a
          href={SITE.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0B0B0B] px-4 py-2.5 text-sm font-medium text-[#FFFFFF]"
        >
          <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
          Book
        </a>
      </div>
    </>
  );
}
