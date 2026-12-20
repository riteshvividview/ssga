import { COUNTRIES, STATES } from "./registerOptions";

export type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "date" | "number" | "textarea" | "select" | "radio" | "checks";
  required?: boolean;
  options?: readonly string[];
  /** Takes the whole row */
  wide?: boolean;
  hint?: string;
  initial?: string;
};
export type Section = { title?: string; note?: string; fields: readonly Field[]; /** Closed until opened */ fold?: boolean };

export const PAN: Field = { name: "pan", label: "PAN", hint: "For the 80G receipt" };
export const GENDER: Field = { name: "gender", label: "Gender", type: "radio", options: ["Male", "Female"], required: true, wide: true };
export const ADDRESS: readonly Field[] = [
  { name: "house", label: "H.No" },
  { name: "street", label: "Street" },
  { name: "city", label: "City / Town", required: true },
  { name: "pincode", label: "PIN code" },
  { name: "state", label: "State", type: "select", options: STATES },
  { name: "country", label: "Country", type: "select", options: COUNTRIES, required: true, initial: "India" },
];
