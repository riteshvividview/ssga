import { CAUSES } from "./contributions";
import { DETOX_HEALTH, TCT_TERMS, YOGA_SECTIONS } from "./formQuestions";
import { ADDRESS, GENDER, PAN, type Section } from "./formFields";
import { SERVICES } from "./services";

/*
 * Every registration form of the Ashram, with the questions and prices of the old site's forms
 * (saigeethaashram.org/register/*, read 2026-12-20). The page draws the form from this list and the
 * server checks it against the same list, so a price can never be changed in the browser.
 *
 * Left out on purpose: the Aadhaar number. The old forms asked for it as plain text; it is not
 * needed to register, and collecting it brings legal duties. PAN is asked (optional) for 80G.
 */

/** Something chosen and paid for. `date` (yyyy-mm-dd): it can be booked up to the end of that day. */
export type Item = { id: string; name: string; price: number; date?: string };
/** An extra that can be added any number of times, up to `max`. */
export type Addon = { id: string; name: string; price: number; max: number };

export type RegForm = {
  id: string;
  title: string;
  /** Several of these can be chosen; their prices are added up */
  items?: readonly Item[];
  /** A fixed fee */
  fee?: number;
  addons?: readonly Addon[];
  /** The visitor types the amount */
  anyAmount?: boolean;
  /**
   * The published dates have passed, so no payment is taken: the form only tells the Ashram of the
   * visitor's interest. Remove it when new dates are set.
   */
  interestOnly?: boolean;
  sections: readonly Section[];
  /** Text to agree to before sending */
  terms?: readonly (readonly [string, string])[];
  agree?: string;
  submit: string;
  phone: string;
  /** The same form on the old site, used while that site is still live (none for forms the old site did not have) */
  legacy?: string;
};

const OLD = "https://saigeethaashram.org/register/";

/** The puja forms ask the same: who, gotram, family, address. */
const DEVOTEE: readonly Section[] = [
  {
    title: "Your details",
    fields: [
      { name: "name", label: "Name", required: true },
      { name: "phone", label: "Phone number", type: "tel", required: true },
      { name: "email", label: "Email address", type: "email", required: true },
      PAN,
      { name: "gotram", label: "Gotram", required: true },
      { name: "family_members", label: "Family members", hint: "Names to be included in the puja" },
    ],
  },
  { title: "Address", fields: ADDRESS },
  { fields: [{ name: "notes", label: "Notes", type: "textarea", wide: true }] },
];

/** The person forms of Plug-in and Shwasa Dhyana Kriya. */
const PERSON: readonly Section[] = [
  {
    title: "Your details",
    fields: [
      GENDER,
      { name: "first_name", label: "First name", required: true },
      { name: "last_name", label: "Last name", required: true },
      { name: "father_husband", label: "Father/Husband name" },
      { name: "age", label: "Age", type: "number", required: true },
      { name: "email", label: "Email address", type: "email", required: true },
      { name: "phone", label: "Phone number", type: "tel", required: true },
      { name: "occupation", label: "Occupation" },
      { name: "emergency_no", label: "Emergency number", type: "tel", required: true },
      PAN,
    ],
  },
  { title: "Address", fields: ADDRESS },
  { fields: [{ name: "notes", label: "Present medical history (if any, please mention in detail)", type: "textarea", wide: true }] },
];

const detox = (id: string, title: string, legacy: string): RegForm => ({
  id,
  title,
  sections: DETOX_HEALTH,
  terms: TCT_TERMS,
  agree: "I agree to the terms and conditions",
  submit: "Proceed to Register",
  phone: "9491720099",
  legacy: OLD + legacy,
});

export const SAPTAH_HOMAM: RegForm = {
  id: "saptah-homam",
  title: "Saptah Homam",
  items: [
    { id: "8", name: "Sri Rudra Sahitha Mrityunjaya", price: 5000, date: "2026-12-21" },
    { id: "9", name: "Sri Chandi Homam", price: 14000, date: "2026-12-22" },
    { id: "10", name: "Vighnaharta Sri Maha Ganapathi Homam", price: 5000, date: "2026-12-23" },
    { id: "11", name: "Sri Sai Sahitha Narasimha Sudarshana Homam", price: 5000, date: "2026-12-24" },
    { id: "12", name: "Sri Maha Lakhmi Yagnam", price: 12000, date: "2026-12-25" },
    { id: "13", name: "Sri Anjaneya Sahitha Shani Shanti Homam", price: 5000, date: "2026-12-26" },
    { id: "14", name: "Sri Aditya Sahitha Ayush Homam", price: 3000, date: "2026-12-27" },
  ],
  sections: DEVOTEE,
  submit: "Proceed to pay",
  phone: "9095383940",
  legacy: `${OLD}sdny_puja_list`,
};

export const NAVA_UTSAV: RegForm = {
  id: "nava-utsav",
  title: "Nava-Shakti Homa",
  interestOnly: true,
  items: [
    { id: "12", name: "Sri Balatripura Sundari Devi Homa", price: 11000, date: "2025-09-22" },
    { id: "11", name: "Mangala Gouri Homa", price: 11000, date: "2025-09-23" },
    { id: "8", name: "Sri Gayatri Devi Homam", price: 11000, date: "2025-09-24" },
    { id: "6", name: "Sri Annapurna Devi Homa", price: 11000, date: "2025-09-25" },
    { id: "5", name: "Sri Mahalaxmi Devi Homa", price: 11000, date: "2025-09-26" },
    { id: "4", name: "Sri Lalitha Devi Homa", price: 11000, date: "2025-09-27" },
    { id: "3", name: "Sri Katyayini Devi Homam", price: 11000, date: "2025-09-28" },
    { id: "1", name: "Sri Saraswathi Devi Homam", price: 11000, date: "2025-09-29" },
    { id: "14", name: "Sri Chandi Homam", price: 14000, date: "2025-09-30" },
    { id: "13", name: "Sri Mahishasura Mardini Homam", price: 11000, date: "2025-10-01" },
  ],
  sections: DEVOTEE,
  submit: "Proceed to pay",
  phone: "9095383940",
  legacy: `${OLD}nava-utsav`,
};

export const RANG_PANCHAMI: RegForm = {
  id: "rang-panchami",
  title: "Rang Panchami",
  interestOnly: true,
  fee: 1100,
  addons: [
    { id: "room", name: "Room accommodation", price: 1500, max: 1 },
    { id: "dormitory", name: "Dormitory accommodation, per person", price: 501, max: 4 },
  ],
  sections: DEVOTEE,
  submit: "Proceed to pay",
  phone: "9095383940",
  legacy: `${OLD}RangPanchami`,
};

export const BHAGAVAD_GITA: RegForm = {
  id: "bhagavad-gita",
  title: "Bhagavad-Gita",
  sections: [
    {
      title: "Your details",
      fields: [
        { name: "residence", label: "I am", type: "radio", options: ["Residence", "Non residence"], required: true, wide: true },
        { name: "name", label: "Full name", required: true },
        { name: "age", label: "Age", type: "number", required: true },
        { name: "pan", label: "PAN" },
        { name: "passport", label: "Passport no", hint: "For non residents" },
        { name: "occupation", label: "Occupation" },
        { name: "email", label: "Email address", type: "email", required: true },
        { name: "phone", label: "Contact number", type: "tel", required: true },
      ],
    },
  ],
  submit: "Register",
  phone: "9491248247",
  legacy: `${OLD}bhagawathgeetha`,
};

export const PLUG_IN_FORM: RegForm = {
  id: "plug-in",
  title: "Plug-in",
  sections: PERSON,
  submit: "Proceed to Register",
  phone: "9095777879",
  legacy: `${OLD}plugin`,
};

export const YOGA_FORM: RegForm = {
  id: "yoga-teacher-training",
  title: "Yoga Teacher Training Program",
  sections: YOGA_SECTIONS,
  agree: "I agree and claim that the above information given is true to the best of my knowledge.",
  submit: "Proceed to Pre-Register",
  phone: "9095777879",
  legacy: `${OLD}yoga`,
};

export const NEW_LIFE_FORM = detox("new-life", "New Life", "newlife");
export const TAMING_FORM = detox("taming-the-toxins", "Taming the Toxins", "taming-the-toxins");
export const PH_FORM = detox("ph-balance", "pH Balance Program", "ph");

/* These three have pages of their own design; the server checks them against these lists. */

export const SDK_REGISTER: RegForm = {
  id: "shwasa-dhyana-kriya",
  title: "Shwasa Dhyana Kriya",
  sections: PERSON,
  submit: "Proceed to Register",
  phone: "9095777879",
  legacy: `${OLD}shwasa-dhyana-kriya`,
};

/** Hamsa Mandala Kriya had no form of its own on the old site; it asks what Shwasa Dhyana Kriya asks. */
export const HMK_REGISTER: RegForm = {
  id: "hamsa-mandala-kriya",
  title: "Hamsa Mandala Kriya",
  sections: PERSON,
  submit: "Proceed to Register",
  phone: "9095777879",
};

export const EXTRA_FORM: RegForm = {
  id: "extra-services",
  title: "Extra Services",
  items: SERVICES.map((s) => ({ id: String(s.id), name: s.name, price: s.price })),
  sections: [
    {
      fields: [
        GENDER,
        { name: "name", label: "Name", required: true },
        { name: "date", label: "Date", type: "date", required: true },
        { name: "address", label: "Address" },
        { name: "phone", label: "Phone number", type: "tel", required: true },
        { name: "email", label: "Email address", type: "email", required: true },
      ],
    },
  ],
  submit: "Proceed to pay",
  phone: "9491720099",
  legacy: `${OLD}extra-services`,
};

export const CONTRIBUTION_FORM: RegForm = {
  id: "contributions",
  title: "Contribution",
  anyAmount: true,
  sections: [
    {
      fields: [
        { name: "cause", label: "Cause", type: "radio", options: CAUSES.map((c) => c.id), required: true },
        { name: "name", label: "Full name", required: true },
        { name: "phone", label: "Phone number", type: "tel", required: true },
        { name: "email", label: "Email address", type: "email", required: true },
        { name: "resident", label: "Resident", type: "radio", options: ["Indian", "NRI"], required: true },
        { name: "passport", label: "Passport number" },
        { name: "pan", label: "PAN" },
        { name: "address", label: "Address", required: true },
        { name: "city", label: "City / Town", required: true },
        { name: "state", label: "State", required: true },
        { name: "pincode", label: "PIN code", required: true },
        { name: "country", label: "Country", required: true },
        { name: "gotram", label: "Gotram" },
        { name: "seva_date", label: "Date", type: "date" },
        { name: "family_members", label: "Family members" },
      ],
    },
  ],
  submit: "Proceed to pay",
  phone: "9095383940",
  legacy: `${OLD}puja-list`,
};

export const FORMS: readonly RegForm[] = [SAPTAH_HOMAM, NAVA_UTSAV, RANG_PANCHAMI, BHAGAVAD_GITA, PLUG_IN_FORM, YOGA_FORM, NEW_LIFE_FORM, TAMING_FORM, PH_FORM, SDK_REGISTER, HMK_REGISTER, EXTRA_FORM, CONTRIBUTION_FORM];

/**
 * While online registration is not set up here, a visitor is shown the same form on the old site.
 * SET THIS TO false WHEN THE DOMAIN MOVES HERE: the old addresses then lead back to this site.
 */
export const OLD_SITE_LIVE: boolean = true;

/** Today in India, yyyy-mm-dd */
export const todayIST = () => new Date(Date.now() + 5.5 * 3600e3).toISOString().slice(0, 10);
export const isPast = (item: Item) => !!item.date && item.date < todayIST();
export const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;
