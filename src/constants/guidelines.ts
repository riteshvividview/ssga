/**
 * Guidelines of the programmes, word for word from the old pages (guidelines_newlife, _ttt, _ph,
 * _for_vsk, _book_a_tree; read 2026-12-20). Do not reword. Left out: programme dates without a year.
 * The rules written during the pandemic are kept apart, in `covid`.
 */
export const WELCOME_LEAD = "Maintaining a positive spiritual atmosphere requires the involvement and participation of all guests and staff. In this regard we request your cooperation in observing the following rules and guidelines.";

export const DETOX = {
  read: "Do read all the guidelines carefully before registering.",
  notice: "Keeping the present conditions in view / or any unforeseen events, or incase of minimum bookings we have no option but you may have to postpone / choose another tct program date. The enrolled participant will be notified via e-mail / WhatsApp.",
  before: "Pre-assessment of your suitability for detox is strongly recommended.",
  notEligible: [
    "Heart conditions (have stents, on high dose blood thinners...)",
    "Chronic Liver or Kidney diseases/ ailments",
    "On Steroid medication",
    "Epilepsy-fits",
    "Hernia",
    "Had Recent surgeries",
    "Physically and mentally challenged",
    "Pregnant and lactating women (also on menstrual cycle)",
  ],
  coordinator: "You can always reach out to our program coordinator first. Post clarification and if suitable, book the schedule upon confirmation to go-ahead for detox.",
  age: "We do not accept children under the age of 15 and adults over the age of 65 (but can check with the coordinator about your eligibility).",
  reports: "If in case your test results show high Bilirubin levels, high SGOT, SGPT, abnormal ECG or 2d echo, ulcers, any bleeding tendencies, and any other chronic abnormalities found during evaluation / post submission of medical reports, it will be addressed as required per the safety protocol of tct.",
  checkIn: ["3.30 P.M to 5.30 P.M", "Not allowed outside the mentioned window, but you can talk to the coordinator if travelling from other state or country."],
  checkOut: ["Post 6.00 P.M", "Not recommended prior to 6 p.m as treatment & consultations will be still in progress, so make your travel arrangements accordingly."],
  stay: [
    "Once checked in participants are advised not to leave the premises during the program.",
    "Outside food items are not allowed to the venue.",
    "Extra Spa services can be availed on prior booking – please contact your coordinator for the registration link.",
    "Laundry service is provided on extra charges.",
    "Adhere to the Dress code: No sleeveless tops & shorts.",
    "Avoid getting valuable items; management doesn’t own the responsibility for the loss of any items.",
    "Preferably do not plan attending weddings/social function/travel long distance immediately after the programme as your body is still in a state of aligning itself.",
    "If you do not adhere to the protocols laid out during your stay in the ashram you will be requested to leave the program midway.",
  ],
  carry: [
    "One passport size photograph and pan card copy for admission.",
    "Sufficient clothing, walking shoes/ slipper, bathroom slippers , basic toiletries , towels, and suitable clothing for the yoga sessions.",
    "All medicines that is a part of your daily routine.",
    "All important Medical/Test reports.",
    "If travelling please carry your health insurance card.",
  ],
  refund: [
    "We have a No-Refund policy",
    "Refund during mid of the program is not applicable.",
    "Participant may opt for any alternate batch in the current year, as announced by TCT.",
    "Participant may also opt to transfer the booking to an acquaintance, who wishes to participate in the program or can gift it to someone who needs a New Life!!!",
  ],
  covid: [
    "3 weeks prior to the 1st dose vaccination and 3 weeks post the 2nd dose vaccination only you are eligible for joining the detox program.",
    "Post vaccination if you have had any serious complications and if you are not vaccinated or planning to get the vaccination, call our programme coordinator before registration.",
    "A guest must get a negative COVID (RT PCR) test. The test must be done not more than 3 days (72 hours) before reaching the ashram.",
    "We advocate travelling via properly sanitised private cabs/any other transport.",
    "Guests will be checked for basic symptoms upon arrival, during check-in, and daily thereafter. The original COVID (RT PCR) test result along with your vaccinated certificate should be presented during check-in.",
    "There is no quarantine facility in the ashram, but the guidelines on hand sanitizing, use of masks and social distancing (SMS) can be followed for yourself.",
    "Guests are expected to wear a mask and carry hand sanitiser if they wish.",
    "The ashram reserves the right to ask guests not adhering to the safety protocols to leave the ashram.",
  ],
} as const;

/** The small differences between the three programmes. */
export const DETOX_PAGES = {
  "new-life": { name: "New Life", welcome: "We are delighted to welcome you to the “The Curing Tree” located at Sai Geetha Ashram!", extraNot: "Bleeding piles", extraRefund: "Prior registeration, make sure you contact our program co-ordinator and complete your preregistration. Money once paid is non refundable under any circumstances.", bg: "#fff3dc", ink: "#3d2410", accent: "#c2611a", image: "/images/health-wellness/new-life-dawn.webp" },
  "taming-the-toxins": { name: "Taming the Toxins", welcome: "We are delighted to welcome you to Sai Geetha Ashram!", bg: "#f6f0d2", ink: "#2c3310", accent: "#9a6a00", image: "/images/health-wellness/toxins-turmeric.webp" },
  "ph-balance": { name: "pH Balance", welcome: "We are delighted to welcome you to Sai Geetha Ashram!", bg: "#e4f1ee", ink: "#0f3136", accent: "#1c7a78", image: "/images/health-wellness/ph-lemon.webp" },
} as const;
export type DetoxId = keyof typeof DETOX_PAGES;

export const VSK_GUIDE = {
  ready: [
    "Register only if you are able to sit comfortably on the floor for meditative practices.",
    "Age group- above 18 . Must be physically mobile to take part in this programme.",
    "Let us know if you are a practicing meditator.",
    "If you are not a practising meditator do spend time on learning to sit in a meditative posture for atleast 15 to 20 minutes a day",
  ],
  mealsTitle: "Simple vegetarian meals will be served",
  meals: [["10 a.m", "Meal"], ["1 p.m", "Mid-break"], ["6 p.m", "Meal"]],
  carry: [
    "Must carry One passport size photograph and a copy of Adhaar Card/Pancard/Vaccination Certificate.",
    "Carry Sufficient clothing, walking shoes/ slipper, bathroom slippers , basic toiletries , extra towels and Suitable clothing for yoga sessions also.",
  ],
  know: [
    "Adhere to the Dress code: No sleeveless tops & shorts.",
    "Avoid getting valuable items; management doesn’t own the responsibility for the loss of any items.",
    "On arrival if you show any symptoms of illness you may be asked to leave.",
    "You can choose a single room or a twin sharing room.",
    "Refund or cancellation is not applicable, it will be used for Annadanam or other programs.",
    "Your contributions for the program may vary each year.",
  ],
} as const;

export const TREE_GUIDE = {
  carry: ["One passport size photograph and a xerox copy of Pan Card/Adhaar Card", "A small foldable mat", "Water bottle", "Cap / hat", "Suitable clothing and comfortable walking shoes"],
  know: [
    "Age group- above 18 . Must be physically mobile to take part in this programme.",
    "The schedule will be notified upon confirmation.(Note : Destination details & set of instructions will be shared prior to the trip with registered participants.",
    "Adhere to the Dress code: No sleeveless tops & shorts.",
    "Avoid getting valuable items; management doesn’t own the responsibility for the loss of any items.",
    "You can choose a single room or a twin sharing room",
    "Refund or cancellation is not applicable, it will be used for Annadanam or other programs",
    "Your contributions for the program may vary each year.",
  ],
} as const;

/** The old privacy page, word for word. */
export const PRIVACY = [
  {
    id: "privacy",
    title: "Privacy Policy",
    text: [
      "Protecting your privacy is important to Sai Geetha Ashram. The following policy provides information on how Sai Geetha Ashram collects, uses, and safeguards the personal information you provide on our website. This policy may change from time to time. Please re-read this policy periodically.",
      "When you browse the Sai Geetha Asrham’s website, you do so anonymously. We do not collect personal information. We also collect certain non-personally identifiable information automatically such as your internet service provider’s address, the web page you are redirected from, and a record of your activity on our site.",
      "Sai Geetha Ashram collects information about your computer and assigns you a ‘cookie’ when you visit our website. Cookies are unique numbers assigned by the Sai Geetha Ashram, which are transferred to a cookie file on your computer’s hard drive. Cookies enable the Sai Geetha Ashram’s systems to recognise you when you visit our website and make it easier for you to use our website.",
    ],
  },
  {
    id: "terms",
    title: "Terms & Conditions",
    text: [
      "Thank you for visiting www.saigeethaashram.org. By viewing this website, you agree to the terms and conditions specified at the bottom of the page. Sai Geetha Ashram may update the terms and conditions without prior notice. Please read them from time to time, as your continued use of the site means that you accept the changes. Upon acceptance of the terms and conditions, permission is granted for you to view material from this site. You may not modify, license, transfer or sell any information obtained from this website.",
      "The website www.saigeethaashram.org is for informational purposes only and its content is subject to change without notice. Inclusion of information regarding a product or service on this website does not imply endorsement of it by the Sai Geetha Ashram.",
      "Links to websites are provided solely for the convenience of users. Sai Geetha Ashram is not responsible for the contents of any Linked Site including, without limitation, any link contained in a Linked Site or any changes or updates to a Linked Site. Sai Geetha Ashram does not offer any guarantee in that regard and is not responsible for the information found through these links, nor does it endorse the sites and their contents.",
    ],
  },
  {
    id: "refund",
    title: "Refund/Cancellation Policy",
    text: [
      "Transactions that are successfully debited by the payment gateway but not confirmed back to Sai Geetha Ashram’s system are seemed to be failed transactions. All such transactions are eligible for refund post reconciliation. In such transactions, money (excluding Bank/Payment Gateway charges) is refunded in 20 working days.",
      "For inquiries on refunds, write to saigeethaashram@gmail.com",
    ],
  },
] as const;
