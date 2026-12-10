/** Verified organisational facts. Source: docs/ASHRAM_RESEARCH.md. Do not invent. */
export const SITE = {
  name: "Sai Geetha Ashram",
  concept: "Where Nature Meets Divinity",
  founder: "H.H. Sadguru Sri Sri Sri Sai Kumarji",
  founded: 1987,
  legacyUrl: "https://saigeethaashram.org/",
  address:
    "Via Bowenpally, Medchal N.H.-44, Medchal Road, Opp. Kandlakoya bus stop, Devaryamzal, 500078",
} as const;

/** Primary navigation — see docs/WEBSITE_ARCHITECTURE.md */
export const NAV = [
  { label: "The Ashram", href: "/ashram" },
  { label: "Sacred Trees", href: "/nature" },
  { label: "Inner Balance", href: "/inner-balance" },
  { label: "Sacred Places", href: "/sacred-places" },
  { label: "Utsava", href: "/utsava" },
  { label: "Wellness & Yoga", href: "/wellness" },
] as const;
