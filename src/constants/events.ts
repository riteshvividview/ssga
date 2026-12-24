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
  /** Poster image for the gathering; without one the card shows its gold drawing */
  image?: ImageKey;
};

export const EVENTS: AshramEvent[] = [
  {
    id: "chetna",
    name: "Chetna · Pongal",
    kind: "A culinary quest",
    when: "Dates to be announced",
    where: "At the Ashram, Medchal",
    summary: "Nourishing mind, body and soul by reviving the ancestral way of cooking.",
    details: ["Cook mindfully and chant with gratitude, love and devotion.", "Connect with the energy within the food that nourishes body, mind and soul."],
    cta: { label: "Explore the celebration", href: "/festivals/chetana" },
    contact: "+91 90953 83940",
    motif: "pot",
    image: "evChetnaHome",
  },
  {
    id: "dhwani",
    name: "Dhwani · Vasant Panchami",
    kind: "A spiritual adventure for children",
    when: "Around Basant Panchami · dates to be announced",
    where: "At the Ashram, Medchal",
    summary: "A day of sound, story and play for young seekers.",
    details: ["Saraswathi Puja", "Storytelling and music", "Guided chanting", "Art and craft workshop", "Educational and fun games"],
    cta: { label: "Explore the celebration", href: "/festivals/dhwani" },
    contact: "+91 90953 83940",
    motif: "waves",
    image: "evDhwani",
  },
  {
    id: "maha-shivaratri",
    name: "Maha Shivaratri – The Sacred Night of Spiritual Awakening",
    kind: "Hara Ratri",
    when: "Dates to be announced",
    where: "At the Ashram, Medchal",
    summary: "Celebrating the night of supreme consciousness with a spiritually enriching gathering, weaving together the threads of devotion, meditation and divine celebrations.",
    details: [],
    cta: { label: "Explore the celebration", href: "/festivals/maha-shivaratri" },
    contact: "+91 90953 83940",
    motif: "ripples",
    image: "homeShivaratri",
  },
  {
    id: "guru-purnima",
    name: "Guru Purnima – Honouring the Light That Dispels Ignorance",
    kind: "Saptah Utsavam & Gurupournima Mahotsavam",
    when: "Dates to be announced",
    where: "At the Ashram, Medchal",
    summary: "Seven days celebration with seven different alankaras to the Divine, culminating on Guru Pournima with Vyasa Puja, Divine Message and Darshan by H.H. Sadguru Sri Sri Sri Sai Kumarji.",
    details: [],
    cta: { label: "Explore the celebration", href: "/festivals/guru-purnima" },
    contact: "+91 90953 83940",
    motif: "lotus9",
    image: "homeGuruPurnima",
  },
  {
    id: "krishnashtami",
    name: "Sri Krishnashtami – The Divine Manifestation of Dharma",
    kind: "Krsna",
    when: "Dates to be announced",
    where: "At the Ashram, Medchal",
    summary: "Darkness to eternal light, an evening to celebrate the advent of the supreme with melodious keerthans, enchanting rituals, sacred kamadhenu seva to experience the divine grace of Gopika Vallabha.",
    details: [],
    cta: { label: "Explore the celebration", href: "/festivals/krishnashtami" },
    contact: "+91 90953 83940",
    motif: "waves",
    image: "evKrishnashtami",
  },
  {
    id: "navaratri",
    name: "Navaratri – Celebrating Divine Shakti and Inner Transformation",
    kind: "Nine nights of the Devi",
    when: "Each autumn · dates to be announced",
    where: "At the Ashram, Medchal",
    summary: "Welcoming the grace of the Devi.",
    details: ["Sri Chakra Kumkuma Archana", "Nava Shakti Homas", "Kushmanda Seva"],
    cta: { label: "Explore the celebration", href: "/festivals/navaratri" },
    contact: "+91 90953 83940",
    motif: "lotus9",
    image: "evNavaratri",
  },
  {
    id: "kartika",
    name: "Kartika Mahotsavam",
    kind: "Usiri Tulsi Kalyanam & Samuhika Sathyanarayana Vratham",
    when: "Dates to be announced",
    where: "At the Ashram, Medchal",
    summary: "Tulsi Kalyanam, Samuhika Satyanarayana Vratam under the sacred trees, Vana-bhojanam and Kartika Deepam.",
    details: [],
    cta: { label: "Explore the celebration", href: "/festivals/kartika-mahotsavam" },
    contact: "+91 90953 83940",
    motif: "leaf",
    image: "homeKartika",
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
    cta: { label: "Register for the Saptah Homam", href: "/register/saptah-homam" },
    contact: "+91 90953 83940",
    motif: "coconut",
    image: "homeSdny",
  },
];
