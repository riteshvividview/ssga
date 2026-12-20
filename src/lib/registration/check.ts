import { isPast, type RegForm } from "@/constants/forms";

export type Checked =
  | { ok: false; error: string }
  | { ok: true; amount: number; summary: string; details: Record<string, string>; name: string; email: string; phone: string };

const MAX = 2000;
const text = (v: FormDataEntryValue | null) => (typeof v === "string" ? v.replace(/\p{Cc}+/gu, " ").trim().slice(0, MAX) : "");
const no = (error: string): Checked => ({ ok: false, error });

/** Checks what was sent against the form's own definition; prices come only from the definition. */
export function check(form: RegForm, data: FormData): Checked {
  const details: Record<string, string> = {};
  for (const f of form.sections.flatMap((s) => s.fields)) {
    const value = f.type === "checks" ? data.getAll(f.name).map(text).filter((v) => f.options!.includes(v)).join(", ") : text(data.get(f.name));
    if (!value) {
      if (f.required) return no(`Please fill in: ${f.label}`);
      continue;
    }
    if ((f.type === "radio" || f.type === "select") && !f.options!.includes(value)) return no(`Please choose: ${f.label}`);
    if (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return no("Please check the email address");
    if (f.type === "tel" && value.replace(/\D/g, "").length < 8) return no(`Please check: ${f.label}`);
    if (f.name === "pan" && !/^[A-Za-z]{5}\d{4}[A-Za-z]$/.test(value)) return no("Please check the PAN. It has ten characters, such as ABCDE1234F");
    details[f.name] = f.name === "pan" ? value.toUpperCase() : value;
  }
  if (form.agree && data.get("agree") !== "yes") return no("Please agree to the statement at the end before sending");

  let amount = form.fee ?? 0;
  const chosen: string[] = [];
  if (form.items) {
    const ids = new Set(data.getAll("item").map(text));
    const items = form.items.filter((i) => ids.has(i.id));
    if (!items.length) return no("Please choose at least one");
    if (!form.interestOnly && items.some(isPast)) return no("One of the dates you chose has passed. Please choose again");
    for (const i of items) {
      amount += i.price;
      chosen.push(i.name);
    }
  }
  for (const a of form.addons ?? []) {
    const n = Math.min(a.max, Math.max(0, Math.floor(Number(text(data.get(`addon_${a.id}`))) || 0)));
    if (n) {
      amount += n * a.price;
      chosen.push(`${a.name} x ${n}`);
    }
  }
  if (form.anyAmount) {
    const n = Number(text(data.get("amount")));
    if (!Number.isInteger(n) || n < 10 || n > 9999999) return no("Please enter an amount in whole rupees, at least 10");
    amount = n;
  }
  const name = details.name ?? [details.first_name, details.last_name].filter(Boolean).join(" ");
  return { ok: true, amount: form.interestOnly ? 0 : amount, summary: chosen.join("; ") || details.cause || form.title, details, name, email: details.email!, phone: details.phone! };
}
