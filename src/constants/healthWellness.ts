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

export const HW_PROGRAMS = {
  pre: "Choose Your",
  title: "WELLNESS PROGRAM...",
  list: [
    { name: "New Life", tag: "A quick fix matching your busy schedule", days: 3, text: "stay @ TCT , Including Colon Cleansing, Fasting , jucing, Detox Ayurvedic supplements, alternative treatments.", cta: "Step-into-Newlife", img: "/images/health-wellness/new-life-juice.webp" },
    { name: "Taming the Toxins", tag: null, days: 7, text: "7 days deep cellular level cleansing program designed on the guidelines of Panchakarma & Panchabhuta effectively promoting tridosha balance, liver, kidney, lung, skin, blood, gut and colon detoxification.", cta: "Tame your Toxins", img: "/images/health-wellness/toxins-turmeric.webp" },
    { name: "pH Balance", tag: null, days: 14, text: "14 days deep cellular level cleansing program designed on the principles of Naturotherapy and an integrated approach, effectively promoting body’s Acid-Alkaline balance to weed out the root cause of hormonal imbalance, stubborn weight, organ degeneration and dysfunction.", cta: "Balance pH", img: "/images/health-wellness/ph-lemon.webp" },
    { name: "Reverse Diabetes", tag: "Diabetes De-coded.", days: 21, text: "21 days deep cellular level cleansing program designed to defeat type 2 diabetes naturally with a healthy lifestyle. Live a drug free, pain free, healthy life.", cta: "Coming Soon....", img: "/images/health-wellness/diabetes-mint.webp" },
  ],
} as const;

export const HW_HOW = {
  title: "How our cleanse programs work?",
  paras: [
    "Our programs entail, Gut cleanse to purge off all the liver fats, cholesterol deposits, gallstones, poisons, drug residues, and toxic waste it has stored through the years.",
    "The state of your gut has a huge bearing upon how well you live, how long you will live and how you will look and feel!",
    "All our programs offer the most natural and efficient way to read just your metabolic balance, which generates weight loss, body realignment, general fitness and wellbeing, while cleansing your body.",
  ],
} as const;

export const HW_BENEFITS = {
  title: "Benefits to the body",
  list: [
    "Cleansing and giving the gut time and space to heal and repair. (Gut dysbiosis (imbalance of gut microbiome) is one of the leading cause of IBS, IBD, Leaky gut – triggering autoimmune diseases, skin issues – acne, eczema, liver & heart ailments…)",
    "Anti-ageing: fasting seems to be effective in reducing the damaging force of free radicals, such as reactive oxygen species.",
    "Fasting also provides a boost to the immune system.",
    "Puts a check to degenerative disorders.",
    "Great for blood pressure & blood sugar regulation, it helps decrease insulin and improve insulin sensitivity.",
    "Aids in your way out off lifestyle/metabolic disorders.",
    "Emotional and spiritual wellbeing.",
  ],
} as const;

export const HW_PHASES = [
  { name: "PREPARE", paras: ["Prior to your coming to the program we pave way to optimize your cleansing process by getting you started on a prior preparatory kit accompanying necessary dietary and lifestyle changes."] },
  { name: "ACCELERATE", paras: HW_HOW.paras, benefits: true },
  {
    name: "TRANSFORM",
    paras: [
      "We take care that you know exactly how to continue the post cleanse process after leaving the detox retreat. It is very important that you follow the dietary recommendations we give you once you get home. We give you the post-detox dietary advice in advance so that you can can stock up with the right foods for your return!",
      "First time fasters often worry that they will go to the opposite extreme after a cleanse i.e. re-toxing as quickly as they have de-toxed and maybe even on the return flight home! However, in our experience, not only does your body get rid of unwanted waste and toxic matter during the program, you also let go of old addictions and tastes. That cup of espresso or the bar of chocolate may not taste as good after a cleanse, simply because your body is more in tune with its natural desires, rather than being a slave to an addiction!",
    ],
  },
  {
    name: "MAINTAIN",
    paras: [
      "The weeks and even months following a Detox are an excellent opportunity to carry through long-desired lifestyle and dietary changes – without nearly so much rebellion from the body and mind. The post-fast ‘high’, the increase in vitality with a more youthful exuberance (people often comment that they look a good 5-10 yrs younger!) can last, but it is much more likely to last if you continue with all that you have learned about nutrition and healthy lifestyle during your detox program.",
      "The post detox phase is really the beginning of a new life for many of our guests and you too can continue to benefit from the detox long after you have returned home!",
    ],
  },
] as const;

export const HW_CONTACT = { phone: "9491720099", email: "tct.tree@gmail.com", register: "REGISTER", extra: "Extra Services :" } as const;

/** Morning light: the brightest page on the site. */
export const HW_TONES = { leaf: "#f4f1e4", sap: "#e6ecd9", grove: "#1d3a2a" } as const;
