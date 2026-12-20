import { GENDER, PAN, type Field, type Section } from "./formFields";

/*
 * The long questionnaires of the old site: the health form of the detox programmes (New Life, Taming
 * the Toxins and pH Balance share it) and the Yoga Teacher Training form. Read 2026-12-20.
 */
const KIN = ["Father", "Mother", "Siblings", "Others"] as const;
const kin = (name: string, label: string): Field => ({ name, label, type: "checks", options: KIN });
const checks = (name: string, label: string, options: readonly string[]): Field => ({ name, label, type: "checks", options, wide: true });
const other = (name: string, label = "Others"): Field => ({ name, label, wide: true });
const yes = (name: string, label: string): Field => ({ name, label, type: "radio", options: ["Yes", "No"] });

export const DETOX_HEALTH: readonly Section[] = [
  {
    title: "Your details",
    fields: [
      GENDER,
      { name: "name", label: "Name", required: true },
      { name: "date", label: "Date", type: "date" },
      { name: "age", label: "Age", type: "number", required: true },
      { name: "father_husband", label: "Father/Husband name" },
      { name: "phone", label: "Phone number", type: "tel", required: true },
      { name: "email", label: "Email address", type: "email", required: true },
      { name: "emergency_no", label: "Emergency number", type: "tel", required: true },
      { name: "occupation", label: "Occupation" },
      { name: "address", label: "Address", wide: true, required: true },
      PAN,
    ],
  },
  {
    title: "Detox programs previously attended",
    note: "How many times, if any.",
    fields: [
      { name: "newlife_no", label: "Newlife" },
      { name: "ph_no", label: "pH" },
      { name: "ttt_no", label: "TTT" },
    ],
  },
  {
    title: "I. Any family history of",
    fold: true,
    fields: [
      kin("high_blood_pressure", "High Blood Pressure"),
      kin("heart_diseases", "Heart Diseases"),
      kin("diabetes", "Diabetes"),
      kin("thyroid", "Thyroid"),
      kin("cancer", "Cancer"),
      kin("lungs_problem", "Lung Ailments"),
      kin("anaemia", "Anaemia"),
      kin("epilepsy", "Epilepsy"),
      kin("neurological_issues", "Neurological Issues"),
      kin("allergy", "Allergies"),
      other("family_history_others"),
    ],
  },
  {
    title: "II. Your past medical history",
    fold: true,
    fields: [
      checks("past_medical_history", "Have you had", ["Diabetes/DM", "BP/HTN", "Heart/Cardiac", "Cancer", "TB", "Hormonal Issues", "Lung Ailments", "Epilepsy/Fits", "Liver Ailments", "Surgeries", "Injuries", "Typhoid", "Jaundice", "Gastric problems", "Piles, Fistula, Fissures", "Skin issues", "Migraine", "Allergies", "Appendicitis", "Gynaec Problems", "Kidney or Bladder Issue", "Viral Infections", "Bacterial Infections", "Parasite Infections", "COPD", "CAD (Coronary Artery diseases)", "CVA (Cerebro Vascular diseases)"]),
      other("surgeries_name", "If you have undergone any medical surgeries"),
    ],
  },
  {
    title: "III. Your present medical issues",
    fold: true,
    fields: [
      checks("neurologic", "Neurological", ["Headache/Migraine", "Depression", "Dizziness/Tremors/Numbness", "Seizures/Epilepsy", "Stroke Paralysis", "Blackouts", "Sleep Related Issues"]),
      other("neurologic_others"),
      checks("gastrointestinal", "Gastrointestinal", ["Hemorrhoids, Fistula, Fissures", "Constipation", "Indigestion", "Diarrhoea", "Flatulence", "Burpings", "Bleeding", "H.pylori infection", "Hepatitis", "Jaundice", "Fatty Liver", "Ulcerative colitis", "Acidity (Burning sensation/Tightness in chest)", "Gas/Bloating", "GERD", "Gall bladder stones"]),
      other("gastrointestinal_others"),
      checks("ent", "ENT", ["Hearing Problems", "Vision Change", "Vertigo", "Thyroid", "Tonsillitis", "Enlarged Adenoids", "Tinnitus", "Sinusitis", "Bleeding Gums"]),
      other("ent_others"),
      checks("genito_urinary", "Genito-urinary", ["Bleeding", "Flank pain", "Burning sensation", "Frequency", "Urgency", "Incontinence", "UTI", "Low Creatinine levels", "High Creatinine levels", "Kidney Calculi", "Sexual Problem"]),
      other("genito_urinary_others"),
      checks("cardiovascular", "Cardiovascular", ["Swelling in legs", "Pain in legs", "Chest pain", "High lipid profile (Cholesterol/Triglycerides)", "Dyspnoea or difficulty in breathing", "Sweating and difficulty in breathing while climbing stairs"]),
      other("cardiovascular_others"),
      checks("muscle_skeletal", "Muscle-skeletal", ["Joint Pain", "Sciatica", "Gout", "Back Pain or neck pain or spondylitis", "Fractures", "Cramps", "Numbness", "Stiffness", "Swelling", "Fibromyalgia", "Muscular Dystrophy"]),
      other("muscle_skeletal_others"),
      checks("hematopoietic", "Hematopoietic", ["Bruising", "Circulatory Issues", "Weakness", "Anaemia", "Giddiness"]),
      other("hematopoietic_others"),
      checks("skin", "Skin", ["Itching", "Bleeding", "Ulcers", "Eczema", "Rash", "Psoriasis", "Patches or Discoloration", "Dermatitis", "Urticaria"]),
      other("skin_others"),
      checks("general", "General", ["Sudden Weightloss", "Sudden Weightgain", "Weakness", "Chills/Fever", "Sweating"]),
      other("general_others"),
      checks("vitamin_deficiencies", "Vitamin deficiencies", ["A", "D3", "C", "B12", "Calcium"]),
      other("vitamin_deficiencies_others", "Any other vitamin/mineral deficiency"),
      checks("autoimmune_diseases", "Autoimmune diseases", ["Rheumatoid Arthritis", "Thyroid", "Celiac Disease", "IBS", "Vasculitis", "Lupus", "Neuropathy", "Multiple Sclerosis", "Diabetes Type 1"]),
      other("autoimmune_diseases_others"),
    ],
  },
  {
    title: "Menstrual history (for women)",
    fold: true,
    fields: [
      { name: "cycle_regular", label: "Cycle: regular", hint: "Example: yes, every 30 days" },
      { name: "cycle_late", label: "Cycle: late", hint: "Example: 10 days late" },
      { name: "cycle_early", label: "Cycle: early", hint: "Example: 10 days early" },
      { name: "bleeding_days", label: "Bleeding, number of days" },
      checks("menstrual_history", "History", ["Amenorrhea", "Menopause"]),
      checks("delivery", "Delivery", ["Term", "Pre-term", "Post Date"]),
      checks("delivery_type", "Delivery type", ["Normal", "LSCS", "Assisted vacuum forceps"]),
      { name: "children_no", label: "Number of children" },
      { name: "abortion_cause", label: "If abortion, cause" },
    ],
  },
  {
    title: "IV. Allergies",
    fold: true,
    fields: [{ name: "allergies_drugs", label: "Drugs" }, { name: "allergies_food", label: "Food" }, other("allergies_others")],
  },
  {
    title: "V. Lifestyle habits",
    fold: true,
    fields: [
      checks("habits_cigarettes", "Cigarettes/Tobacco", ["Social smoker", "Anxious smoker", "Addicted smoker", "Others"]),
      checks("habits_alcohol", "Alcohol", ["Weekly", "Social drinker", "Alcoholic", "Others"]),
      checks("habits_tea_coffee", "Tea/Coffee", ["Low", "Moderate", "Addicted", "Others"]),
      checks("habits_sleep", "Sleep pattern", ["Sleeps late almost every night", "Sleeps late occasionally", "Regular 8 hours sleep", "Regular but less than 8 hours sleep", "Insomnia"]),
      checks("habits_exercise", "Exercise", ["Intense exercise everyday", "Moderate exercise everyday", "Exercises occasionally", "Will not exercise"]),
      { name: "exercise_type", label: "Type of exercise you perform" },
      { name: "exercise_duration", label: "Duration of exercise" },
    ],
  },
  {
    title: "VI. Are you under medication, and for what",
    fold: true,
    fields: [
      { name: "medication_allopathy", label: "Allopathy", wide: true },
      { name: "medication_homeopathy", label: "Homeopathy", wide: true },
      { name: "medication_ayurveda", label: "Ayurveda", wide: true },
    ],
  },
];

/** The Curing Tree's own terms, word for word. */
export const TCT_TERMS = [
  ["General Disclaimer and Limitation of Liability", "Guests agree that all treatments, services and facilities at THE CURING TREE are requested and used at the Guests’ own risk and that they will have no recourse against THE CURING TREE, and its shareholders, directors, affiliates, representatives, staff and suppliers, for any alleged damage or loss arising out of or in connection with the spa treatments, services and/or facilities. The TCT Centre‘s website does not represent or endorse the accuracy, completeness or reliability of any advice, opinion, statement, or other information displayed, uploaded, or distributed through the website. You acknowledge that any reliance upon any such opinion, advice, statement, or information shall be at your sole risk."],
  ["Your Medical Disclaimer", "I understand that who provides me with education, and information on the holistic approach to healthcare, which may affect my diet, lifestyle and health in a positive way, Does not seek to diagnose, treat or prescribe for diseases, disorders or other pathological conditions. I agree that I am interested in enhancing my own abilities to regain balance and establish health in mind and body, and this is the reason I have sought that services. I agree that I may consult a licensed physician for any concern, at any time, about any disease or pathology, which now exists or arises at any time during my professional relationship with TCT. I also understand that only a licensed physician of my choice can advise on medication dosages or the discontinuance or resumption of allopathic medication."],
  ["", "TCT is a Ayurvedic/Naturopathy/Holistic /alternative wellness center designed to be informative, educative and supportive of establishing a balance of health within body-mind-spirit, through maintenance of health and prevention of imbalances. . None of the information, treatments or products are intended to diagnose, treat, cure or prevent any disease. If you wish for medical concerns or before making changes to your diet or lifestyle, please consult your physician."],
  ["", "Please DO NOT take TCT as a means to substitute your medical treatment. Ayurveda/Alternative /naturopathy Therapy is a long term, slow acting therapy that includes diet, lifestyle changes along with stress management with Ayurvedic bodywork, yoga and meditation practices. It is the therapy that slowly builds immunity introducing healthy habits for strengthening and improvement of health and helps preventing risk of imbalances into chronic diseases. It is not an substitute plan for Chronic diseases."],
  ["Feedback & Opinions", "Any feedback/opinion(s) expressed in response to e-mail queries shall not be treated as medical advice. Until and unless the physical examination of the patient is carried out, no treatment shall be initiated. E-mail transmission cannot be guaranteed to be secure or error-free as information could be intercepted, corrupted, lost, destroyed, arrive late or incomplete, or contain viruses. The sender therefore does not accept liability for any errors or omissions in the contents of this message, which arise as a result of e-mail transmission. Whilst every effort is made to address all queries and to accommodate valuable feedback from the users, TCT Centre does not guarantee a response or action to every mail."],
] as const;

export const YOGA_SECTIONS: readonly Section[] = [
  {
    title: "Your details",
    fields: [
      GENDER,
      { name: "name", label: "Name", required: true },
      { name: "date", label: "Date", type: "date" },
      { name: "age", label: "Age", type: "number", required: true },
      { name: "birth_star", label: "Birth star" },
      { name: "weight", label: "Weight" },
      { name: "height", label: "Height" },
      { name: "phone", label: "Phone number, with country code", type: "tel", required: true },
      { name: "email", label: "Email address", type: "email", required: true },
      { name: "address", label: "Address", wide: true, required: true },
      { name: "pan", label: "PAN" },
      { name: "education", label: "Education" },
      { name: "occupation", label: "Occupation" },
      { name: "job", label: "Job: part time / full time" },
      { name: "spouse", label: "Father’s/Spouse name" },
      { name: "children", label: "No. of children" },
      { name: "passport", label: "Passport no", hint: "If you are coming from another country" },
      { name: "visa", label: "Visa details (expiry date, type)" },
      { name: "payment_mode", label: "Mode of payment" },
      yes("marital_status", "Married"),
      yes("single_parent", "Single parent"),
      yes("divorced", "Divorced"),
    ],
  },
  {
    title: "I. Personal details",
    note: "Please be accurate in answering, so that we can plan your program better. Questions are asked to understand your physical, mental wellness and lifestyle habits.",
    fields: [yes("staying_alone", "Staying alone"), { name: "people_at_home", label: "If no, no. of people at home" }],
  },
  {
    title: "II. Lifestyle & dietary habits",
    fold: true,
    fields: [
      { name: "diet", label: "Diet", type: "radio", options: ["Veg", "Non-veg"] },
      { name: "vegan", label: "Vegan or any other" },
      { name: "menu_early_morning", label: "Typical menu: early morning" },
      { name: "menu_breakfast", label: "Typical menu: breakfast" },
      { name: "menu_lunch", label: "Typical menu: lunch" },
      { name: "menu_evening", label: "Typical menu: evening" },
      { name: "menu_dinner", label: "Typical menu: dinner" },
      yes("tea_coffee", "Tea/Coffee"),
      yes("tobacco", "Cigarettes/Tobacco"),
      yes("alcohol", "Alcohol"),
      checks("sleep_pattern", "Sleep pattern", ["Sleep late almost every night", "Sleeps late occasionally", "Regular 8 hours sleep", "Regular but less than 8 hours sleep", "Insomnia (Sleeplessness)", "Disturbed Sleep"]),
      checks("exercise", "Exercise", ["Intense exercise every day", "Moderate exercise every day", "Exercise Occasionally"]),
      { name: "exercise_type", label: "Type of exercise you perform" },
      { name: "exercise_duration", label: "Duration of exercise" },
      { name: "meditation", label: "Are you a meditation practitioner? If yes, what type of practice is it", wide: true },
      { name: "healing_therapies", label: "Do you practise any healing therapies?", wide: true },
    ],
  },
  {
    title: "III. Health history",
    note: "Try to fill in to the best of your knowledge.",
    fold: true,
    fields: [
      { name: "covid_1st", label: "Status of Covid vaccination, 1st" },
      { name: "covid_2nd", label: "Status of Covid vaccination, 2nd" },
      { name: "covid_booster", label: "Booster dose" },
      { name: "post_vaccination", label: "Any history post vaccination" },
      { name: "covid_positive", label: "Are you Covid positive?" },
      { name: "covid_prognosis", label: "What was the Covid prognosis" },
      { name: "covid_severity", label: "Was it severe or mild?" },
      { name: "medication_allopathy", label: "Under medication: Allopathy" },
      { name: "medication_homeopathy", label: "Under medication: Homeopathy" },
      { name: "medication_ayurveda", label: "Under medication: Ayurveda" },
      { name: "supplements", label: "Supplements" },
      { name: "family_mother", label: "Family history: mother" },
      { name: "family_father", label: "Family history: father" },
      { name: "family_siblings", label: "Family history: siblings" },
      { name: "family_others", label: "Family history: others" },
    ],
  },
  {
    title: "Your past medical history",
    note: "Any specific health issues during the below age groups.",
    fold: true,
    fields: [
      ...["Baby – 10", "10 – 20", "20 – 30", "30 – 40", "40 – 50", "50 – 60"].map((label, i) => ({ name: `age_${i}`, label })),
      { name: "present_issues", label: "Any present health issues", type: "textarea", wide: true },
      checks("allergic", "Allergic to any", ["Medication", "Fruits", "Vegs", "Food", "Dust etc."]),
      { name: "allergic_detail", label: "Do specify", wide: true },
      { name: "surgeries", label: "Undergone any medical surgeries" },
      { name: "surgeries_year", label: "Year" },
      { name: "injuries", label: "Any recent or old injuries / fractures", wide: true },
    ],
  },
  { title: "Purpose of joining", fields: [{ name: "purpose", label: "Why would you like to join?", type: "textarea", wide: true, required: true }] },
];
