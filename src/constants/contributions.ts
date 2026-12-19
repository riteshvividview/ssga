/**
 * Contributions. The text of the causes is the Ashram's own, word for word
 * (saigeethaashram.org/donations-2, read 2026-12-19). Do not reword.
 */
export const CONTRIBUTIONS = {
  title: "Give a little change a lot.",
  taxNote: "Contributions are eligible for exemption under 80G of income tax.",
  phone: "9095383940",
} as const;

const DIR = "/images/contributions/";

export const CAUSES = [
  {
    id: "annadana-seva",
    name: "Annadana Seva",
    image: [`${DIR}annadana.webp`, "Food being served to a line of devotees at the Ashram"],
    text: [
      "“Annad bhavanti bhootani”. Sri Krishna in the Bhagvat Gita says ‘From food all beings are evolved’, Charity in the form of annadanam is a way to contribute to the life itself, things like clothes & shelter affect the quality of life, the absence of food can snatch life itself. You may contribute to SGA’s Annadana Seva performed every Thursday, the number of people fed will be depending upon your generous contribution made. Participate in this supreme & inimitable charity, win good karma & countless blessings.",
    ],
  },
  {
    id: "ayur-yogic-treatments",
    name: "Ayur Yogic Treatments",
    image: [`${DIR}ayur-yogic.webp`, "Sadguruji giving medicine to an elderly man"],
    text: [
      "SGA conducts free Ayurvedic treatments since 40 plus years ‘Ayur Yogic camps’ every Sunday for eyes related problems, knee pains, sinusitis, migraine, also conducts free health camps in rural areas & in the ashram itself on special occasions, distributes free medicine for Asthama related problems on Mrigasira Kartheek day which is proven to be beneficial in improving lung capacity & healing breathing problems. Donations made under this category will be utilised for the health care activities.",
    ],
  },
  {
    id: "gau-seva",
    name: "Gau Seva",
    image: [`${DIR}gau-seva.webp`, "A cow with her calf"],
    text: [
      "Indian Scriptures portray the cow to be gift of God, it is believed to have all the pilgrimages inside her & hence serving Cow is serving the Lord himself. You can extend your contribution either as ‘Gaudan’ or towards ‘Cow Feeding Program’.",
      "Note :Its not only important to donate a cow but also its calf & provide financial support to maintain the cow & calf, this donation is the highest form of donation which confers immense blessings of wealth, well-being and prosperity upon you and your successors.",
    ],
  },
  {
    id: "dhuni",
    name: "Dhuni",
    image: ["/images/ashram/places/navagraha-shanti-kund-hq.jpg", "The perpetual fire in its pavilion at the Ashram"],
    text: [
      "The manifestation of energy, the symbol of ‘chidagni’ or ‘Cosmic Energy’, of which the whole universe is made. it burns down the karmic afflictions of devotees, & heals miraculously by averting planetary afflictions that cause hindrances in one’s life and grants peace, health, wealth, harmony, prosperity and success.",
      "The ‘Dhuni’ kindled by Sadguruji through the rays of the Sun is perpetually burning at Sai Geetha Ashram since decades.",
      "Your contributions for the purchase of wood and pure ghee as your offerings to Dhuni is most welcome.",
      "May Sadguru Sai babaji blessings be on you & your family for ever.",
    ],
  },
  {
    id: "tct-sponsorship",
    name: "TCT sponsorship",
    image: ["/images/health-wellness/tct-spa.webp", "Oils, herbs and towels laid out among leaves"],
    text: [
      "“The process is calming, soothing & therapeutic experience for Body, Mind & Soul, it helped me to detoxify just not at physical level but mental & emotional levels, its simple, better, painless, & the most effective wellness program i have taken ever, i will make it a habit to come here every year!”",
      "This is what our participant’s say about the TCT Wellness programs & we are sure it resonates with you!",
      "Yes, then here is the opportunity to gift the joy of a wellness retreat to your loved ones, friends or anyone who needs it the most. So amaze them with a life time experience with “The Curing Tree” and you can now sponsor them for any of the wellness programmes at “The Curing Tree.”",
      "An indescribable and irreplaceable gift of wellness helps in restoring the health, you will gift them the most precious ‘Me-time’, you gift them the peaceful moments amidst the serene atmosphere of 500 plus divine trees you gift them their New being... and lets co create a life full of wellness",
    ],
  },
] as const;

/** Suggested amounts in rupees; any other amount can be typed. */
export const AMOUNTS = [500, 1000, 2500, 5000] as const;

/**
 * Online payment. Not connected yet: the form checks the details and then says so; nothing is sent
 * or stored. To connect PayU, add a server route that makes the payment hash (the merchant salt must
 * never reach the browser), set `endpoint` to it, and have it verify PayU's reply.
 * Until then `current` is the Ashram's working payment form on the old site.
 */
export const PAYMENT: { endpoint: string | null; current: string } = {
  endpoint: null,
  current: "https://saigeethaashram.org/register/puja-list",
};

export const CT_TONES = { cream: "#fdf8ee", sand: "#f3e8d5", earth: "#24110a" } as const;
