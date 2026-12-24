/**
 * Yoga at the Ashram. Text word for word from the old pages (saigeethaashram.org/yoga, /yoga-teacher,
 * /yoga-teacher-2, /yoga-teacher-3, /curriculum, /letsplayyoga, /yoga-vacation; read 2026-12-20).
 * Do not reword. The old page's 2022 course dates are left out.
 */
export const YOGA_CONTACT = { phone: "9095777879", email: "sgalife.info@gmail.com" } as const;
export const YOGA_DIR = "/images/yoga/";
export const YOGA_ROUTES = {
  hub: "/yoga",
  teacher: "/yoga/teacher-training",
  certification: "/yoga/teacher-training/certification",
  curriculum: "/yoga/teacher-training/curriculum",
  attraction: "/yoga/teacher-training/vsk-and-plug-in",
  kids: "/yoga/lets-play-yoga",
  vacation: "/yoga/vacation",
  register: "/register/yoga-teacher-training",
} as const;

export const YOGA = {
  title: ["Travel through the", "Ancient Science of Wellness"],
  sub: "Experience of Yoga",
  text: "The word 'Yoga' is derived from the Sanskrit root 'Yuj', meaning 'to join' or 'to yoke' or 'to unite'. As per Yogic scriptures the practice of Yoga leads to the union of individual consciousness with that of the Universal Consciousness, indicating a perfect harmony between the mind and body, Man & Nature.",
  choose: "Choose Your Classes and Start Your Training",
  classes: [
    { name: "200HRS YOGA", text: "4 Week Residential Yoga Teachers Training Program @ Sai Geetha Ashram", href: YOGA_ROUTES.teacher, image: `${YOGA_DIR}grove-practice-4.webp`, alt: "Practice in white under the trees of the Ashram" },
    { name: "Lets PLAY YOGA", text: "Play....Move....Meditate...with the 7 Days Yoga camp @ Sai Geetha Ashram", href: YOGA_ROUTES.kids, image: `${YOGA_DIR}kids-headstand.webp`, alt: "Children stretching their arms up at the Ashram’s yoga camp" },
    { name: "YOGA VACATION", text: "Recharge and Rejuvenate with the 7 Days Yoga camp @ Sai Geetha Ashram", href: YOGA_ROUTES.vacation, image: `${YOGA_DIR}meditation-deck.webp`, alt: "A hand resting on a knee in meditation beside the water" },
  ],
} as const;

export const TEACHER = {
  name: "Yoga Teachers Training Program",
  lead: "A Traditional ancient Yoga teachers training Program (YTTP).",
  sub: "4 Week Residential Yoga Teachers Training Program at SGA",
  text: "An opportunity to receive the teacher training based on traditional gurukula system . Deepen your connection & Open yourself to profound inner transformation. Curriculum is devised in the way that offers a deep understanding of ancient traditional yoga & Indian scriptures along with the unparalleled opportunity of learning unique technique of syncing with Nature through trees ‘Vriksha Shwasa Kriya’ Introduced by Sri Sadguru Sai Kumarji the founder of SGA .",
  after: "Post completion , participants will receive the certificate recognized worldwide .",
  embark: { title: "Embark on your journey of inner exploration", text: "Take a decision , make a difference , get trained with us , explore the below links for more details on what YTTP @ SGA offers & it’s benefits ." },
  paths: [
    { name: "Get Certified in Yoga", text: ["Come & immerse in yogic lifestyle, get established through firm discipline that promotes physical, mental, emotional & spiritual growth ,", "A 200 hours YTTP course awaits you."], link: "Explore YTTP", href: YOGA_ROUTES.certification },
    { name: "Curriculum", text: ["Goal of YTTP is to enable an individual to impart the yoga experience to anyone with the ease, perfection & personal discipline."], link: "Explore Curriculum", href: YOGA_ROUTES.curriculum },
    { name: "Added Attraction", text: ["Synch with nature through Trees – SGA’s VSK & Plug In programs offer you the tools to connect with nature & heal thyself."], link: "Explore attraction", href: YOGA_ROUTES.attraction },
  ],
  people: [
    { name: "Sadguru Sai Kumarji", role: "Our Master", text: "An epitome of love & service , the founder of unique Kriya technique of syncing with nature through trees the ‘Vriksha Swasa Kriya’.", image: "/images/our-master/sadguruji-among-leaves.jpg", link: ["Know more", "/our-master"] },
    { name: "Srikeerthi Ma", role: "Direct Disciple of Sadguru Sai Kumarji", text: "Conducts various meditation workshops & Health oriented holistic wellness programs at SGA.", image: `${YOGA_DIR}srikeerthi-ma.webp`, link: ["Know more", "/uttaradhikari"] },
    { name: "Srinivas Pulluri", role: "Yoga Teacher", text: "Student of Pujya Swami Dayananda Saraswati is traditional yoga teacher & dedicated his life in teaching yoga round the globe since 20 years.", image: `${YOGA_DIR}srinivas-pulluri.webp`, link: ["Know more", "https://www.yogaalliance.org/TeacherPublicProfile?tid=182867"] },
  ],
} as const;

export const CERTIFICATION = {
  title: "Get Certified in Yoga",
  eligibility: ["Sincere Desire for learning & sharing", "Able to sit on floor for all the sessions", "Above 18 years of age"],
  intended: "The course is intended not only for those who begin teaching , but also for current yoga instructors , beginners & experienced yoga practitioners who are willing to equip with Yoga Alliance certificate.",
  benefits: [
    "Priceless knowledge from the hands of experienced faculty",
    "Preparation for the ‘Yoga Certification Board’s Yoga Exam ‘,launched by the ministry of AYUSH , government of India.",
    "Communication with like-minded people & new friends.",
    "Post completion of the program participants will receive the internationally recognized certificate through ‘Threesandhya Yogalaya’ which is recognized by the worldwide Yoga Alliance for the 200 hours standard for Registered Yoga Schools (RYS)completion",
  ],
  day: [
    ["05.15 AM", "Shubodayam (wake up)"],
    ["06.00 AM to 07.30 AM", "VSK & Meditation / silent walk"],
    ["07.30 AM", "Tea"],
    ["08.00 AM to 10.00 AM", "Breathing excersises, Surya-namaskar, Asanas, Pranayama & kriyas (Jala neti, Sutra neti & Vaman douthi) once in a week. (main focus is on training)."],
    ["10.15 AM", "Brunch"],
    ["10.45 AM to 11.45 AM", "Seva (Service)"],
    ["12.00 PM to 12.45 PM", "Chanting / Adjustments & Alignments"],
    ["1.00 PM to 1.45 PM", "Yoga nidra"],
    ["1.45 PM", "Tea Break"],
    ["2.15 PM to 3.30 PM", "Main Lecture"],
    ["4.00 PM to 6.00 PM", "Breathing excercises,Surya-namaskar, Asanas & Pranayama. (main focus is on practice)"],
    ["6.15 PM to 6.45 PM", "Dinner"],
    ["7.30 PM to 8.30 PM", "Satsang / Video show / Talent show"],
    ["9.00 PM", "Shuba-ratri (lights off)"],
  ],
  guidelinesLead: "Our Ashram provides a peaceful environment for spiritual pursuit. To maintain a positive atmosphere, participants are requested to observe the following guidelines.",
  guidelines: [
    "Participants are expected to respect the sanctity of the Ashram",
    "Participants should be punctual and maintain 100% attendance during the course duration",
    "Photography/Videography during the sessions is subject to Instructor’s permission",
    "Use of electronic devices/mobiles limited to designated areas and duration",
    "Participants are expected to adhere to the stipulated Dress code",
    "Participants are expected to maintain a calm demeanor in the Ashram",
    "Consumption of Alcohol, Tobacco and Non-Vegetarian foods are prohibited",
    "Participants are expected to observe celibacy",
    "Participants are expected to be cordial, respectful and emphatic towards one another",
  ],
  duties: [
    "Daily homework on the topic of the main lecture.",
    "Work-sheets on four Aasanas assigned by the teacher.",
    "Report submission and presentation (topics will be assigned by the teacher).",
    "Daily 60 minutes Seva (service), as a part of inculcating Karmayoga attitude.",
    "Attending all the sessions are compulsory.",
    "Try Scoring minimum 75% of marks in written as well as in practical exams.",
  ],
  notes: [
    ["Dress Code", "Loose fitting and comfortable clothing of breathable material, that covers the legs and shoulders."],
    ["Weather in June/July", "Hyderabad experiences medium to heavy rains and strong winds during these months that constitute the monsoon season in the city. Due to rains, the humidity level in the city rises and the temperature can vary from 27 to 24 degree Celsius. However, evenings are pleasant with cool breeze."],
    ["Weather in November/December", "The winter season in Hyderabad begins from the month of November and continues till February. The average temperature during this time period ranges from 24 to 12 degree Celsius."],
  ],
} as const;

export const CURRICULUM: readonly { name: string; intro?: string; list: readonly string[]; image: string; alt: string }[] = [
  { name: "Hatha Yoga", list: ["Sync Body & Mind with the breathe.", "From control over the body to control over the mind Meditation.", "The twelve basic postures in depth.", "Precise & detailed correction.", "Prolonged holding of the Asanas.", "Deeper understanding of Hatha Yoga."], image: `${YOGA_DIR}asana.webp`, alt: "A seated posture with the arms raised" },
  { name: "Meditation & VSK", intro: "VrikshaSwasa Kriya – A technique of synching with Nature through Trees – technique reintroduced by Sadguru ji will be taught during this course followed by meditation session", list: ["What is VSK", "Guide to VSK", "Practical demonstration on Aura changes post practice of VSK using scientific devices", "Guided Meditation classes", "Effects of & experience in Meditation"], image: `${YOGA_DIR}grove-practice-3.webp`, alt: "Sadguruji guiding hundreds of seekers in the grove" },
  { name: "Teaching Practice", list: ["How to teach the postures and breathing exercises to beginners and intermediate students", "Setting up of a proper environment for class", "General pointers on teaching a class", "Beginners course", "Advanced postures", "Yoga for children", "Yoga for older citizens", "Yoga for pregnancy", "Relaxation", "Detailed correction workshops"], image: `${YOGA_DIR}teaching.webp`, alt: "A teacher correcting a student’s triangle posture" },
  { name: "Chantings (Bhakti Yoga)", intro: "Indulge into delightful & soulful experience through chanting", list: ["Chant Sanskrit mantras & know their meanings", "Establish Personal relationship with God", "Opens heart & purifies mind", "Subsidesemotions, enables one to still the mind effortlessly"], image: "/images/seva/garlands.jpg", alt: "Pink flower garlands hung for worship" },
  { name: "The Yoga Food", list: ["Strictly Satvic Food that supports the yoga practice.", "Eggs, Non-Vegetarian foods are strictly prohibited in the ashram.", "Lord Kirshna uses a compound word Yuktahara -Viharasya means one who is temperate & regulated in one’s eating habits can achieve perfection in yoga practice without hurdles."], image: "/images/contributions/annadana.webp", alt: "Food being served at the Ashram" },
  { name: "Vedanta (Philosophy)", list: ["Concepts of Vedanta", "Planes of Consciousness", "The layers of Body & Mind", "Conquest of Self Realization"], image: "/images/our-master/boy-under-stars.jpg", alt: "A seeker sitting under a sky of stars" },
  { name: "Yoga Nidra", intro: "Experience the yogic Sleep the state of consciousness between Waking & Sleeping", list: ["Technique to release long held emotions", "Heals one from ailments", "Relieves from stress", "Recharges & Revitalizes one Physically, Mentally & Spiritually", "Strengthen your inner resolve through yoga nidra"], image: "/images/nature/dusk-silhouette.jpg", alt: "A great tree against the last light of evening" },
  { name: "Seva", intro: "Daily one hour for selfless service in ashram premises", list: ["Seva is a tool that enables one to work on oneself for reducing the self-centered feelings, pay less attention to ego consciousness , create the magic of unity by working with peers in the group & progress & prosper in self evolution ."], image: `${YOGA_DIR}ashram-seva.webp`, alt: "Volunteers washing the courtyard of the Ashram" },
  { name: "Krida Yoga - Yogic Games", list: ["Engage in to activity with a complete awareness is the motto of Krida Yoga where Games turn in to yoga with constant awareness while playing .", "Tool to cope up with anxiety & Stress", "Benefits one at physical Cognitive & emotional levels", "Deeply relaxes the body & mind"], image: `${YOGA_DIR}kids-balance.webp`, alt: "A playful balancing posture on red mats" },
];

export const ATTRACTION = [
  { name: "Learn the uniqueTechnique of VSK", text: "Learn this technique, we demonstrate it scientifically using devices, the before and after results of practicing this technique and we are sure you will be additive to practice it daily for more better and better results.", href: "/vsk", image: "/images/nature/hand-on-bark.jpg", alt: "A hand resting on the bark of an old banyan" },
  { name: "Plug in SGA’s Tree bathing Program", text: "A Date with Tree – Early morning Trip is planned outside SGA , amidst trees , day is spent with long walks amidst trees with an intent of opening up of all the senses, plugged in the moment becoming one with the surroundings !", href: "/vsk#plug-in", image: "/images/sync-with-nature/forest-sunbeams-1600.webp", alt: "Sunbeams through a tall forest" },
] as const;

const STAY = [
  "Please do not carry any other food items to the venue.",
  "Check in and check out will be notified post registration .",
  "Must carry One passport size photograph and a copy of Aadhaar Card/Pancard.",
  "Adhere to the Dress code: No sleeveless tops & shorts.",
  "Simple vegetarain meals will be served.",
  "Carry Sufficient clothing, walking shoes/ slipper, bathroom slippers , basic toiletries , towels and Suitable clothing for yoga sessions also.",
  "Avoid getting valuable items; management doesn’t own the responsibility for the loss of any items.",
  "Refund on cancellation or during the programme is not applicable, but can take part in a similar program later.",
] as const;
export const STAY_LEAD = "Maintaining a positive spiritual atmosphere requires the involvement and participation of all guests and staff. In this regard we request your cooperation in observing the following rules and guidelines.";

export const KIDS = {
  title: "Lets PLAY YOGA",
  age: "Age Group: 10-18 Years",
  lead: "Play....Move....Meditate...with the 7 Days Yoga camp @ Sai Geetha Ashram",
  quote: "“The best way to make children fall in love with yoga is to do it through play”",
  intro: [
    "In the last 50 years, yoga has become very popular all around the globe and people are fascinated to learn yoga at its roots. More people have an understanding of the benefits it brings to its practitioners, and given that there are so many variations there is a type of yoga for everyone, but what about kids?",
    "Is there Yoga even for the kids?? The Answer is yes…",
    "When yoga is presented using a child’s language and their incredible ability, enthusiasm and imagination then yoga based classes will teach children about the power within themselves, physically and mentally. It will give children a lifetime toolbox of techniques to; self-calm, energise, be in the moment and accept – traits which can help navigate life’s challenges.",
  ],
  whyTitle: "Why is yoga important for kids?",
  why: [
    ["Concentration", "When a child practices yoga he tends to place his eyes on different parts of the body in order to achieve the asana. This action in itself increases concentration and develops the capacity of the brain to focus. Clarity of mind is achieved through concentration and therefore, intellectually, the children can reap the benefits of yoga."],
    ["Breathing", "Children should practice deep breathing to help them throughout the day, whether they’re feeling overwhelmed or anxious, need to relax or go to sleep, to calm their body after exercising, or even just to pause and reset when they are high energy. Taking deep, deliberate breaths can calm a person physically and mentally. Deep breathing techniques activate the parasympathetic nervous system (part of the nervous system that controls reactions to stress), as well as redirect the mind to a simple task, distracting from anxious thoughts."],
    ["Physical activity", "It is easier to form healthy habits at an earlier age than trying to modify them later, so starting children in yoga earlier in life will increase their chances of adopting it as a permanent (and even preferred) activity over time. Technology has brought with it a more sedentary life, and children are not immune. It is therefore extremely important to encourage physical activity. Yoga for kids has the advantage of being very adaptable."],
    ["Confidence", "Yoga helps children to be more confident and strengthen their willpower and children who do yoga regularly are calmer, less impulsive and aggressive, and better able to deal with stressors. It helps to elevate and foster a child’s self expression, imagination and self confidence skills, as they are in a safe space to explore without judgment or a sense of right or wrong."],
  ],
  immerse: [
    "With Let’s Play Yoga program now in Hyderabad, immerse yourself fully in the yogic lifestyle and to dive deep into the ancient teachings of India.",
    "Come to experience the profound benefits that yoga brings to mind, body and spirit. Leave behind your stress and strains of daily life and rediscover the joy of living in the idyllic setting of a traditional Indian Ashram. Discover new ways of thinking and increase your spiritual knowledge through daily talks during the stay. Clear all your doubts with individual guidance from our trained teachers.",
    "The calming atmosphere of the ashram will help you discover your true nature and develop skills to improve the health of body and mind.",
    "Increase your vitality, positivity, and ease of being as a result of daily yoga practice, healthy vegetarian diet, silent meditation sessions, and many more yoga sessions even for the young beginners.",
  ],
  photos: [
    ["kids-arms", "Children seated in meditation under the Ashram’s trees"],
    ["kids-headstand", "Children stretching their arms up"],
    ["kids-story", "A posture shown to a ring of children"],
    ["kids-legs", "Children practising with their legs raised"],
    ["kids-balance", "A balancing posture in the middle of the class"],
    ["kids-hall", "Children listening to a teacher in the hall"],
    ["kids-lesson", "A headstand shown to the class"],
    ["kids-tree-puja", "A teacher helping a child on the stage"],
  ],
  tasks: "There are special designed tasks for each and every age group from 10 -18 yrs.",
  activitiesTitle: "Some of the Activities during the stay involve:",
  activities: ["One day Chef", "Healing Art", "Feel Free", "Quite moments", "Fun Walk", "Stage Act", "Sanctity Trip", "Train your Brain", "Serving Hands", "Know Your Self", "Overcome Inhibitions and more……"],
  guidelines: ["Age group- 10 – 18 yrs . Must be physically mobile to take part in this programme.", ...STAY],
} as const;

export const VACATION = {
  title: "Yoga Vacation",
  age: "Age Group: Above 18 Years",
  lead: "Recharge and Rejuvenate with the 7 Days Yoga camp @ Sai Geetha Ashram",
  intro: [
    "In the last 50 years, yoga has become very popular all around the globe and people are fascinated to learn yoga at its roots. Practicing yoga is said to come with many benefits for both mental and physical health.",
    "Yoga is known for its ability to ease stress and promote relaxation.",
  ],
  benefits: ["Can Decrease Stress", "Improves Flexibility", "Prevents Back Pain", "Increases Muscle Tone", "Supports Joint Health", "Improves Balance", "Increases Self Confidence", "Boosts immunity"],
  immerse: [
    "With the yoga vacation immerse yourself fully in the yogic lifestyle and to dive deep into the ancient teachings of India with the Yoga Vacation Program now in Hyderabad.",
    "Come to experience the profound benefits that yoga brings to mind, body and spirit. Leave behind your stress and strains of daily life and rediscover the joy of living in the idyllic setting of a traditional Indian Ashram. Discover new ways of thinking and increase your spiritual knowledge through daily talks during the stay. Clear all your doubts with individual guidance from our trained teachers.",
    "The calming atmosphere of the ashram will help you discover your true nature and develop skills to improve the health of body and mind.",
    "Increase your vitality, positivity, and ease of being as a result of daily yoga practice, healthy vegetarian diet, silent meditation sessions, and many more yoga sessions even for the beginners.",
  ],
  photos: [2, 4, 1, 5, 6, 3],
  activitiesTitle: "Activities during the stay involves:",
  activities: ["Yoga Asanas", "Meditation( Vedanta& Dhyana)", "Understanding the Vedas(Vedic Wisdom)", "Know your breath", "Solitude", "Cook Healthy", "Keertans", "Feel Free", "Know yourself", "Q & A Sessions and much more"],
  guidelines: ["Age Group: Above 18 Years. Must be physically mobile to take part in this programme.", ...STAY],
} as const;
