import { SITE } from "@/data/site";
import { SiteImage } from "@/components/SiteImage";
import { ContourLines } from "@/components/ContourLines";
import { HeroAnimator } from "@/components/HeroAnimator";

export function Hero() {
  const textSlot = (
    <div
      data-theme="black"
      className="relative overflow-hidden lg:col-span-7 bg-[#0B0B0B] text-[#FFFFFF] flex items-center px-6 py-12 sm:px-10 sm:py-16 lg:px-16 lg:py-14"
    >
      <ContourLines triggerOnMount />
      <div className="relative z-10 mx-auto w-full max-w-xl">
        <p
          data-hero-line
          className="text-xs font-medium uppercase tracking-[0.2em] text-[#F6F1E8]/85"
        >
          {SITE.hero.eyebrow}
        </p>

        <h1 className="mt-5 font-serif text-3xl sm:text-5xl lg:text-[50px] leading-[1.08] tracking-tight text-[#FFFFFF]">
          <span data-hero-line className="block">
            {SITE.hero.h1Line1}
          </span>
          <span data-hero-line className="mt-2 block text-[#F6F1E8]">
            {SITE.hero.h1Line2}
          </span>
        </h1>

        <p
          data-hero-line
          className="mt-5 max-w-lg text-base sm:text-lg leading-relaxed text-[#FFFFFF]/85"
        >
          {SITE.hero.sub}
        </p>

        <div
          data-hero-line
          className="mt-8 flex flex-wrap items-center gap-3.5"
        >
          <a
            href={SITE.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-[#FFFFFF] px-7 py-3.5 text-sm font-medium text-[#0B0B0B] transition-opacity hover:opacity-90"
          >
            {SITE.hero.primaryCta}
          </a>
          <a
            href="#treatments"
            className="inline-flex items-center justify-center rounded-full border border-[#F6F1E8]/65 px-7 py-3.5 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#FFFFFF]/10"
          >
            {SITE.hero.secondaryCta}
          </a>
        </div>

        <div
          data-hero-line
          className="mt-7 flex items-center gap-3 border-t border-[#F6F1E8]/30 pt-5"
        >
          <span
            className="inline-block h-1.5 w-1.5 rounded-full bg-[#F6F1E8]"
            aria-hidden="true"
          />
          <p className="text-sm font-medium text-[#F6F1E8]">
            {SITE.hero.ratingNote}
          </p>
        </div>
      </div>
    </div>
  );

  const imageSlot = (
    <div className="lg:col-span-5 bg-[#F6F1E8] flex items-stretch overflow-hidden">
      <div data-hero-photo className="w-full h-full overflow-hidden">
        <div data-hero-zoom className="w-full h-full will-change-transform">
          <SiteImage
            filename="dr-yana-hero.jpg"
            alt="Dr Yana at Ultima Aesthetics in Westhoughton, Bolton"
            aspectClass="aspect-square lg:aspect-auto lg:h-full lg:min-h-[640px]"
            sizes="(max-width: 1024px) 100vw, 42vw"
            priority
            objectPosition="object-[50%_20%]"
          />
        </div>
      </div>
    </div>
  );

  return <HeroAnimator textSlot={textSlot} imageSlot={imageSlot} />;
}
