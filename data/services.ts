export interface TreatmentFaqItem {
  question: string;
  answer: string;
}

export interface TreatmentItem {
  slug: string;
  shortTabName: string;
  name: string;
  time: string;
  price: string;
  cardLine: string;
  whatItIs: string;
  whatToExpect: string;
  image: string;
  alt: string;
  urgentSafetyNote?: string;
  faqs: TreatmentFaqItem[];
}

export const BEFORE_YOU_BOOK_TEXT =
  "Tell Dr Yana if you are pregnant or breastfeeding, have a pacemaker or metal implant, have a skin infection or cold sores, take blood-thinning medicine, or have had a reaction to a treatment before. Do not stop any prescribed medicine without asking your doctor.";

export const TREATMENTS: TreatmentItem[] = [
  {
    slug: "rf-microneedling",
    shortTabName: "RF Microneedling",
    name: "RF Microneedling: Face & Neck",
    time: "1 hr",
    price: "£350",
    cardLine: "For smoother-looking texture and firmer-looking skin",
    whatItIs:
      "Fine needles and radiofrequency heat work together below the skin's surface.",
    whatToExpect:
      "Redness, warmth and mild swelling are common and usually settle within a few days.",
    image: "rf-microneedling.jpg",
    alt: "Close-up portrait showing smooth facial and neck skin texture for RF Microneedling at Ultima Aesthetics",
    faqs: [
      {
        question: "What is it for?",
        answer:
          "Texture, visible pores and skin that feels less firm, on the face and neck.",
      },
      {
        question: "Does it hurt?",
        answer:
          "Most people feel some heat and prickling. Dr Yana will talk through how to keep you comfortable.",
      },
      {
        question: "What are the risks?",
        answer:
          "Redness, warmth and swelling are common. Less common risks include burns, scarring, changes in skin colour, fat loss and nerve damage. Dr Yana will check your suitability and explain the risks first.",
      },
    ],
  },
  {
    slug: "total-skin-regeneration",
    shortTabName: "Skin Regeneration",
    name: "Total Skin Regeneration Package",
    time: "1 hr",
    price: "£950",
    cardLine: "Our complete package for texture and radiance",
    whatItIs:
      "A planned skin package. Dr Yana will confirm exactly what is included at your consultation.",
    whatToExpect: "Depends on your plan.",
    image: "total-skin-regeneration.jpg",
    alt: "Editorial portrait of radiant, even-toned skin for Total Skin Regeneration Package",
    faqs: [
      {
        question: "What is included?",
        answer:
          "Dr Yana will confirm exactly what is included at your consultation, before you pay for the package.",
      },
      {
        question: "Who is it for?",
        answer:
          "Anyone whose main concerns are dull, uneven or rough-looking skin.",
      },
      {
        question: "Can I start with something smaller?",
        answer:
          "Yes. Book a skin consultation first and decide from there.",
      },
    ],
  },
  {
    slug: "lip-filler",
    shortTabName: "Lip Filler",
    name: "Lip Augmentation: 0.7ml Dermal Filler",
    time: "45 min",
    price: "£130",
    cardLine: "Soft shape and balance, in proportion with your face",
    whatItIs: "An injectable gel that adds shape and volume to the lips.",
    whatToExpect:
      "Swelling, tenderness and bruising are common and can take up to two weeks to settle.",
    image: "lip-filler.jpg",
    alt: "Close-up portrait of balanced, natural-looking lips in soft light",
    urgentSafetyNote:
      "Contact Dr Yana straight away if you have severe or worsening pain, or skin that turns pale, blotchy or dark. Call 999 for any change in vision.",
    faqs: [
      {
        question: "Will my lips look natural?",
        answer:
          "That's the aim. The amount is planned around your face, and you can start small.",
      },
      {
        question: "How long does it last?",
        answer:
          "It varies by person and product, often around 6 to 18 months.",
      },
      {
        question: "What are the risks?",
        answer:
          "Swelling, tenderness and bruising are common. Less common risks include lumps, infection and allergic reaction. Rarely, filler can block a blood vessel, which needs urgent treatment.",
      },
    ],
  },
  {
    slug: "eye-revival",
    shortTabName: "Eye Revival",
    name: "Eye Revival Package",
    time: "45 min",
    price: "£620",
    cardLine: "For eyes that look more tired than you feel",
    whatItIs:
      "A package for the eye area. Dr Yana will confirm exactly what is included at your consultation.",
    whatToExpect: "Depends on your plan.",
    image: "eye-revival.jpg",
    alt: "Close-up portrait focusing on a rested, refreshed eye area",
    faqs: [
      {
        question: "What is included?",
        answer:
          "Dr Yana will confirm exactly what is included at your consultation, before you pay for the package.",
      },
      {
        question: "Who is it for?",
        answer:
          "People who feel their eyes look more tired than they are.",
      },
      {
        question: "Is the eye area safe to treat?",
        answer:
          "It is a delicate area, so Dr Yana will check it first and tell you if treatment isn't right for you.",
      },
    ],
  },
  {
    slug: "deep-cleansing-facial",
    shortTabName: "Deep Cleansing Facial",
    name: "Deep Cleansing & Clarifying Facial",
    time: "1 hr",
    price: "£80",
    cardLine: "For congested skin that needs a reset",
    whatItIs: "A facial that deep-cleans and clarifies the skin.",
    whatToExpect: "Mild redness can happen and usually settles quickly.",
    image: "deep-cleansing-facial.jpg",
    alt: "Woman with clear, refreshed complexion after a clarifying facial",
    faqs: [
      {
        question: "Who is it for?",
        answer: "Skin that feels congested, oily or in need of a reset.",
      },
      {
        question: "Will my skin be red afterwards?",
        answer: "You may have mild redness, which usually settles quickly.",
      },
      {
        question: "Can I have it before an event?",
        answer:
          "Leave a few days in between, in case your skin is a little red.",
      },
    ],
  },
  {
    slug: "skin-consultation",
    shortTabName: "Skin Consultation",
    name: "Skin Consultation & Facial Analysis",
    time: "30 min",
    price: "£50",
    cardLine: "Know your skin before you spend on it",
    whatItIs: "A one-to-one skin check, followed by honest advice and a plan.",
    whatToExpect: "No treatment, no downtime.",
    image: "skin-consultation.jpg",
    alt: "One-to-one skin consultation and facial analysis at Ultima Aesthetics",
    faqs: [
      {
        question: "What happens?",
        answer:
          "Dr Yana checks your skin, asks about your medical history and talks through your options. It takes 30 minutes.",
      },
      {
        question: "Do I have to book a treatment afterwards?",
        answer: "No. There is no pressure to go ahead.",
      },
      {
        question: "What should I bring?",
        answer: "A list of your skincare products, medicines and allergies.",
      },
    ],
  },
  {
    slug: "milia-removal",
    shortTabName: "Milia Removal",
    name: "Milia Removal",
    time: "45 min",
    price: "£50",
    cardLine: "For tiny white bumps that won't budge",
    whatItIs:
      "Milia are small, harmless bumps of trapped keratin. They are treated one by one.",
    whatToExpect:
      "Small red marks are common and usually settle within days.",
    image: "milia-removal.jpg",
    alt: "Close-up of smooth, clear skin for milia removal treatment",
    faqs: [
      {
        question: "What are milia?",
        answer: "Small, harmless white bumps of trapped keratin.",
      },
      {
        question: "Can I remove them myself?",
        answer:
          "It's best not to. Squeezing or picking can damage or scar the skin.",
      },
      {
        question: "Can they come back?",
        answer:
          "Yes, new ones can appear. Dr Yana can talk you through skincare that may help.",
      },
    ],
  },
];
