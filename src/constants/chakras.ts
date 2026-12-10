/**
 * The seven chakras, root → crown. Traditional, widely published yogic correspondences
 * (name meaning, place, element, bija mantra, petals). This is general teaching, not a
 * claim about the Ashram; replace the wording if the Ashram teaches them differently.
 */
export type Chakra = {
  name: string;
  devanagari: string;
  meaning: string;
  place: string;
  element: string;
  bija: string;
  /** Bija in Devanagari (empty for the crown) */
  bijaDeva: string;
  petals: number;
  color: string;
  governs: string;
};

export const CHAKRAS: Chakra[] = [
  { name: "Muladhara", devanagari: "मूलाधार", meaning: "Root support", place: "Base of the spine", element: "Earth", bija: "Lam", bijaDeva: "लं", petals: 4, color: "#C8553D", governs: "Grounding, stability and the sense of being safe in the body." },
  { name: "Svadhisthana", devanagari: "स्वाधिष्ठान", meaning: "One's own abode", place: "Lower abdomen", element: "Water", bija: "Vam", bijaDeva: "वं", petals: 6, color: "#D9803A", governs: "Flow, feeling and creativity." },
  { name: "Manipura", devanagari: "मणिपूर", meaning: "City of jewels", place: "Navel", element: "Fire", bija: "Ram", bijaDeva: "रं", petals: 10, color: "#E3B54A", governs: "Will, inner fire and the energy to act." },
  { name: "Anahata", devanagari: "अनाहत", meaning: "Unstruck", place: "Heart", element: "Air", bija: "Yam", bijaDeva: "यं", petals: 12, color: "#6FA36B", governs: "Love, compassion and openness." },
  { name: "Vishuddha", devanagari: "विशुद्ध", meaning: "Especially pure", place: "Throat", element: "Space", bija: "Ham", bijaDeva: "हं", petals: 16, color: "#5E9CB5", governs: "True speech and clear expression." },
  { name: "Ajna", devanagari: "आज्ञा", meaning: "Command, perception", place: "Between the eyebrows", element: "Mind", bija: "Om", bijaDeva: "ॐ", petals: 2, color: "#6C6FB3", governs: "Insight, intuition and inner sight." },
  { name: "Sahasrara", devanagari: "सहस्रार", meaning: "Thousand-petalled", place: "Crown of the head", element: "Beyond the elements", bija: "Silence", bijaDeva: "", petals: 1000, color: "#B69AD8", governs: "Union with the infinite: pure awareness." },
];
