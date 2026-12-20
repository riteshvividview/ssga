import { EXTRA } from "./healthPrograms";

const price = (p: string) => +p.replace(/[^\d]/g, "");

/** Every therapy of Extra Services with its price, numbered in the order of the Ashram's list. */
export const SERVICES = [
  ...EXTRA.categories.flatMap((c) => c.services.map((s) => ({ name: s.name, price: price(s.price), cat: c.name }))),
  { name: EXTRA.reso.name, price: price(EXTRA.reso.price), cat: EXTRA.reso.name },
  { name: EXTRA.ear.name, price: price(EXTRA.ear.price), cat: EXTRA.ear.name },
].map((s, i) => ({ ...s, id: i + 1 }));
