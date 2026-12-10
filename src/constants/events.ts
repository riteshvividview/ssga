/**
 * Gatherings at the Ashram. Facts taken from the Ashram's own pages
 * (saigeethaashram.org, sgaissp.org, thecuringtree.in) as read on 2026-12-10.
 * Only events with a confirmed date carry `date`; the rest recur through the year and
 * show "dates to be announced" until the Ashram publishes them. Never invent dates.
 */
import type { ImageKey } from "@/constants/images";

export type Motif = "ripples" | "coconut" | "lotus9" | "waves" | "pot" | "leaf";

export type AshramEvent = {
  id: string;
  name: string;
  kind: string;
  /** Confirmed date line, verbatim from the source */
  date?: string;
  /** Short date chip, e.g. "19 Dec" */
  chip?: string;
  when: string;
  where: string;
  summary: string;
  details: string[];
  cta?: { label: string; href: string };
  contact?: string;
  motif: Motif;
  /** Poster image for the gathering */
  image: ImageKey;
};

export const EVENTS: AshramEvent[] = [
  {
    id: "zoom-satsang",
    name: "Zoom Satsang",
    kind: "Online satsang",
    date: "Saturday, 19 December 2026 · 8 AM & 8 PM IST",
    chip: "19 Dec",
    when: "Every month on the third Saturday",
    where: "Online, on Zoom",
    summary: "Join the Ashram's satsang from wherever you are.",
    details: ["First time joining? Register once to receive the link."],
    cta: { label: "Register for the satsang", href: "https://sgaissp.org/zoom-satsang-event-registration/" },
    contact: "+91 90953 83940",
    motif: "ripples",
    image: "evSatsang",
  },
  {
    id: "sdny",
    name: "Sarva Dosha Nivarana Maha Yajna",
    kind: "Maha Yajna",
    date: "Sunday, 27 December 2026 · 3 PM",
    chip: "27 Dec",
    when: "The last Sunday of December",
    where: "At the Ashram, Medchal",
    summary: "En-masse coconut breaking, to shatter all negativity for the harmonious existence of every being on earth.",
    details: ["Seven days of sacred rituals to pacify individual and universal karma, ending in the coconut breaking on the last Sunday."],
    cta: { label: "Register for the Saptah Homam", href: "https://saigeethaashram.org/register/sdny_puja_list" },
    contact: "+91 90953 83940",
    motif: "coconut",
    image: "evSdny",
  },
  {
    id: "navaratri",
    name: "Navaratri · Shakti Homam",
    kind: "Nine nights of the Devi",
    when: "Each autumn · dates to be announced",
    where: "At the Ashram, Medchal",
    summary: "Welcoming the grace of the Devi.",
    details: ["Sri Chakra Kumkuma Archana", "Nava Shakti Homas", "Kushmanda Seva"],
    cta: { label: "Register", href: "https://saigeethaashram.org/register/nava-utsav" },
    contact: "+91 90953 83940",
    motif: "lotus9",
    image: "evNavaratri",
  },
  {
    id: "dhwani",
    name: "Dhwani",
    kind: "A spiritual adventure for children",
    when: "Around Basant Panchami · dates to be announced",
    where: "At the Ashram, Medchal",
    summary: "A day of sound, story and play for young seekers.",
    details: ["Saraswathi Puja", "Storytelling and music", "Guided chanting", "Art and craft workshop", "Educational and fun games"],
    cta: { label: "Register", href: "https://pmny.in/Yrz5qr6esKC3" },
    contact: "+91 90953 83940",
    motif: "waves",
    image: "evDhwani",
  },
  {
    id: "chetna",
    name: "Chetna",
    kind: "A culinary quest",
    when: "Dates to be announced",
    where: "At the Ashram, Medchal",
    summary: "Nourishing mind, body and soul by reviving the ancestral way of cooking.",
    details: ["Cook mindfully and chant with gratitude, love and devotion.", "Connect with the energy within the food that nourishes body, mind and soul."],
    contact: "+91 90953 83940",
    motif: "pot",
    image: "evChetna",
  },
  {
    id: "ph-balance",
    name: "pH Hormone Balance",
    kind: "A 12-day retreat by The Curing Tree",
    when: "Dates to be announced",
    where: "With The Curing Tree, Hyderabad",
    summary: "A retreat for a fit and healthy body.",
    details: ["Run by The Curing Tree, the Ashram's health and wellness programme."],
    cta: { label: "Visit The Curing Tree", href: "http://thecuringtree.in/" },
    contact: "+91 94917 20099",
    motif: "leaf",
    image: "evPhBalance",
  },
];
