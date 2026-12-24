import { SITE } from "@/data/site";
import { SiteImage } from "@/components/SiteImage";
import { AboutAnimator } from "@/components/AboutAnimator";

export function AboutDrYana() {
  const words = SITE.about.heading.split(" ");

  const imageSlot = (
    <div className="lg:col-span-5 overflow-hidden">
      <div data-about-parallax className="will-change-transform">
        <SiteImage
          filename="dr-yana-portrait.png"
          alt="Dr Yana, medical aesthetics doctor at Ultima Aesthetics in Westhoughton, Bolton"
          aspectClass="aspect-[2/3]"
          sizes="(max-width: 1024px) 100vw, 40vw"
          objectPosition="object-top"
        />
      </div>
    </div>
  );

  const textSlot = (
    <div className="lg:col-span-7">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#1C1C1C]/70">
        About Dr Yana
      </p>
      <h2 className="mt-4 font-serif text-4xl sm:text-6xl lg:text-[64px] leading-[1.06] text-[#0B0B0B]">
        {words.map((word, index) => (
          <span key={index} data-about-word className="inline-block mr-[0.26em]">
            {word}
          </span>
        ))}
      </h2>
      <div className="mt-7 h-px w-16 bg-[#0B0B0B]" aria-hidden="true" />
      <p className="mt-7 max-w-xl text-base sm:text-lg leading-relaxed text-[#1C1C1C]/90">
        {SITE.about.text}
      </p>

      <div className="mt-9">
        <a
          href={SITE.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-full bg-[#0B0B0B] px-7 py-3.5 text-sm font-medium text-[#FFFFFF] transition-opacity hover:opacity-90"
        >
          {SITE.about.buttonText}
        </a>
      </div>
    </div>
  );

  return <AboutAnimator imageSlot={imageSlot} textSlot={textSlot} />;
}
