"use client";

import { useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";
import type { Field, Section } from "@/constants/formFields";
import { isPast, rupees, type RegForm } from "@/constants/forms";
import { cn } from "@/lib/cn";
import { RegistrationResult, Trap, useRegistration } from "./useRegistration";

/*
 * One registration page: a picture and what is being registered for on one side, the form on the
 * other, and the total always in sight. Each programme brings its own colours and photograph.
 */
export type Look = { /** Page colour */ bg: string; /** Dark colour: text and buttons */ ink: string; /** Lines and highlights */ accent: string; image: string; alt: string; at?: string };

const INPUT = "w-full rounded-xl border border-(--ink)/20 bg-white px-4 py-3 text-base text-(--ink) outline-none transition placeholder:text-(--ink)/40 focus:border-(--accent) focus:ring-2 focus:ring-(--accent)/30";
const CHIP = "block rounded-full border border-(--ink)/25 bg-white px-4 py-2 text-[0.97rem] transition peer-checked:border-(--ink) peer-checked:bg-(--ink) peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-(--accent)";
const AUTO: Record<string, string> = { name: "name", first_name: "given-name", last_name: "family-name", email: "email", phone: "tel", address: "street-address", city: "address-level2", pincode: "postal-code" };

function Ask({ f }: { f: Field }) {
  const name = (
    <>
      {f.label}
      {f.required && <span aria-hidden className="text-(--accent)"> *</span>}
      {f.hint && <span className="block text-sm text-(--ink)/60">{f.hint}</span>}
    </>
  );
  const span = cn(f.wide && "sm:col-span-2");
  if (f.type === "radio" || f.type === "checks")
    return (
      <fieldset className={cn("relative", span)}>
        <legend className="mb-2">{name}</legend>
        <div className="flex flex-wrap gap-2">
          {f.options!.map((o) => (
            <label key={o} className="cursor-pointer">
              <input type={f.type === "radio" ? "radio" : "checkbox"} name={f.name} value={o} required={f.type === "radio" && f.required} className="peer sr-only" />
              <span className={CHIP}>{o}</span>
            </label>
          ))}
        </div>
      </fieldset>
    );
  return (
    <label className={cn("flex flex-col justify-end", span)}>
      <span className="mb-2">{name}</span>
      {f.type === "textarea" ? (
        <textarea name={f.name} rows={4} maxLength={2000} required={f.required} className={INPUT} />
      ) : f.type === "select" ? (
        <select name={f.name} required={f.required} defaultValue={f.initial ?? ""} className={INPUT}>
          <option value="">Select {f.label.toLowerCase()}</option>
          {f.options!.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      ) : (
        <input
          name={f.name}
          type={f.type ?? "text"}
          required={f.required}
          maxLength={f.name === "pan" ? 10 : 300}
          autoComplete={AUTO[f.name] ?? "off"}
          {...(f.type === "number" ? { min: 1, max: 120, inputMode: "numeric" as const } : {})}
          {...(f.type === "tel" ? { pattern: "[+]?[0-9 \\-]{8,17}", title: "A phone number, with the country code if it is outside India" } : {})}
          {...(f.name === "pan" ? { pattern: "[A-Za-z]{5}[0-9]{4}[A-Za-z]", title: "Ten characters, such as ABCDE1234F" } : {})}
          className={cn(INPUT, f.name === "pan" && "uppercase")}
        />
      )}
    </label>
  );
}

function Part({ s, first }: { s: Section; /** Nothing above it in the form: no line */ first: boolean }) {
  const fields = (
    <div className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
      {s.fields.map((f) => (
        <Ask key={f.name} f={f} />
      ))}
    </div>
  );
  const title = "text-[1.35rem] leading-tight! text-(--ink) max-md:text-[1.15rem]";
  if (s.fold)
    return (
      <details className="group border-t border-(--ink)/15 py-5 max-md:py-4">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
          <h2 className={title}>{s.title}</h2>
          <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full border border-(--ink)/25 text-xl transition-transform group-open:rotate-45">+</span>
        </summary>
        {s.note && <p className="mt-3 text-(--ink)/75">{s.note}</p>}
        <div className="pt-6 pb-3">{fields}</div>
      </details>
    );
  return (
    <div className={cn("py-7", first ? "pt-0" : "border-t border-(--ink)/15")}>
      {s.title && <h2 className={title}>{s.title}</h2>}
      {s.note && <p className="mt-2 text-(--ink)/75">{s.note}</p>}
      <div className={cn(s.title && "mt-5")}>{fields}</div>
    </div>
  );
}

const day = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "long", weekday: "long", timeZone: "UTC" });
/** Whether a date has passed is known only in the browser; the page itself is built ahead of time. */
const useMounted = () => useSyncExternalStore(() => () => {}, () => true, () => false);

export function RegisterPage({ form, look, title = form.title, when, intro, choose, back, notice }: { form: RegForm; look: Look; title?: string; when?: string; intro?: ReactNode; /** Heading above the things to choose */ choose?: string; back: readonly [string, string]; notice?: string }) {
  const { busy, result, submit, clear } = useRegistration(form);
  const [picked, setPicked] = useState<readonly string[]>([]);
  const [extra, setExtra] = useState<Record<string, number>>({});
  const mounted = useMounted();
  const open = (form.items ?? []).filter((i) => form.interestOnly || !mounted || !isPast(i));
  const over = !!form.items && !open.length;
  const total = (form.fee ?? 0) + open.filter((i) => picked.includes(i.id)).reduce((a, i) => a + i.price, 0) + (form.addons ?? []).reduce((a, x) => a + x.price * (extra[x.id] ?? 0), 0);
  const priced = !!(form.items || form.fee);

  return (
    <section data-tone={look.bg} data-no-split aria-labelledby="rp-title" className="relative px-[var(--space-gutter)] text-(--ink)" style={{ "--ink": look.ink, "--accent": look.accent, background: look.bg } as CSSProperties}>
      <div className="mx-auto grid max-w-[84rem] items-start gap-x-[clamp(2rem,5vw,5rem)] gap-y-10 pt-[clamp(7.5rem,17svh,10rem)] pb-[clamp(3rem,9svh,6rem)] lg:grid-cols-[5fr_8fr]">
        <div className="lg:sticky lg:top-28">
          <a href={back[1]} className="font-label text-sm tracking-[0.18em] uppercase underline-offset-8 hover:underline">
            <span aria-hidden>← </span>
            {back[0]}
          </a>
          <p className="mt-8 font-label text-sm tracking-[0.3em] text-(--accent) uppercase">Registration</p>
          <h1 id="rp-title" className="mt-3 text-[clamp(2.2rem,1.5rem+2.6vw,3.9rem)] leading-[1.04]! tracking-[-0.03em] text-balance">{title}</h1>
          {when && <p className="mt-4 font-serif text-[1.2rem] leading-snug italic">{when}</p>}
          {intro && <div className="mt-5 max-w-[30rem] space-y-3 leading-[1.7]">{intro}</div>}
          <Image src={look.image} alt={look.alt} width={900} height={1000} priority sizes="(min-width: 1024px) 32rem, 92vw" className="mt-8 aspect-[4/3] w-full rounded-[1.5rem] object-cover lg:aspect-auto lg:h-[min(44svh,26rem)]" style={{ objectPosition: look.at }} />
        </div>

        <form onSubmit={submit} onChange={clear} className="relative rounded-[1.75rem] bg-white/70 p-[clamp(1.25rem,3.2vw,2.75rem)] ring-1 ring-(--ink)/10">
          <Trap />
          {notice && <p className="mb-8 rounded-xl border border-(--accent)/50 bg-white p-4 leading-relaxed">{notice}</p>}

          {over && <p className="text-[1.15rem] leading-relaxed">These homas have been completed. The next dates will be announced by the Ashram.</p>}
          {open.length > 0 && (
            <fieldset className="relative mb-8">
              <legend className="mb-4 text-[1.35rem]">{choose ?? "Choose one or more"}</legend>
              <div className="grid gap-2.5">
                {open.map((i) => (
                  <label key={i.id} className="cursor-pointer">
                    <input type="checkbox" name="item" value={i.id} checked={picked.includes(i.id)} onChange={() => setPicked((p) => (p.includes(i.id) ? p.filter((x) => x !== i.id) : [...p, i.id]))} className="peer sr-only" />
                    <span className="flex items-center gap-4 rounded-2xl border border-(--ink)/15 bg-white px-4 py-3.5 transition hover:border-(--accent) peer-checked:border-(--ink) peer-checked:bg-(--ink) peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-(--accent) [&_.tick]:opacity-0 peer-checked:[&_.tick]:opacity-100">
                      <span aria-hidden className="grid size-6 shrink-0 place-items-center rounded-md border border-current/40 text-sm"><span className="tick">✓</span></span>
                      <span className="min-w-0 flex-1">
                        {i.date && !form.interestOnly && <span className="block text-sm opacity-70">{day(i.date)}</span>}
                        <span className="block leading-snug">{i.name}</span>
                      </span>
                      <span className="whitespace-nowrap tabular-nums">{rupees(i.price)}</span>
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
          )}
          {form.addons && (
            <div className="mb-8">
              <h2 className="mb-4 text-[1.35rem] leading-tight!">Registration fee {rupees(form.fee ?? 0)}</h2>
              <div className="grid gap-2.5">
                {form.addons.map((a) => {
                  const n = extra[a.id] ?? 0;
                  const set = (v: number) => setExtra((x) => ({ ...x, [a.id]: Math.max(0, Math.min(a.max, v)) }));
                  return (
                    <div key={a.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-(--ink)/15 bg-white px-4 py-3">
                      <input type="hidden" name={`addon_${a.id}`} value={n} />
                      <span>
                        {a.name} <span className="block text-sm tabular-nums opacity-70">{rupees(a.price)}</span>
                      </span>
                      <span className="flex items-center gap-3">
                        <button type="button" aria-label={`Less: ${a.name}`} disabled={!n} onClick={() => set(n - 1)} className="size-10 rounded-full border border-(--ink)/30 text-lg disabled:opacity-30">−</button>
                        <span className="w-4 text-center tabular-nums">{n}</span>
                        <button type="button" aria-label={`More: ${a.name}`} disabled={n >= a.max} onClick={() => set(n + 1)} className="size-10 rounded-full border border-(--ink)/30 text-lg disabled:opacity-30">+</button>
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {!over && (
            <>
              {form.sections.map((s, i) => (
                <Part key={s.title ?? i} s={s} first={!i && !form.items && !form.addons} />
              ))}
              {form.terms && (
                <div className="border-t border-(--ink)/15 py-7">
                  <h2 className="text-[1.35rem] leading-tight!">Terms and disclaimer</h2>
                  <div data-lenis-prevent tabIndex={0} role="region" aria-label="Terms and disclaimer" className="mt-4 max-h-64 space-y-3 overflow-y-auto rounded-xl border border-(--ink)/15 bg-white p-4 text-[0.95rem] leading-relaxed">
                    {form.terms.map(([h, t]) => (
                      <p key={t}>
                        {h && <strong className="block font-medium">{h}</strong>}
                        {t}
                      </p>
                    ))}
                  </div>
                </div>
              )}
              {form.agree && (
                <label className="flex cursor-pointer items-start gap-3 py-2 leading-snug">
                  <input type="checkbox" name="agree" value="yes" required className="mt-0.5 size-5 shrink-0 accent-(--ink)" />
                  {form.agree}
                </label>
              )}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-5 border-t border-(--ink)/15 pt-6">
                {priced ? (
                  <p aria-live="polite">
                    <span className="block text-sm opacity-70">{form.interestOnly ? "Last published amount" : "Total"}</span>
                    <span className="font-display text-[1.9rem] leading-tight tabular-nums">{rupees(total)}</span>
                  </p>
                ) : (
                  <p className="max-w-[22rem] text-sm leading-relaxed opacity-75">Nothing is charged here. The Ashram will contact you about the next step.</p>
                )}
                <button type="submit" disabled={busy || (!!form.items && !picked.length)} className="inline-flex cursor-pointer items-center gap-3 rounded-full bg-(--ink) px-8 py-3.5 font-label text-sm tracking-[0.18em] text-white uppercase transition hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-45">
                  {busy ? "Please wait" : form.interestOnly ? "Send my interest" : form.submit} <span aria-hidden>→</span>
                </button>
              </div>
              <RegistrationResult form={form} result={result} />
              <p className="mt-6 text-sm leading-relaxed text-(--ink)/70">
                Please read the <a href="/privacy-policy" className="underline underline-offset-4">privacy and refund policy</a>.
              </p>
            </>
          )}
          <p className="mt-2 text-sm text-(--ink)/70">
            Questions? Call <a href={`tel:${form.phone.replace("-", "")}`} className="whitespace-nowrap underline underline-offset-4">{form.phone}</a>.
          </p>
        </form>
      </div>
    </section>
  );
}
