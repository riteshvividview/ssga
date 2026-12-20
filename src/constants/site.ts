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

/** Contact numbers published by the Ashram. */
export const CONTACTS = [
  ["General Enquiry", "040-27500127"],
  ["Utsavas / SDNMY", "9095383940"],
  ["Contributions", "9095383940"],
  ["Health and wellness", "9491720099"],
  ["Shwasa Dhyana Kriya", "9095777879"],
  ["Hamsa Mandala Kriya", "9095777879"],
  ["Yoga", "9095777879"],
] as const;

/** The pages beside the main six: in one row of the footer. */
export const MORE_PAGES = [
  ["Yoga", "/yoga"],
  ["Utsava", "/utsava"],
  ["Calendar", "/calendar"],
  ["Gallery", "/gallery"],
  ["Register", "/register"],
  ["Contributions", "/contributions"],
  ["Contact", "/contact"],
  ["Privacy & refunds", "/privacy-policy"],
] as const;

/** Primary navigation — see docs/WEBSITE_ARCHITECTURE.md */
export const NAV = [
  { label: "The Ashram", href: "/ashram" },
  { label: "Sacred Trees", href: "/nature" },
  { label: "Inner Balance", href: "/inner-balance" },
  { label: "Sacred Places", href: "/sacred-places" },
  { label: "Utsava", href: "/utsava" },
  { label: "Wellness & Yoga", href: "/wellness" },
] as const;
