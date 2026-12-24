import type { Metadata } from "next";
import { Bodoni_Moda, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { SITE } from "@/data/site";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-bodoni",
  display: "swap",
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ultima Aesthetics by Dr Yana | Doctor-Led Clinic in Westhoughton, Bolton",
  description:
    "Doctor-led aesthetics clinic in Westhoughton, Bolton. Honest advice, a plan made for your face, and treatments planned around your own features.",
  openGraph: {
    title: "Ultima Aesthetics by Dr Yana | Doctor-Led Clinic in Westhoughton, Bolton",
    description:
      "Doctor-led aesthetics clinic in Westhoughton, Bolton. Honest advice, a plan made for your face, and no pressure.",
    locale: "en_GB",
    type: "website",
  },
};

const healthAndBeautySchema = {
  "@context": "https://schema.org",
  "@type": "HealthAndBeautyBusiness",
  name: SITE.legalName,
  description: SITE.tagline,
  telephone: SITE.phoneDisplay,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.city,
    postalCode: SITE.address.postcode,
    addressCountry: "GB",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      className={`${bodoni.variable} ${instrument.variable}`}
    >
      <body className="min-h-screen bg-[#FFFFFF] text-[#1C1C1C] antialiased pb-16 md:pb-0">
        <ScrollProgressBar />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(healthAndBeautySchema),
          }}
        />
        {children}
      </body>
    </html>
  );
}
