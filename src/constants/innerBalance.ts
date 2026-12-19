/**
 * Inner Balance Programs: Shwasa Dhyana Kriya and Hamsa Mandala Kriya.
 * Text is verbatim from saigeethaashram.org (shwasa-dhyana-kriya-2, shwasadhyana-2, hamsamandala2),
 * read 2026-12-15. Spelling and spacing are kept as published.
 */
/** The Inner Balance page, from the client's "Inner balance page content.docx" (2026-12-19), word for word and with its spelling. */
export const IB_PAGE = {
  title: "Inner Balance",
  question: "What if the harmony you seek in the world begins with the balance you create within yourself?",
  motto: ["Discover Within.", "Awaken Consciousness.", "Experience Harmony."],
  meaning: {
    title: "What does inner balance mean?",
    text: "Inner balance begins with understanding oneself the body, the breath, the mind, the emotions and the subtle dimensions of consciousness.",
    elements: [
      ["Harmony of the Body", "Cultivate physical awareness and prepare the body for deeper spiritual practices."],
      ["Rhythm of the Breath", "Discover the subtle relationship between breath, thoughts and emotions."],
      ["Stillness of the Mind", "Understand recurring thought patterns and cultivate mental clarity and tranquillity."],
      ["Awakening of Consciousness", "Explore the deeper dimensions of your being through meditation and self-enquiry."],
    ],
  },
  programmes: { title: "Explore our Inner Balance Programmes", name: "KAIVALYA DYANA KRIYA" },
  shwasa: {
    name: "SHWASA DYANA KRIYA",
    line: "Understanding the Mind. Harmonising the Breath. Discovering Inner Stillness.",
    paras: [
      "Every breath connects us to life, yet how often are we consciously aware of it? Our thoughts, emotions, experiences and habitual reactions continuously influence our inner state.",
      "Shwasa dhyana kriya is a transformative spiritual practice that encourages individuals to understand the relationship between breath, mind and consciousness. It provides a structured approach to recognizing recurring thought patterns, understanding the impressions that influence the mind and gradually moving towards inner stillness.",
    ],
    prepare: {
      title: "Preparing the Body and Mind",
      text: "The spiritual journey begins with a systematic process of purification, preparing the practitioner for deeper meditative experiences.",
      steps: [
        ["Panchendriya shuddhi", "Purification of the five senses, cultivating greater awareness of sensory experiences."],
        ["Deha shuddhi", "Purification and preparation of the physical body for spiritual practices."],
        ["Bhuta shuddi", "A traditional yogic practice centred on the purification and harmonisation of the five fundamental elements."],
      ],
      after: [
        "Following these preparatory practices, participants are introduced to the guided Manoprayana–Dura, Nikata and Antara meditation.",
        "This inward exploration encourages practitioners to observe the movements of the mind, understand recurring patterns of thought and explore the three pages of life.",
        "Through Mano Dhyana kriya, practitioners are guided towards deeper concentration, awareness and contemplation of the source of their existence.",
      ],
    },
  },
  tattvam: {
    title: "Tatt Tvam Asi",
    text: "One of the profound vakyas of the Upanishad - Tatt Tvam Asi invites us to contemplate the essential nature of the self and its relationship with ultimate reality. Hamsa Mandala Kriya provides a spiritual setting for this deeper enquiry encouraging practitioners to explore the nature of consciousness.",
  },
} as const;

export const SDK = {
  name: "SHWASA DHYANA KRIYA",
  dimension: "……a second dimensional awakening",
  summary:
    "Shwasa Dhyana Kriya is a transformational cleansing process which unravels & cultivates your energies, to unravel repeated thought pattern based on the 3 pages of life & to help still the turbulent mind. Through Mano Dhyana Kriya tune with the infinite, close the circuit and reach the source.",
  cta: "TUNE-IN",
  initiation:
    "The initiation starts with a structured cleansing of Pancha Indriya, and Dehashuddi culminating with Bhuthashuddi kriya. After this structured cleansing, the journey of the soul starts with the powerful guided Manoprayan dhoora nikata anthara meditation.",
  /** The steps named in the initiation sentence, in its order. */
  path: ["Pancha Indriya", "Dehashuddi", "Bhuthashuddi kriya", "Manoprayan dhoora nikata anthara meditation"],
  contemplation:
    "Contemplation & meditation go hand in hand. Contemplation on existence brings dynamic transformation to the internal states of the mind & meditative state allows a concentrated mind to pass all barriers of the body & breath into a state of no mind.",
  duration: ["Duration :", "3.5 day’s of weekend tranquil retreat in Sai Geetha Ashram."],
  details: "Get Details",
} as const;

export const HMK = {
  name: "HAMSA MANDALA KRIYA",
  dimension: "……a third dimensional awakening",
  summary:
    "The musk is in the navel, but the deer runs here & there to smell the fragrance. Even so the ocean of bliss-Ananda is within you. Once your body & mind is well tuned you are now ready to enter the door of ANANDA.",
  cta: "DOOR-TO-ANANDA",
  topics: [
    {
      title: "Demystifing the Chakras",
      text: "Understand the inherent world of subtle energies, governing all functions of human body &how it influences regulates & rectifies the functioning of the glands & organs through its energy centers.",
    },
    {
      title: "Calm to your chaos",
      text: "Know the reasons of energy blockages or Locks caused mostly due to deep seated traumas & fears, suppressed emotions leading to stress & past samskaras, creating chaos in the body & mind. HMK gives the Key to help unlock  & restore the balance back.",
    },
    {
      title: "Journey",
      text: "By purification of the nadis or astral tubes, cleansing and energizing through a simple and powerful 18 step meditation technique, within a Mandala, can awaken you to a new realm of life.",
    },
  ],
  tattvam: {
    title: "Tattvam Asi",
    text: "And then starts a new phase of spiritual evolution in reality it is now only that the real journey begins. The conscious is so clear and aware that we are able to perceive the vibration of self as light and sound. This unforgettable experience changes lives fundamentally and permanently. Know Thyself & experience the Supreme Bliss ‘ANANDA’.",
  },
  retreat: { title: "Recharge Retreat", text: "Its a 14 day silent retreat to pause and focus", note: "(By invitation - for VSK sadhakas only)" },
  guide: "Guide to HMK",
} as const;

export const IB_CONTACT = { phone: "9095777879", email: "sgalife.info@gmail.com" } as const;

/** Midnight water for the dive, pearl light for the surfacing; Ananda is gold. */
export const IB_TONES = { deep: "#08161c", sea: "#0f2b33", pearl: "#eef0ea", dawn: "#fbf7ee" } as const;

/* ---------------------------------------------------------------- sub-pages */

export const IB_ROUTES = {
  sdk: "/inner-balance/shwasa-dhyana-kriya",
  hmk: "/inner-balance/hamsa-mandala-kriya",
  guidelines: "/inner-balance/guidelines",
  register: "/register/shwasa-dhyana-kriya",
} as const;

/** saigeethaashram.org/guidelines-shwasadhyana, verbatim. Items the old site had commented out are left out. */
export const GUIDELINES = {
  title: "GUIDELINES",
  intro:
    "Maintaining a positive spiritual atmosphere requires the involvement and participation of all guests and staff. In this regard we request your cooperation in observing the following rules and guidelines.",
  note: "Please note the below",
  items: [
    "Register only if you are able to sit comfortably on the floor for meditative practices.",
    "Age group- above 18 . Must be physically fit to take part in this programme.",
    "You should be vaccinated with both the doses.",
    "Let us know if you are a practicing meditator.",
    "If you are not a practising meditator do spend time on learning to sit in a meditative posture for atleast 15 to 20 minutes a day",
    "Check in and check out will be notified upon confirmation.",
    "Once checked in participants are advised not to leave the premises during the program.",
    "Must carry One passport size photograph, Aadhaar/Pancard/Vaccination Certificate.",
    "Adhere to the Dress code: No sleeveless tops & shorts.",
    "Simple vegetarian meals will be served at 10 a.m and 6p.m and mid-break at 1p.m.",
    "Carry Sufficient clothing, walking shoes/ slipper, bathroom slippers , basic toiletries, extra towels, and suitable clothing for the yoga sessions.",
    "Avoid getting valuable items; management doesn’t own the responsibility for the loss of any items.",
    "Participant must get a negative COVID (RT PCR) test. The test must be done not more than 3 days (72 hours) before reaching the ashram.",
    "On arrival if you show any symptoms of illness you may be asked to leave",
    "Due to the prevalent conditions single room will be alloted to you and the policy of twin sharing stands cancelled as for now.",
    "Refund or cancellation is not applicable, it will be used for Annadanam or other programs",
    "Your contributions for the program may vary each year.",
  ],
  checkIn: ["Check in", "Between 6 to 7 pm"],
  checkOut: ["Check out", "At 6 pm"],
  register: "Register",
  back: "BACK",
} as const;

const rule = (n: number) => GUIDELINES.items[n - 1]!;
/** The same guidelines under the six headings of the client's document. */
export const GUIDELINE_GROUPS: readonly (readonly [string, readonly string[]])[] = [
  ["Eligibility", [1, 2, 3, 4, 5, 13, 14].map(rule)],
  ["What to bring", [8, 11, 12].map(rule)],
  ["Ashram discipline and dress code", [...[6].map(rule), GUIDELINES.checkIn.join(": "), GUIDELINES.checkOut.join(": "), ...[7, 9, 15].map(rule)]],
  ["Meal timings", [10].map(rule)],
  ["Cancellation policy", [16].map(rule)],
  ["Contribution", [17].map(rule)],
];

/** The registration form at saigeethaashram.org/register/shwasa-dhyana-kriya: its own endpoint and field names. */
export const SDK_FORM = {
  title: "Shwasa Dhyana Kriya - Registration Form",
  action: "https://saigeethaashram.org/register/submit_shwasa_dhyana_kriya",
  category: "Shwasa Dhyana Kriya",
  submit: "Proceed to Register",
} as const;
