/**
 * Every image slot on the site. `supplied: false` renders an atmospheric placeholder
 * (in dev it also shows the expected filename). When you drop a file into
 * /public/images/..., flip `supplied` to true. Prompts live in docs/IMAGE_PROMPTS.html.
 */
export type ImageSlot = {
  src: string;
  alt: string;
  width: number;
  height: number;
  transparent: boolean;
  /** "ai" = generate from prompt; "ashram" = must be a real photograph from the Ashram */
  source: "ai" | "ashram";
  supplied: boolean;
};

export const IMAGES = {
  // ── II · The Ashram
  masterPortrait: { src: "https://www.skvna.org/assets/site/images/1655914946.png", alt: "H.H. Sadguru Sri Sri Sri Sai Kumarji", width: 500, height: 500, transparent: false, source: "ashram", supplied: true },
  groveMorning: { src: "/images/nature/grove-morning.jpg", alt: "Morning light falling through an old sacred grove", width: 1536, height: 1024, transparent: false, source: "ai", supplied: true },
  ashramGate: { src: "/images/ashram/ashram-grounds.jpg", alt: "The grounds of Sai Geetha Ashram", width: 2400, height: 1600, transparent: false, source: "ashram", supplied: false },

  // ── III · Sync with Nature (deep parallax stack, back → front)
  // The previous background, kept to switch back: src "/images/nature/canopy-light.jpg", 1672 × 941
  natureBack: { src: "/images/nature/programmes-gold-leaves.webp", alt: "Gold line drawing of leaves, tree rings and ripples on deep green", width: 1536, height: 1024, transparent: false, source: "ai", supplied: true },
  natureBackMobile: { src: "/images/nature/programmes-gold-leaves-mobile.webp", alt: "Gold line drawing of leaves, tree rings and ripples on deep green", width: 841, height: 1870, transparent: false, source: "ai", supplied: true },
  natureMist: { src: "/images/nature/mist-layer.webp", alt: "", width: 2172, height: 724, transparent: true, source: "ai", supplied: true },
  natureRoots: { src: "/images/nature/aerial-roots.webp", alt: "", width: 1024, height: 1535, transparent: true, source: "ai", supplied: true },
  natureLeaves: { src: "/images/nature/peepal-branch.webp", alt: "", width: 1536, height: 1024, transparent: true, source: "ai", supplied: true },
  barkHand: { src: "/images/nature/hand-on-bark.jpg", alt: "A hand resting on the bark of an old tree", width: 1536, height: 1024, transparent: false, source: "ai", supplied: true },

  // ── V · Sacred Places (real photographs only)
  saiDarbar: { src: "/images/ashram/places/sai-darbar-yellow.webp", alt: "The idol of Sai Baba in yellow robes and garlands on a golden throne, with flowers laid before him", width: 960, height: 1280, transparent: false, source: "ashram", supplied: true },
  abhaya: { src: "/images/ashram/places/abhaya-murthula-kshetra-hq.jpg", alt: "Abhaya Murthula Kshetra", width: 1121, height: 1402, transparent: false, source: "ashram", supplied: true },
  garuda: { src: "/images/ashram/places/garuda-kshetra-hq.jpg", alt: "Garuda Kshetra", width: 1121, height: 1402, transparent: false, source: "ashram", supplied: true },
  navagrahaKund: { src: "/images/ashram/places/navagraha-shanti-kund-hq.jpg", alt: "Vasishta Navagraha Shanti Kund", width: 1121, height: 1402, transparent: false, source: "ashram", supplied: true },
  divineClock: { src: "/images/ashram/places/divine-clock-hq.jpg", alt: "The Divine Clock", width: 1121, height: 1402, transparent: false, source: "ashram", supplied: true },
  drishtiKund: { src: "/images/ashram/places/drishti-kund-havan.jpg", alt: "A hand making an offering into the fire of the round kund", width: 1111, height: 1416, transparent: false, source: "ashram", supplied: true },

  // ── VII · Utsava
  utsavaOffering: { src: "/images/our-master/padmarao-nagar-idol.jpg", alt: "Sadguruji making an offering before a garlanded idol of Sai Baba", width: 2160, height: 1195, transparent: false, source: "ashram", supplied: true },
  coconuts: { src: "/images/utsava/coconut-offering.jpg", alt: "Broken coconuts offered at a ritual", width: 1536, height: 1024, transparent: false, source: "ai", supplied: true },
  marigold: { src: "/images/utsava/marigold-strand.webp", alt: "", width: 1024, height: 1535, transparent: true, source: "ai", supplied: true },

  // ── VIII · Visit
  dusk: { src: "/images/nature/dusk-silhouette.jpg", alt: "Trees in silhouette at dusk", width: 1672, height: 941, transparent: false, source: "ai", supplied: true },

  // Recreated (text-free) from old-site subjects; see docs/IMAGE_PROMPTS.html.
  lotusDrops: { src: "/images/nature/lotus-drops.jpg", alt: "Water drops beading on a lotus leaf", width: 1536, height: 1024, transparent: false, source: "ai", supplied: true },
  banyanTrunk: { src: "/images/nature/banyan-trunk.jpg", alt: "An old banyan trunk wrapped in hanging roots", width: 1122, height: 1402, transparent: false, source: "ai", supplied: true },
  singleDrop: { src: "/images/nature/single-drop.jpg", alt: "A single drop of water resting on a leaf", width: 1499, height: 1049, transparent: false, source: "ai", supplied: true },
  lotusLeaves: { src: "/images/nature/lotus-leaves.jpg", alt: "Lotus leaves floating on a dark pond", width: 1536, height: 1024, transparent: false, source: "ai", supplied: true },
  nightFire: { src: "/images/fire/night-fire.jpg", alt: "A sacred fire burning at night under the moon", width: 1145, height: 1374, transparent: false, source: "ai", supplied: true },
  clayPot: { src: "/images/utsava/clay-pot-offering.jpg", alt: "A clay pot of fresh rice offered with a diya and coconut", width: 1145, height: 1374, transparent: false, source: "ai", supplied: true },
  // ── VI · Gatherings (one poster image per event, no text; prompts in docs/IMAGE_PROMPTS.html)
  evSatsang: { src: "/images/events/zoom-satsang.jpg", alt: "Devotees joined in satsang before a lit lamp and Sai Baba's picture", width: 1122, height: 1402, transparent: false, source: "ai", supplied: true },
  evSdny: { src: "/images/events/sarva-dosha.webp", alt: "Ghee poured into a sacred fire in a brick homa kunda, with offerings on banana leaves under tall trees", width: 1122, height: 1402, transparent: false, source: "ai", supplied: true },
  evNavaratri: { src: "/images/events/navaratri.webp", alt: "A hand offering a flower before a garlanded kalasha on red silk, with nine small lamps in an arc", width: 1122, height: 1402, transparent: false, source: "ai", supplied: true },
  evDhwani: { src: "/images/events/dhwani.jpg", alt: "A veena, bells and a child's hands among yellow flowers for Saraswathi Puja", width: 1122, height: 1402, transparent: false, source: "ai", supplied: true },
  evChetna: { src: "/images/events/chetna.jpg", alt: "A clay pot of rice cooking over a wood fire with banana leaves", width: 1122, height: 1402, transparent: false, source: "ai", supplied: true },
  evChetnaHome: { src: "/images/events/chetna-program.webp", alt: "Devotees seated under the Ashram trees cooking over small wood fires on leaves and brick stoves", width: 1400, height: 788, transparent: false, source: "ai", supplied: true },
  evPhBalance: { src: "/images/events/ph-balance.jpg", alt: "A person stretching on a mat under trees at sunrise", width: 1122, height: 1402, transparent: false, source: "ai", supplied: true },
  evShivaratri: { src: "/images/events/maha-shivaratri.webp", alt: "Milk poured over a stone Shiva Lingam with white flowers under a banyan tree at night, beside an oil lamp", width: 1122, height: 1402, transparent: false, source: "ai", supplied: true },
  evGuruPurnima: { src: "/images/events/guru-purnima.webp", alt: "An empty seat draped in white beneath a banyan tree, with padukas, petals, a lamp and fruits under a full moon", width: 1122, height: 1402, transparent: false, source: "ai", supplied: true },
  evKrishnashtami: { src: "/images/events/krishnashtami.webp", alt: "A garlanded cradle for baby Krishna with a pot of butter and sweets, ringed by brass lamps under banyan roots", width: 1122, height: 1402, transparent: false, source: "ai", supplied: true },
  evKartika: { src: "/images/events/kartika.webp", alt: "Lit diyas along stone steps, banyan roots and a lotus pond, with a garlanded Tulsi planter at twilight", width: 1122, height: 1402, transparent: false, source: "ai", supplied: true },
  // Real photographs of the Ashram's gatherings, for the cards on Home
  homeGuruPurnima: { src: "/images/events/real-guru-purnima.webp", alt: "Sadguruji walking through the garlanded hall among devotees on Guru Purnima", width: 1400, height: 934, transparent: false, source: "ashram", supplied: true },
  homeKartika: { src: "/images/events/real-kartika.webp", alt: "Rows of lit lamps laid out in patterns at night for Kartika", width: 1400, height: 788, transparent: false, source: "ashram", supplied: true },
  homeShivaratri: { src: "/images/events/real-maha-shivaratri.webp", alt: "A Shiva Lingam with Nandi before it, under the hanging roots of a lamp-lit banyan tree", width: 901, height: 1600, transparent: false, source: "ashram", supplied: true },
  realSaiAbhishekam: { src: "/images/events/real-sai-abhishekam.webp", alt: "Priests performing abhishekam before the garlanded idol of Sai Baba", width: 1400, height: 935, transparent: false, source: "ashram", supplied: true },
  realGuruHall: { src: "/images/events/real-guru-purnima-hall.webp", alt: "Sadguruji, garlanded, walking among devotees seated with lamps", width: 1280, height: 853, transparent: false, source: "ashram", supplied: true },
  homeSdny: { src: "/images/events/real-sarva-dosha.webp", alt: "Sadguruji holding up a coconut, with flowers behind him", width: 853, height: 1280, transparent: false, source: "ashram", supplied: true },
  // Real photographs of the Ashram's festivals, for the Utsava Tarangini collage
  realSdny: { src: "/images/sarva-dosha/hero.webp", alt: "The Maha Yajna under the great tree at the Ashram", width: 2000, height: 1133, transparent: false, source: "ashram", supplied: true },
  realGuru: { src: "/images/uttaradhikari/flower-path.jpg", alt: "Sadguruji walking a path of flowers among devotees", width: 704, height: 851, transparent: false, source: "ashram", supplied: true },
  realHomam: { src: "/images/uttaradhikari/havan.jpg", alt: "A devotee making an offering into the homa fire", width: 589, height: 851, transparent: false, source: "ashram", supplied: true },
  realBanyan: { src: "/images/sarva-dosha/banyan.webp", alt: "Worship among the hanging roots of the banyan tree", width: 1600, height: 907, transparent: false, source: "ashram", supplied: true },
} satisfies Record<string, ImageSlot>;

export type ImageKey = keyof typeof IMAGES;
