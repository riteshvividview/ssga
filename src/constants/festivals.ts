/**
 * Utsava Tarangini: the year of festivals at Sai Geetha Ashram. Text word for word from the
 * client's "website content.docx" (received 2026-12-21), with only spelling corrected.
 * Sarva Dosha Nivarana Mahayajnam has its own pages at /sarva-dosha.
 */
import type { ImageKey } from "@/constants/images";

export type Verse = { sanskrit: string; source?: string; meaning?: string };
export type Rite = { name: string; text: string };

export type FestivalPage = {
  slug: string;
  name: string;
  tagline?: string;
  image: ImageKey;
  /** Page colours: background, deep tone and accent */
  tone: { bg: string; deep: string; accent: string };
  significanceTitle?: string;
  significance: string[];
  verse: Verse;
  afterVerse: string[];
  tradition: string[];
  /** A film of the celebration at the Ashram, shown beside the tradition (vertical, from the Ashram's reel) */
  film?: { src: string; poster: string; label: string };
  /** Photographs of the celebration at the Ashram */
  photos?: ImageKey[];
  rites?: Rite[];
  special?: { title: string; text: string[] };
  closing?: string;
};

export const TARANGINI = {
  title: "Utsava Tarangini",
  quote: "Every festival is an invitation to discover the wisdom of our traditions and awakens the divinity within",
  text: [
    "Every Festival carries a deeper spiritual significance, beautifully expressed through sacred rituals, Yajnas, devotional offerings, spiritual discourses and collective prayers. Rooted in the timeless wisdom of Sanatana Dharma, these celebrations invite us to understand the profound meaning behind our traditions, nurture devotion, strengthen our connection with nature and imbibe spiritual values in everyday life.",
    "Join us on a year-long journey of sacred celebrations, where every festival becomes an opportunity to discover, experience and evolve.",
  ],
} as const;

export const FESTIVAL_PAGES: readonly FestivalPage[] = [
  {
    slug: "chetana",
    film: { src: "/videos/chetana-pongal.mp4", poster: "/videos/chetana-pongal.jpg", label: "Pongal at Sai Geetha Ashram" },
    name: "Chetana (Pongal)",
    tagline: "A Celebration of Gratitude and Abundance",
    image: "evChetnaHome",
    tone: { bg: "#fbf3e4", deep: "#5a2e0e", accent: "#c7801c" },
    significance: [
      "Pongal, a vibrant harvest festival, marks the transit of the Sun into Makara Rashi, traditionally celebrated as the beginning of Uttarayana. It is a sacred occasion to express gratitude to Surya Bhagavan, Mother Earth, cattle and the forces of nature that nourish and sustain life. The preparation of Pongal using freshly harvested grains symbolises prosperity, abundance and divine blessings.",
    ],
    verse: { sanskrit: "आदित्यो वै प्राणः।", source: "Prashna Upanishad", meaning: "The Sun is indeed the life force." },
    afterVerse: [
      "Beyond the celebration of a bountiful harvest, the festival reminds us of the profound interdependence between humanity and nature. It encourages us to cultivate gratitude, generosity, harmonious living and reverence for all living beings.",
    ],
    tradition: [
      "At Sai Geetha Ashram, Pongal is celebrated in a unique and spiritually enriching manner amidst the serene surroundings of sacred trees. Numerous families gather together to prepare sweet pongal simultaneously on traditional firewood stoves beneath the trees, recreating the simplicity and charm of our age-old traditions.",
      "All the ingredients, cooking essentials and necessary arrangements are provided by the Ashram, enabling every family to wholeheartedly participate in the celebration. The freshly prepared Pongal is offered to Surya Bhagavan with devotion and gratitude and is then partaken of as sacred prasadam.",
      "This collective celebration not only preserves our rich cultural heritage but also strengthens family bonds, fosters a spirit of togetherness and deepens our connection with nature and the Divine.",
    ],
  },
  {
    slug: "dhwani",
    name: "Dhwani (Vasanta Panchami)",
    tagline: "Vasanta Panchami – Celebrating Knowledge, Wisdom and Creativity",
    image: "evDhwani",
    tone: { bg: "#fbf6dc", deep: "#3d3410", accent: "#c9a414" },
    significance: [
      "Vasanta Panchami marks the advent of spring and is dedicated to Goddess Saraswati, the embodiment of knowledge, wisdom, speech, music and the arts. Performing Aksharabhyasa, worshipping books and initiating children into education on this auspicious day signify the importance of knowledge in human life. The arrival of spring symbolises renewal, growth, creativity and new beginnings.",
    ],
    verse: {
      sanskrit: "सरस्वति नमस्तुभ्यं वरदे कामरूपिणि।\nविद्यारम्भं करिष्यामि सिद्धिर्भवतु मे सदा॥",
      meaning: "Salutations to Goddess Saraswati, the bestower of boons. As I embark upon my pursuit of knowledge, may I always be blessed with success.",
    },
    afterVerse: [
      "The festival reminds us that true knowledge extends beyond academic learning and encompasses wisdom, humility, purity of thought, clarity of speech and righteous conduct. It inspires individuals to pursue knowledge that illuminates the intellect and enriches life.",
    ],
    tradition: [
      "At Sai Geetha Ashram, Vasanta Panchami is celebrated in a spiritually enriching manner, beautifully integrating the worship of Goddess Saraswati with reverence for nature. On this auspicious occasion, devotees are provided with sacred Usiri (Indian gooseberry) plants by the Ashram, which they worship with devotion and reverence.",
      "Devotees collectively participate in the recitation of Saraswati Ashtottara Shatanamavali (the 108 sacred names of Goddess Saraswati) and Saraswati Stotram, invoking the Divine Mother's blessings for knowledge, wisdom, intellectual clarity and spiritual enlightenment.",
      "Following the worship, devotees take home the very Usiri plant they have worshipped, plant it in their homes and nurture it with care while offering daily worship. This sacred practice encourages devotees to carry the spiritual essence of the festival into their everyday lives, cultivating devotion, discipline and reverence for nature.",
      "This distinctive tradition brings together devotion, the pursuit of knowledge and environmental consciousness, transforming the celebration from a single-day observance into a continuous spiritual practice.",
    ],
    closing: "Where knowledge blossoms, wisdom flourishes and life finds its true purpose.",
  },
  {
    slug: "maha-shivaratri",
    photos: ["homeShivaratri", "realSaiAbhishekam"],
    name: "Maha Shivaratri",
    tagline: "The Sacred Night of Spiritual Awakening",
    image: "evShivaratri",
    tone: { bg: "#eef0f6", deep: "#0d1330", accent: "#6f7fb8" },
    significance: [
      "Maha Shivaratri is dedicated to Lord Shiva, the embodiment of supreme consciousness, detachment and spiritual transformation. According to sacred traditions, this night commemorates the manifestation of Shiva as the infinite Jyotirlinga and is also associated with the divine union of Shiva and Parvati. Fasting, Abhishekam, Jagarana, meditation and chanting are observed as means of directing the mind towards the Divine.",
    ],
    verse: { sanskrit: "त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम्।\nउर्वारुकमिव बन्धनान्मृत्योर्मुक्षीय मामृतात्॥" },
    afterVerse: [
      "The Mahamrityunjaya Mantra is a sacred prayer for liberation from the bondage of mortality. Maha Shivaratri inspires us to transcend ignorance, ego and worldly attachments, cultivate inner stillness and awaken the divine consciousness within.",
    ],
    tradition: [
      "At Sai Geetha Ashram, Maha Shivaratri is celebrated amidst the tranquil and spiritually vibrant surroundings of nature. Devotees perform Rudrabhishekam while immersing themselves in the sacred Vedic chanting of Namakam and Chamakam. They also participate in collective Nama Japa, invoking the divine grace of Lord Shiva and experiencing the spiritual essence of collective worship.",
      "A distinctive feature of the celebration at the Ashram is the opportunity to worship Shiva Lingas enshrined not within conventional temple structures but beneath the canopy of sacred trees, in the lap of Mother Nature. Worshipping Lord Shiva in such a natural setting offers devotees a profound experience of serenity, devotion and oneness with creation.",
      "The Ashram is also home to sacred Rudraksha trees, which, according to Puranic traditions, originated from the divine tears of Lord Shiva. Their presence further enriches the spiritual atmosphere, making the celebration a beautiful confluence of devotion, Vedic wisdom and reverence for nature.",
    ],
    closing: "Amidst the silence of nature and the resonance of sacred chants, discover the divine presence of Shiva within and around you.",
  },
  {
    slug: "guru-purnima",
    photos: ["homeGuruPurnima", "realGuruHall"],
    name: "Guru Purnima",
    tagline: "Honouring the Light That Dispels Ignorance",
    image: "evGuruPurnima",
    tone: { bg: "#fbf0e2", deep: "#4a1f07", accent: "#d0761c" },
    significance: [
      "Guru Purnima is celebrated on the full moon day of Ashadha Masa in honour of the sacred Guru-Shishya Parampara. Also known as Vyasa Purnima, it commemorates Maharshi Veda Vyasa, whose invaluable contribution in preserving and disseminating scriptural wisdom continues to guide humanity. On this auspicious occasion, disciples express their profound gratitude, devotion and reverence towards their Gurus.",
    ],
    verse: { sanskrit: "तद्विद्धि प्रणिपातेन परिप्रश्नेन सेवया।\nउपदेक्ष्यन्ति ते ज्ञानं ज्ञानिनस्तत्त्वदर्शिनः॥", source: "Bhagavad Gita" },
    afterVerse: [
      "Lord Krishna emphasises that spiritual knowledge is attained through humility, sincere enquiry and selfless service to enlightened teachers. Guru Purnima is an opportunity to reflect upon the invaluable guidance received from the Guru, renew our commitment to the Guru's teachings and transform our lives through their practical application.",
    ],
    tradition: [
      "At Sai Geetha Ashram, Guru Purnima is celebrated with profound devotion and reverence, upholding the timeless tradition of the Guru-Shishya Parampara. On this sacred occasion, Vyasa Puja is performed in honour of Maharshi Veda Vyasa, acknowledging his immeasurable contribution in the preservation and transmission of spiritual wisdom.",
      "Devotees offer their heartfelt reverence to Shirdi Sai Baba through Abhishekam and Archana, invoking His divine grace and blessings. The celebration also encompasses the worship of the entire Guru Parampara, expressing gratitude to the illustrious lineage of Gurus who have preserved and imparted sacred knowledge across generations, guiding humanity from ignorance towards enlightenment.",
      "The celebration serves as a reminder that true Guru Bhakti extends beyond ritualistic worship and finds its highest expression in imbibing the Guru's teachings, practising righteous conduct and rendering selfless service. It is an occasion to strengthen the sacred bond between the Guru and the disciple and reaffirm one's commitment to the path of spiritual evolution.",
    ],
    closing: "The greatest offering to the Guru is a life transformed by the Guru's teachings.",
  },
  {
    slug: "krishnashtami",
    name: "Sri Krishnashtami",
    tagline: "The Divine Manifestation of Dharma",
    image: "evKrishnashtami",
    tone: { bg: "#eef3f6", deep: "#0e2a3d", accent: "#2f86a8" },
    significance: [
      "Sri Krishnashtami, also known as Janmashtami, celebrates the divine birth of Lord Sri Krishna, who incarnated to protect Dharma and guide humanity towards righteousness. His life, from the enchanting childhood pastimes of Vrindavan to the profound teachings of the Bhagavad Gita, reveals the essence of devotion, selfless action, divine love and spiritual wisdom.",
    ],
    verse: { sanskrit: "परित्राणाय साधूनां विनाशाय च दुष्कृताम्।\nधर्मसंस्थापनार्थाय सम्भवामि युगे युगे॥", source: "Bhagavad Gita, 4.8" },
    afterVerse: [
      "Lord Krishna declares that He manifests in every age to protect the righteous, destroy wickedness and re-establish Dharma. Krishnashtami reminds us to uphold righteousness even amidst adversity, perform our duties without attachment and cultivate unwavering devotion to the Divine.",
    ],
    tradition: [
      "At Sai Geetha Ashram, Sri Krishnashtami is celebrated with immense devotion, joy and spiritual fervour. A special highlight of the celebration is the offering of Chappan Bhog, an elaborate assortment of fifty-six delicacies presented to Lord Sri Krishna as an expression of unconditional love, devotion and gratitude.",
      "The Ashram resonates with melodious Krishna Bhajans and devotional songs as devotees collectively immerse themselves in the bliss of Nama Sankirtana. The celebration is further enriched by listening to the enchanting Krishna Leelas, which reveal profound spiritual truths through His divine pastimes, inspiring devotees to cultivate love, humility, surrender and unwavering faith.",
      "Beyond the festivities, the celebration provides an opportunity to reflect upon the timeless teachings of Lord Krishna and incorporate their essence into everyday life, transforming devotion into righteous action and spiritual understanding.",
    ],
    closing: "Let the sweetness of Krishna's Leelas fill the heart with devotion, and the wisdom of His teachings guide every step of life.",
  },
  {
    slug: "navaratri",
    name: "Navaratri",
    tagline: "Celebrating Divine Shakti and Inner Transformation",
    image: "evNavaratri",
    tone: { bg: "#fbeeee", deep: "#4a0b10", accent: "#c0262f" },
    significance: [
      "Navaratri is a sacred nine-night celebration dedicated to Adi Parashakti, the primordial divine energy that governs creation, sustenance and dissolution. The worship of Goddess Durga, Lakshmi and Saraswati represents the cultivation of strength, prosperity and wisdom. The victory of Goddess Durga over Mahishasura symbolises the triumph of Dharma over Adharma and divine consciousness over ignorance.",
    ],
    verse: {
      sanskrit: "या देवी सर्वभूतेषु शक्तिरूपेण संस्थिता।\nनमस्तस्यै नमस्तस्यै नमस्तस्यै नमो नमः॥",
      source: "Devi Mahatmyam, Chapter 5",
      meaning: "Salutations to the Divine Mother who resides in all beings in the form of energy.",
    },
    afterVerse: [
      "Navaratri encourages us to recognise the divine power within ourselves, overcome negative tendencies and cultivate courage, purity, compassion and spiritual awareness. These nine sacred days provide an opportunity for self-reflection, spiritual discipline and inner transformation.",
    ],
    tradition: [
      "At Sai Geetha Ashram, Navaratri is celebrated with immense devotion and spiritual splendour throughout the nine sacred days. Every morning, the Divine Mother is adorned with exquisite ornaments, beautiful attire and floral decorations in a distinctive Alankaram representing a particular manifestation of the Goddess. Special worship is offered to the respective form of the Divine Mother each day, enabling devotees to experience the glory and significance of Her diverse manifestations.",
      "Kumkum Archana is performed from morning until evening on all nine days, providing devotees with an opportunity to offer their heartfelt prayers and seek the blessings of the Divine Mother. The Ashram resonates with the sacred chanting of various Devi Stutis, creating an atmosphere of devotion, serenity and spiritual vibrancy.",
      "The evenings are enriched by discourses on the Devi Bhagavatam, through which devotees explore the divine manifestations, glory and profound spiritual teachings associated with Adi Parashakti.",
    ],
    special: {
      title: "Kushmanda Puja – A Sacred Offering",
      text: [
        "A distinctive highlight of the Navaratri celebrations at Sai Geetha Ashram is the sacred Kushmanda Puja.",
        "Goddess Kushmanda is one of the nine manifestations of Goddess Durga. The name Kushmanda is traditionally interpreted as a combination of three words — Ku, meaning little; Ushma, meaning warmth or energy; and Anda, meaning the cosmic egg — signifying the divine creative energy from which the universe emerged.",
        "According to traditional accounts associated with Kushmanda Bali, after vanquishing the demon Mahishasura, Goddess Durga manifested in an intensely fierce form. The Devatas offered sacred hymns and performed various rituals to pacify Her. Eventually, they offered Kushmanda (pumpkin) as Bali Pradanam, upon accepting which the Divine Mother assumed a benevolent, boon-bestowing form and blessed everyone with Her compassionate gaze.",
        "On the auspicious occasion, devotees at the Ashram participate in this sacred offering to Goddess Mahishasura Mardini. It is traditionally believed that offering Kushmanda with devotion helps devotees overcome external obstacles and conquer the six inner enemies, collectively known as Arishadvargas, while seeking the Divine Mother's blessings for peace, prosperity and spiritual progress.",
        "This sacred ritual symbolises the surrender of one's ego and negative tendencies at the lotus feet of the Divine Mother, making Navaratri not merely a celebration of Her victory over evil but also a journey towards conquering the negativities within ourselves.",
      ],
    },
    closing: "The true victory of Navaratri lies not merely in celebrating the destruction of external evil, but in conquering the inner enemies and awakening the divine Shakti within.",
  },
  {
    slug: "kartika-mahotsavam",
    photos: ["homeKartika"],
    name: "Kartika Mahotsavam",
    tagline: "Celebrating Devotion, Divine Illumination and Harmony with Nature",
    image: "evKartika",
    tone: { bg: "#f1f5ea", deep: "#1c2e12", accent: "#c98a1d" },
    significanceTitle: "Significance of Kartika Masa",
    significance: [],
    verse: {
      sanskrit: "न कार्तिकसमो मासो न देवः केशवात्परः।\nन च वेदसमं शास्त्रं न तीर्थं गङ्गया समम्॥",
      meaning: "There is no month equal to Kartika, no deity superior to Keshava, no scripture equal to the Vedas and no sacred pilgrimage place equal to the Ganga.",
    },
    afterVerse: [
      "Kartika Masa, the auspicious month following Deepavali, is dedicated to devotion, spiritual discipline and self-purification. Puja, japa, meditation and meritorious deeds performed during this month are traditionally believed to alleviate karmic afflictions and bestow blessings of good health, progeny, marital harmony and prosperity.",
    ],
    tradition: ["At Sai Geetha Ashram, Kartika Mahotsavam is celebrated amidst sacred trees, beautifully integrating spiritual traditions with reverence for Mother Nature."],
    rites: [
      { name: "Usiri–Tulsi Kalyanam", text: "The divine wedding of Usiri and Tulsi is performed with devotion, invoking blessings of peace, prosperity and auspiciousness." },
      { name: "Samuhika Satyanarayana Vratam", text: "On Kartika Purnima, devotees collectively perform the Vratam beneath sacred trees such as Dhatri, Rudraksha, Kadamba, Kalpa, Shami and Krishna Marri, traditionally revered for alleviating afflictions and fulfilling noble desires." },
      { name: "Vanabhojanam", text: "Food is reverentially offered to sacred trees and collectively partaken of as prasadam, fostering togetherness and gratitude towards nature." },
      { name: "Kartika Deepotsavam", text: "On Kartika Purnima, countless oil lamps illuminate the entire Ashram with divine splendour, symbolising the dispelling of ignorance, purification of the mind and awakening of divine consciousness." },
    ],
    closing: "Let the sacred flame of Kartika illuminate our hearts and inspire a life of harmony, gratitude and righteousness.",
  },
];

export const festival = (slug: string) => FESTIVAL_PAGES.find((f) => f.slug === slug);
