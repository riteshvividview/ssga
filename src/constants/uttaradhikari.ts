/**
 * Text of the Ashram's own Uttaradhikari page, word for word (including its spelling).
 * Do not reword. Source: https://saigeethaashram.org/uttaradhikari/
 */
export const GURU_PARENT = [
  "It is the rare and unique indeed to have a GURU who himself is a parent.",
  "The greatness and significance of daughter/disciple relationship with the GURU is beyond description.",
] as const;

export const GARDENER = [
  "Myriads of colorful flowers bloom in full splendor.",
  "But the gardener chooses only that splendid flower which is beautiful, vibrant with its fragrance reaching far and wide.",
  "He places that tender flower on the divine altar and that crowning glory is MA SRIKEERTHI.",
] as const;

export const VOICE = {
  song: "Since Srikeerthi is a great seeker, a melodious singer and with her soulful bhajans, She intoxicates the minds of the assembled crowd with Bhakti rasa.",
  word: "She is versatile writer and an eloquent speaker her first public lecture on the topic What is Bhakti? was at the age of 9.",
  mother: "She is very enterprising, an able administrator, a dynamic leader and above all, a loving and caring mother to all.",
  virtues: ["Born to a great soul, virtues like", "love, forgiveness, tolerance, fortitude, courage, humility, reverence", "are naturally inherent to her."],
  ashram: "With her strenuous efforts and zeal, the development of the ashram is commendable.",
} as const;

export const CEREMONY = {
  date: "31.01.2010",
  day: "Sunday was the occasion of her endorsement as the Uttaradhikari. Sai Geetha Ashram wore a festive look.",
  carpet:
    "The havan kund was decorated very beautifully. A red carpet was laid on the path leading to the Dais from the havan kund and was decorated with colourful flowers and festoons. All arrangements were made as per the scriptures.",
  homam:
    "First and foremost, the Sri Ganesha Homam was performed amidst the chanting of Vedic hymns, in the divine presence of Sadguruji. Later MA SRIKEERTHI was given a ceremonial bath with the sacred water consecrated by the Vedic pundits followed by Paada Puja to her Divine Parents.",
  blessed: "Lo! What a blessed soul she is to be born as the daughter of such a great Guru- H.H.Sadguru Sri Sri Sri Sai Kumarji.",
  dais: "After all this, Sadguruji. Guru Mata and Srikeerthi were escorted on to the dais. The auspicious moment had arrived.",
} as const;

export const SHOWER = {
  pouring:
    "While the air was reverberating with the Vedic hymns and the sound of the nadaswaram, the pinnacle of the event was outpouring of the colourful flowers and petals over MA SRIKEERTHI while she bejwelled the Uttaradhikari peetham.",
  delight:
    "The entire festivity went on splendidly right in the divine presence of Sadguruji and the delight of every one witnessing the spectacular scene has no confines. It was like a celestial event and the entire gathering of devotees were so overwhelmed that they kept on clapping.",
  thrice: "Meanwhile the pundit announced thrice the name of SRIKEERTHIJI as a mark of christening the Uttaradhikari.",
  name: "SRIKEERTHIJI",
  garlands:
    "Later, devotees greeted her with garlands and fruits expressing their tremendous joy and pleasure. In this way the anointing ceremony of adorning the Uttaradhikari Peetham ended on a grand note.",
} as const;

export const KRIYAS = {
  boon: "The Vriksha Shwasa Kriya, Plug-in, Shwasa Dhyana Kriya, Hamsa Mandala Kriya classes brought into limelight by MA SRIKEERTHI is a boon to many people to protect themselves from many an ailment and empower their inherent energy.",
  classes:
    "The meditation classes undertaken by her is stupendous. In the initial stages of meditation, when aspirants face some hurdles, they become perplexed and remain confused, not knowing how to overcome them. For such aspirants, she shows them simple methods to overcome and brings to light the power of positive energy and encourages them in their sadhana.",
  path: "In this way, she shows the path to be happy and courageous amidst all the vicissitudes of life.",
  saptah: "She has successfully implemented the Sri Sai Saptah Utsavam during the auspicious Guru Poornima festival.",
} as const;

export const CURING = {
  lead: "Being an Ayurvedic doctor under the guidance of Sadguruji The Curing Tree was established that offers",
  programmes: [
    ["New Life", "– 3 day Program,"],
    ["Taming the toxins", "– 7 day Program,"],
    ["pH Balance", "– 7 day Program,"],
  ],
  rest: "where patients with ailments or need to rejuvenate get admitted here for relief. Many come to get rejuvenated or just find an answer to their ailments. A dedicated team works round the clock to ensure the best for the patients.",
  school: "As a educationist she is personally involved in Sunflower Vedic School implementing value based education.",
} as const;

export const FOOTSTEPS = {
  beacon:
    "With the blessings of Shiridi Sai Baba, MA SRIKEERTHI is shouldering the responsibility with great commitment and dedication and is a beacon light, standing as a ray of hope in their wearied lives.",
  steps: "Walking in the footsteps of Sadguruji, she has undertaken all his projects and is on the path of completing them successfully.",
} as const;

/** Page colours: jasmine, kumkum, turmeric, morning sky, the dark of the temple door. */
export const UTTARA_TONES = { jasmine: "#FFF9EE", kumkum: "#56090F", turmeric: "#F6D68F", sky: "#DDEBE9", door: "#0C0604" } as const;

/**
 * Pictures still to be made (prompts: uttaradhikaripageimgprompts.html). Save a file with the
 * given name in public/images/uttaradhikari/ and the page shows it; it is complete without them.
 */
export const UTTARA_SLOTS = {
  kriya: { file: "hands-on-tree.jpg", alt: "Two open palms resting on the bark of an old tree" },
  herbs: { file: "ayurvedic-herbs.jpg", alt: "Fresh ayurvedic herbs and a brass mortar on stone" },
  school: { file: "school-under-tree.jpg", alt: "Wooden slates and sunflowers on a mat under a tree" },
} as const;
export type UttaraSlot = keyof typeof UTTARA_SLOTS;
export type UttaraPhotos = Partial<Record<UttaraSlot, true>>;
