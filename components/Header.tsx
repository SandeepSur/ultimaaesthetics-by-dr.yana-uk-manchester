"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { SITE } from "@/data/site";

interface HeaderProps {
  activePath?: string;
}

export function Header({ activePath = "/" }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FFFFFF]/95 backdrop-blur-sm border-b border-[#0B0B0B]/15">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8 lg:px-10">
        <Link href="/" className="flex flex-col shrink-0 leading-none">
          <span className="font-serif text-2xl sm:text-[26px] tracking-[0.14em] text-[#0B0B0B]">
            {SITE.name}
          </span>
          <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#1C1C1C]/75">
            {SITE.subBrand}
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary">
          {SITE.nav.map((item) => {
            const isActive = activePath === item.href;
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`text-sm font-medium text-[#1C1C1C] transition-colors hover:text-[#0B0B0B] ${
                  isActive
                    ? "underline underline-offset-8 decoration-1 decoration-[#0B0B0B] text-[#0B0B0B]"
                    : ""
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center">
          <a
            href={SITE.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-[#0B0B0B] px-6 py-2.5 text-sm font-medium text-[#FFFFFF] transition-opacity hover:opacity-90"
          >
            Book now
          </a>
        </div>

        <div className="flex items-center lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#0B0B0B] hover:bg-[#F6F1E8]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.75} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#0B0B0B]/15 bg-[#FFFFFF] px-5 py-6 lg:hidden">
          <nav className="flex flex-col gap-3.5" aria-label="Mobile navigation">
            {SITE.nav.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1 text-base font-medium text-[#1C1C1C] hover:text-[#0B0B0B]"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={SITE.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-[#0B0B0B] px-6 py-3 text-sm font-medium text-[#FFFFFF]"
            >
              Book now
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
