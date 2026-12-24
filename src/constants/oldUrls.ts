/**
 * Every address of the old saigeethaashram.org and where it lives now, so no link, bookmark or
 * search result is lost when the domain moves here. Found with SiteOne Crawler, the old sitemap and
 * the Web Archive (2026-12-20). Matching ignores capitals; each also covers "/index.html".
 */
const MOVED: Record<string, string> = {
  // main pages
  "/sync-with-nature-2": "/sync-with-nature",
  "/shwasa-dhyana-kriya-2": "/inner-balance",
  "/shwasadhyana-2": "/inner-balance/shwasa-dhyana-kriya",
  "/hamsamandala2": "/inner-balance/hamsa-mandala-kriya",
  "/health-and-wellness-2": "/health-and-wellness",
  "/newlife": "/health-and-wellness/new-life",
  "/taming-the-toxins": "/health-and-wellness/taming-the-toxins",
  "/ph-balance-program": "/health-and-wellness/ph-balance",
  "/ph-balance-2": "/health-and-wellness/ph-balance",
  "/extraservices": "/health-and-wellness/extra-services",
  "/plug-in-tree-bathing": "/vsk#plug-in",
  "/donations-2": "/contributions",
  "/calender": "/calendar",
  "/privacypolicy": "/privacy-policy",
  "/sample-page": "/",
  // guidelines
  "/guidelines-shwasadhyana": "/inner-balance/guidelines",
  "/guidelines-for-vsk": "/vsk/guidelines",
  "/guidelines-book-a-tree": "/plug-in/guidelines",
  "/guidelines-newlife": "/health-and-wellness/new-life/guidelines",
  "/guidelines-ttt": "/health-and-wellness/taming-the-toxins/guidelines",
  "/guidelines-ph": "/health-and-wellness/ph-balance/guidelines",
  // utsava
  "/sarvadosha": "/sarva-dosha",
  "/sdny": "/sarva-dosha",
  "/what": "/sarva-dosha/what",
  "/why": "/sarva-dosha/why",
  "/where": "/sarva-dosha/where",
  "/how": "/sarva-dosha/how",
  "/utsava-celebrations": "/utsava",
  "/chetna": "/festivals/chetana",
  "/dhwani": "/festivals/dhwani",
  "/hararatri": "/festivals/maha-shivaratri",
  "/rangpanchami": "/utsava/rang-panchami",
  // the old festival pages here, replaced by Utsava Tarangini
  "/utsava/chetna": "/festivals/chetana",
  "/utsava/dhwani": "/festivals/dhwani",
  "/utsava/hara-ratri": "/festivals/maha-shivaratri",
  "/navaratrinavashaktihomam": "/utsava/shakti-homam",
  // yoga
  "/yoga-teacher": "/yoga/teacher-training",
  "/yoga-teacher-2": "/yoga/teacher-training/certification",
  "/yoga-teacher-3": "/yoga/teacher-training/vsk-and-plug-in",
  "/curriculum": "/yoga/teacher-training/curriculum",
  "/letsplayyoga": "/yoga/lets-play-yoga",
  "/yoga-vacation": "/yoga/vacation",
  // registration
  "/register/newlife": "/register/new-life",
  "/register/newlife_01": "/register/new-life",
  "/register/taming_the_toxins": "/register/taming-the-toxins",
  "/register/taming_the_toxins_01": "/register/taming-the-toxins",
  "/register/ph": "/register/ph-balance",
  "/register/ph_01": "/register/ph-balance",
  "/register/plugin": "/register/plug-in",
  "/register/yoga": "/register/yoga-teacher-training",
  "/register/bhagawathgeetha": "/register/bhagavad-gita",
  "/register/rangpanchami": "/register/rang-panchami",
  "/register/nava-utsav-register": "/register/nava-utsav",
  "/register/puja-list": "/contributions",
  "/register/puja_list": "/contributions",
  "/register/sdny_puja_list": "/register/saptah-homam",
  "/register/sdny_puja_list_register": "/register/saptah-homam",
  "/register/sdny_puja_list_register/:id": "/register/saptah-homam",
  "/register/saptah_homam": "/register/saptah-homam",
  "/register/saptah_homam_register": "/register/saptah-homam",
  "/register/saptah_homam_register/:id": "/register/saptah-homam",
  "/register/vriskha_shwasa_kriya": "/vsk/guidelines",
  "/register/form": "/",
  "/register/multi_register": "/",
  // still older versions of the site (2014 to 2019) that other sites may link to
  "/celebrations": "/utsava",
  "/festivities": "/utsava",
  "/guru-pournima": "/festivals/guru-purnima",
  "/sdny-details": "/sarva-dosha",
  "/health-service": "/health-and-wellness",
  "/healing-touch": "/health-and-wellness",
  "/new-life": "/health-and-wellness/new-life",
  "/shwasa-dhyana": "/inner-balance/shwasa-dhyana-kriya",
  "/vriksha-shwasa": "/vsk",
  "/biography": "/our-master",
  "/ourdivinemaster": "/our-master",
  "/my-calendar": "/calendar",
  "/event-directory": "/calendar",
  "/photo-gallery": "/gallery",
  "/contact-us": "/contact",
  "/contact-2": "/contact",
};

export const OLD_REDIRECTS = [
  ...Object.entries(MOVED).flatMap(([from, to]) => (from.includes(":") ? [from] : [from, `${from}/index.html`]).map((source) => ({ source, destination: to, permanent: true }))),
  // these two programmes now live on The Curing Tree's own site
  { source: "/health-and-wellness/new-life", destination: "https://thecuringtree.in/programmes/new-life/", permanent: true },
  { source: "/health-and-wellness/taming-the-toxins", destination: "https://thecuringtree.in/programmes/taming-the-toxins/", permanent: true },
  // the register hub was removed; each form keeps its own page
  { source: "/register", destination: "/", permanent: true },
  // Plug-in is part of Vriksha Shwasa Kriya now
  { source: "/plug-in", destination: "/vsk#plug-in", permanent: true },
  { source: "/festivities/:path*", destination: "/utsava", permanent: true },
  // a spa theme's demonstration pages (shop, cart, "stone spa"), never the Ashram's
  { source: "/new-sg-wp-demo/:path*", destination: "/", permanent: true },
  { source: "/index.html", destination: "/", permanent: true },
  // pages that kept their address: /about-us/index.html and so on
  { source: "/:path*/index.html", destination: "/:path*", permanent: true },
];
