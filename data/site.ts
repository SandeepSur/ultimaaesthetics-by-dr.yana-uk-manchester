export const SITE = {
  name: "ULTIMA",
  subBrand: "Aesthetics by Dr Yana",
  legalName: "Ultima Aesthetics by Dr Yana",
  tagline: "Doctor-led aesthetics clinic in Westhoughton, Bolton.",
  phoneDisplay: "+44 7895 866106",
  phoneHref: "tel:+447895866106",
  whatsappHref:
    "https://wa.me/447895866106?text=Hi%20Dr%20Yana%2C%20I%27d%20like%20to%20book%20an%20appointment",
  address: {
    street: "82B Market St",
    city: "Westhoughton, Bolton",
    postcode: "BL5 3BB",
    full: "82B Market St, Westhoughton, Bolton BL5 3BB",
    short: "Westhoughton, Bolton",
    mapsDirectionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=82B+Market+St,+Westhoughton,+Bolton+BL5+3BB",
    mapsEmbedUrl:
      "https://www.google.com/maps?q=82B+Market+St,+Westhoughton,+Bolton+BL5+3BB&output=embed",
  },
  appointmentNote: "Message us for appointment times.",
  rating: {
    score: "5.0",
    count: "37",
    label: "5.0★ from 37 Google reviews",
    googleReviewsUrl: "",
  },
  nav: [
    { label: "Treatments", href: "/#treatments" },
    { label: "Prices", href: "/prices" },
    { label: "About Dr Yana", href: "/#about" },
    { label: "Reviews", href: "/#reviews" },
    { label: "FAQ", href: "/#faq" },
    { label: "Contact", href: "/#visit" },
  ],
  hero: {
    eyebrow: "Doctor-led aesthetics · Westhoughton, Bolton",
    h1Line1: "Want better skin, but not sure who to trust?",
    h1Line2: "Start with a doctor.",
    sub: "Honest advice, a plan made for your face, and no pressure to have anything you don't need.",
    primaryCta: "Book a skin consultation",
    secondaryCta: "View treatments",
    ratingNote: "5.0★ from 37 Google reviews",
  },
  trustStrip: [
    "Doctor-led clinic",
    "Level 7 qualified in aesthetic practice",
    "Safety first",
    "5.0★ on Google",
  ],
  concerns: [
    { label: "Dull or uneven skin", slug: "total-skin-regeneration" },
    { label: "Texture and visible pores", slug: "rf-microneedling" },
    { label: "Tired-looking eyes", slug: "eye-revival" },
    { label: "Thin or uneven lips", slug: "lip-filler" },
    { label: "Congested skin", slug: "deep-cleansing-facial" },
    { label: "Tiny white bumps", slug: "milia-removal" },
  ],
  about: {
    heading: "Doctor-led. Safety first. Beauty always.",
    text: "Dr Yana's approach is simple: listen first, advise honestly, and only recommend what suits you. She holds a Level 7 qualification in aesthetic practice and plans every treatment around your own features.",
    buttonText: "Meet Dr Yana at a consultation",
  },
  steps: [
    {
      number: "01",
      title: "Talk",
      description: "Share what is bothering you and what you would like to improve.",
    },
    {
      number: "02",
      title: "Skin check",
      description: "Dr Yana examines your skin and reviews your medical history.",
    },
    {
      number: "03",
      title: "Your plan",
      description: "Honest advice on what suits your features, with clear pricing.",
    },
    {
      number: "04",
      title: "Treatment and aftercare",
      description: "Doctor-led care with clear guidance before and after your visit.",
    },
  ],
  faqs: [
    {
      question: "I don't know what I need. Where do I start?",
      answer:
        "Book the Skin Consultation & Facial Analysis (30 minutes, £50). Dr Yana will look at your skin and talk through your options.",
    },
    {
      question: "Will I still look like me?",
      answer:
        "That's the aim. Treatments are planned around your own features.",
    },
    {
      question: "What if I don't need treatment?",
      answer: "Dr Yana will tell you.",
    },
    {
      question: "Is there downtime?",
      answer:
        "It depends on the treatment. Dr Yana will explain what to expect, and the risks, before you decide.",
    },
    {
      question: "Is there an age limit?",
      answer: "Yes. Aesthetic treatments are for adults aged 18 or over.",
    },
  ],
  finalCta: {
    heading: "Good skin starts with good advice.",
    primaryCta: "Book now",
    secondaryCta: "Call the clinic",
  },
  footer: {
    note: "Individual results vary.",
  },
} as const;
