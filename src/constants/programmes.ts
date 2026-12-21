/** Everything one can take part in, for the "Programmes & Events" menu. Add new programmes and events here. */
export const PROGRAMMES: readonly { title: string; href: string; links: readonly (readonly [string, string])[] }[] = [
  {
    title: "Inner Balance",
    href: "/inner-balance",
    links: [
      ["Shwasa Dhyana Kriya", "/inner-balance/shwasa-dhyana-kriya"],
      ["Hamsa Mandala Kriya", "/inner-balance/hamsa-mandala-kriya"],
    ],
  },
  {
    title: "Sync with Nature",
    href: "/sync-with-nature",
    links: [
      ["Vriksha Shwasa Kriya", "/vsk"],
      ["Plug-in", "/plug-in"],
    ],
  },
  {
    title: "Yoga",
    href: "/yoga",
    links: [
      ["Teachers Training", "/yoga/teacher-training"],
      ["Lets Play Yoga", "/yoga/lets-play-yoga"],
      ["Yoga Vacation", "/yoga/vacation"],
    ],
  },
  {
    title: "Utsava Tarangini",
    href: "/festivals",
    links: [
      ["Chetana (Pongal)", "/festivals/chetana"],
      ["Dhwani (Vasanta Panchami)", "/festivals/dhwani"],
      ["Maha Shivaratri", "/festivals/maha-shivaratri"],
      ["Guru Purnima", "/festivals/guru-purnima"],
      ["Sri Krishnashtami", "/festivals/krishnashtami"],
      ["Navaratri", "/festivals/navaratri"],
      ["Kartika Mahotsavam", "/festivals/kartika-mahotsavam"],
    ],
  },
  {
    title: "Utsava",
    href: "/utsava",
    links: [
      ["Sarva Dosha Maha Yajna", "/sarva-dosha"],
      ["Rang Panchami", "/utsava/rang-panchami"],
      ["Shakti Homam", "/utsava/shakti-homam"],
    ],
  },
];
/** Under the groups: the dates and the forms. */
export const PROGRAMME_TOOLS = [
  ["Event Calendar", "/calendar"],
  ["Register", "/register"],
] as const;
