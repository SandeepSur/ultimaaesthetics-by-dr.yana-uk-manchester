import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { RatingStrip } from "@/components/RatingStrip";
import { ConcernsSection } from "@/components/ConcernsSection";
import { TreatmentsGrid } from "@/components/TreatmentsGrid";
import { AboutDrYana } from "@/components/AboutDrYana";
import { HowItWorks } from "@/components/HowItWorks";
import { ReviewsSection } from "@/components/ReviewsSection";
import { FaqSection } from "@/components/FaqSection";
import { VisitSection } from "@/components/VisitSection";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Header activePath="/" />
      <main>
        <Hero />
        <RatingStrip />
        <ConcernsSection />
        <TreatmentsGrid />
        <AboutDrYana />
        <HowItWorks />
        <ReviewsSection />
        <FaqSection />
        <VisitSection />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
