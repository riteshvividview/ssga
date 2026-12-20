import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";

/*
 * Server only. What the registration routes need from the environment (see .env.example):
 *   REGISTRATION_WEBHOOK_URL   where the details are sent as JSON, e.g. a Google Sheet's script
 *   PAYU_KEY, PAYU_SALT        the Ashram's PayU merchant key and salt
 *   PAYU_MODE                  "live" to take real payments; anything else uses PayU's test server
 *   SITE_URL                   https://saigeethaashram.org, for PayU to come back to
 * Until they are set the forms say honestly that online registration is not open, and nothing is kept.
 */
const env = (k: string) => process.env[k]?.trim() || "";

export const canSave = () => !!env("REGISTRATION_WEBHOOK_URL");
export const canPay = () => !!(env("PAYU_KEY") && env("PAYU_SALT"));
export const siteUrl = (request: Request) => (env("SITE_URL") || new URL(request.url).origin).replace(/\/$/, "");

/** Sends a registration, or the result of its payment, to the Ashram. False when it did not arrive. */
export async function save(record: Record<string, unknown>) {
  try {
    const r = await fetch(env("REGISTRATION_WEBHOOK_URL"), { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(record), signal: AbortSignal.timeout(15000) });
    if (!r.ok) console.error("registration not saved:", r.status);
    return r.ok;
  } catch (e) {
    console.error("registration not saved:", e instanceof Error ? e.name : "error");
    return false;
  }
}

export const newRef = () => `SGA${Date.now().toString(36)}${randomBytes(4).toString("hex")}`.toUpperCase();

const sha512 = (s: string) => createHash("sha512").update(s).digest("hex");
const same = (a: string, b: string) => {
  const [x, y] = [Buffer.from(a), Buffer.from(b)];
  return x.length === y.length && timingSafeEqual(x, y);
};

/** PayU splits its hash on "|", so that and anything unusual is taken out of the values. */
const clean = (s: string, max: number) => s.replace(/[^\p{L}\p{N} .,@()+-]/gu, " ").replace(/\s+/g, " ").trim().slice(0, max).trim();

/** The form the browser posts to PayU. */
export function payuRequest(p: { ref: string; formId: string; amount: number; summary: string; name: string; email: string; phone: string; site: string }) {
  const f = {
    key: env("PAYU_KEY"),
    txnid: p.ref,
    amount: p.amount.toFixed(2),
    productinfo: clean(p.summary, 100) || p.formId,
    firstname: clean(p.name, 60) || "Devotee",
    email: p.email.replace(/\|/g, "").slice(0, 50),
    phone: p.phone.replace(/[^\d+]/g, ""),
    udf1: p.formId,
    surl: `${p.site}/api/payu/return`,
    furl: `${p.site}/api/payu/return`,
  };
  // key|txnid|amount|productinfo|firstname|email|udf1|udf2|udf3|udf4|udf5||||||salt
  const hash = sha512([f.key, f.txnid, f.amount, f.productinfo, f.firstname, f.email, f.udf1, ...Array<string>(9).fill(""), env("PAYU_SALT")].join("|"));
  return { url: env("PAYU_MODE") === "live" ? "https://secure.payu.in/_payment" : "https://test.payu.in/_payment", fields: { ...f, hash } };
}

/** True only when the reply was really made by PayU (its hash is made with the secret salt). */
export function payuReplyIsGenuine(d: Record<string, string>) {
  const g = (k: string) => d[k] ?? "";
  if (!canPay() || g("key") !== env("PAYU_KEY")) return false;
  // salt|status||||||udf5|udf4|udf3|udf2|udf1|email|firstname|productinfo|amount|txnid|key
  const tail = [env("PAYU_SALT"), g("status"), ...Array<string>(5).fill(""), g("udf5"), g("udf4"), g("udf3"), g("udf2"), g("udf1"), g("email"), g("firstname"), g("productinfo"), g("amount"), g("txnid"), g("key")].join("|");
  return same(sha512(g("additionalCharges") ? `${g("additionalCharges")}|${tail}` : tail), g("hash").toLowerCase());
}

/** A result is signed, so that a "payment received" page cannot be made up by hand. */
const seal = (ref: string, status: string) => createHmac("sha256", env("PAYU_SALT")).update(`${ref}|${status}`).digest("hex").slice(0, 24);
export const resultPath = (ref: string, status: "paid" | "failed") => `/register/result?ref=${encodeURIComponent(ref)}&status=${status}&seal=${seal(ref, status)}`;
export const resultIsGenuine = (ref: string, status: string, s: string) => canPay() && same(seal(ref, status), s);
