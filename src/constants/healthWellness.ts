/*
 * Health & Wellness: The Curing Tree, the Ashram's wellness centre.
 * Text is verbatim from saigeethaashram.org/health-and-wellness-2 (spelling kept as published).
 */

export const HW_HERO = {
  title: "An exotic seamless wellness retreat awaits You.",
  sub: "Reset your body through cellular cleansing, Toxin elimination & unveil a New You",
} as const;

export const HW_ABOUT = {
  label: "About",
  title: "THE CURING TREE....",
  paras: [
    "The Curing Tree is an SGA’s Wellness center previously serving various participants since decades on invitation, has now open its door for all. A team of dedicated & inspired practitioners work together to personalize your health care.",
    "Treatment Programs focus on the approach that work inside out, involving Waste elimination, Organ cleansing & Health restoration, enabling body to work optimally & heal naturally.",
    "It is not just about eating the right food, it’s about treating your body in a right way too, with Yoga, exercises & meditation.",
  ],
  quote: "Remember that a healthy body deserves a healthy mind to match!",
} as const;

export const HW_FUN = {
  title: "WITH US IT’S A LOT MORE FUN TO GET HEALTHY",
  lead: "At this mystical escape –",
  items: [
    { word: "Renew", text: "Renew your body with our delectable food (experience something nurturing & nourishing, different from your traditional, day-to-day meals).", img: "/images/health-wellness/renew-smoothie.webp" },
    { word: "Relax", text: "Relax and De-stress in the heart of nature.", img: "/images/health-wellness/relax-canopy.webp" },
    { word: "Rejoice", text: "Rejoice through your soul with yoga, art, dance and much more….", img: "/images/health-wellness/rejoice-marigold.webp" },
  ],
  care: "As the body and mind will react to the cleansing and detoxification process, we will be right here making sure that you are comfortable and secure throughout your stay. Each day you will witness yourself going through an amazing process of change, affecting the way you see and live your life!",
  rest: "Detoxification is a profound method of healing oneself naturally and in order to do it properly; we recommend that you make a plan to take to physical, emotional and mental rest during your program.",
} as const;

export const HW_WHY = {
  title: "Why you need a cleanse?",
  paras: [
    "Our body already does a fantastic job at balancing health and maintaining ease, when the fine balance tips off due to an overflow of toxin interferences, it leads to dis-ease.",
    "Because of our ‘Modern Lifestyles’ excess toxins and chemicals from the foods we eat, the air we breathe and the water we drink accumulates in the body causing general ill health over time.",
    "Globally, one in every ten people suffer with some type of skin, liver, bile duct or gall bladder, colon disorders involving a poor outlook.",
    "While we get our vehicles serviced regularly, we do not spare the same kind of time and effort, to get our physical body serviced. Instead of using it, we tend to abuse it pushing it to its limits. The body does not complain but throws up various illnesses or masks diseases like a ticking timebomb.",
    "During our programs, you have the opportunity to support and improve your organ function as naturally as possible.",
  ],
} as const;

const TCT = "https://thecuringtree.in/programmes/";

/** The four current programmes, word for word from thecuringtree.in/programmes. "Join In" opens each one's guidelines page there. */
export const HW_PROGRAMMES = [
  { name: "DIA-Beat / SPINE Reset", tag: "14 Days | Metabolic Reset", text: "Restores cellular alkalinity to weed out insulin resistance and reverse metabolic dysfunction.", img: "/images/health-wellness/tct-diabeat.webp", details: `${TCT}diabeat/`, join: `${TCT}diabeat/guidelines/` },
  { name: "Inflame-Ease", tag: "7 Days | Elevate Your Vitality", text: "A precision biological reset – transformation at the molecular level for individuals whose health has been silently – and systemically – compromised by chronic inflammation", img: "/images/health-wellness/tct-inflame-ease.webp", details: `${TCT}inflame-ease/`, join: `${TCT}inflame-ease/guidelines/` },
  { name: "Taming the Toxins", tag: "Reclaim Your Health.", text: "A premium 7-day Ayurvedic systemic intervention, purifying your source, not managing your symptoms.", img: "/images/health-wellness/tct-taming-toxins.webp", details: `${TCT}taming-the-toxins/`, join: `${TCT}taming-the-toxins/guidelines/` },
  { name: "New Life", tag: "3 Days | Pause the Busy. Purify the Source.", text: "An exclusive, short-term wellness program engineered for individuals who need a profound physical reset without a strain on their schedules.", img: "/images/health-wellness/tct-new-life.webp", details: `${TCT}new-life/`, join: `${TCT}new-life/guidelines/` },
] as const;



/** The four stages, word for word from thecuringtree.in */
export const HW_PHASES: readonly { name: string; lead?: string; paras: readonly string[] }[] = [
  {
    name: "Prepare.",
    paras: [
      "Your journey to renewal commences prior to day one. Through bespoke preparatory guidance and curated lifestyle adjustments, we ensure your internal ecosystem is flawlessly receptive to our signature programme protocols. By aligning your biology early, we unlock the full potential of your transformation and secure enduring, lifelong vitality.",
      "Every element is meticulously orchestrated to guarantee your comfort, safety, and ultimate success from the very first moment.",
    ],
  },
  {
    name: "Accelerate",
    lead: "Your inner biological alignment commands how well you live, how long you live, and the vibrancy you project to the world.",
    paras: [
      "Our signature programs are designed to deeply revitalize your internal ecosystem, helping your body naturally clear accumulated waste, toxins, and metabolic sluggishness. By restoring balance from the inside out, we provide a seamless, natural path to metabolic reset, sustainable weight loss, and radiant, long-term well-being.",
    ],
  },
  {
    name: "Transform",
    lead: "Your transformation at The Curing Tree is a definitive, step-by-step progression.",
    paras: [
      "At The Curing Tree, your biological evolution unfolds through a series of precision milestones. By masterfully optimizing your internal ecosystem, your trajectory marks continuous advancement toward an upgraded baseline of systemic vitality and a completely revitalized, luminous aesthetic.",
    ],
  },
  {
    name: "Maintain",
    lead: "The weeks following your cellular optimization offer a powerful window for lasting transformation.",
    paras: [
      "Because your system has been thoroughly reset, your mind and body are uniquely receptive to new, healthy habits—allowing you to implement long-term lifestyle changes with ease.",
      "The post-program \"high,\" radiant complexion, and vibrant energy can become your new normal. Many of our guests find they look and feel years younger, but the true secret to sustaining this youthfulness lies in integrating your new knowledge into daily life. Ultimately, leaving our retreat is not the end of a program; it is the beginning of an entirely revitalized life.",
    ],
  },
];

export const HW_CONTACT = { phone: "9491720099", email: "tct.tree@gmail.com", register: "REGISTER", extra: "Extra Services :" } as const;

/** The Curing Tree's own colours (thecuringtree.in): cream, peach, deep brown. Its gold is #84550f. */
export const HW_TONES = { cream: "#fdfbf8", peach: "#fdf0e1", brown: "#301003" } as const;
