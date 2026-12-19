"use client";

import { useRef, useState, type FormEvent, type InputHTMLAttributes } from "react";
import Image from "next/image";
import { useLenis } from "@/animations/scroll/SmoothScroll";
import { AMOUNTS, CAUSES, CONTRIBUTIONS, CT_TONES, PAYMENT } from "@/constants/contributions";
import { cn } from "@/lib/cn";

/*
 * Contributions: the five causes of the Ashram and one form. "Contribute" under a cause chooses it
 * in the form. Plain layout, like the other pages (client, 2026-12-19).
 */
const SECTION = "relative px-[var(--space-gutter)] text-[#2b1a10]";
const WRAP = "mx-auto max-w-[80rem]";
const TITLE = "text-[clamp(1.8rem,1.3rem+1.8vw,2.9rem)] leading-[1.12]! tracking-[-0.025em] text-[#7a3413]";
const SOLID = "inline-flex cursor-pointer items-center justify-center gap-3 rounded-full bg-[#7a3413] px-7 py-3 font-label text-sm tracking-[0.18em] text-white uppercase transition-colors hover:bg-[#9a4a1e]";
const FIELD = "w-full rounded-lg border border-[#2b1a10]/25 bg-white px-4 py-3 text-base text-[#2b1a10] outline-none transition placeholder:text-[#2b1a10]/40 focus:border-[#b07d2a] focus:ring-2 focus:ring-[#b07d2a]/30";
const NAME = "mb-1.5 block text-[0.95rem]";

const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const CHECKED = "transition peer-checked:border-[#7a3413] peer-checked:bg-[#7a3413] peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-[#b07d2a]";

const Field = ({ label, className, ...rest }: { label: string } & InputHTMLAttributes<HTMLInputElement>) => (
  <label className={cn("block", className)}>
    <span className={NAME}>
      {label}
      {!rest.required && <span className="text-[#2b1a10]/55"> (optional)</span>}
    </span>
    <input className={FIELD} {...rest} />
  </label>
);

export function Contributions() {
  const lenis = useLenis();
  const form = useRef<HTMLElement>(null);
  const [cause, setCause] = useState<string>(CAUSES[0].id);
  const [amount, setAmount] = useState("");
  const [nri, setNri] = useState(false);
  const [checked, setChecked] = useState(false);

  const toForm = (id?: string) => {
    if (id) setCause(id);
    setChecked(false);
    if (lenis && form.current) lenis.scrollTo(form.current, { duration: 1.2 });
    else form.current?.scrollIntoView();
  };
  const submit = (e: FormEvent<HTMLFormElement>) => {
    if (PAYMENT.endpoint) return; // the browser posts the form to the payment route
    e.preventDefault();
    setChecked(true);
  };
  const chosen = CAUSES.find((c) => c.id === cause)!;

  return (
    <>
      <section data-tone={CT_TONES.cream} data-no-split aria-labelledby="ct-title" className={cn(SECTION, "bg-[#fdf8ee] pt-[clamp(8rem,18svh,10.5rem)] pb-[clamp(2.5rem,6svh,4rem)]")}>
        <div className={cn(WRAP, "text-center")}>
          <p className="font-label text-sm tracking-[0.3em] text-[#96661c] uppercase">Contributions</p>
          <h1 id="ct-title" className="mx-auto mt-4 max-w-[12em] text-[clamp(2.4rem,1.5rem+3.4vw,4.8rem)] leading-[1.04]! tracking-[-0.035em] text-balance text-[#7a3413]">{CONTRIBUTIONS.title}</h1>
          <p className="mx-auto mt-5 max-w-[34rem] text-[1.1rem] leading-relaxed">{CONTRIBUTIONS.taxNote}</p>
          <button type="button" onClick={() => toForm()} className={cn(SOLID, "mt-7")}>Contribute</button>
        </div>
      </section>

      <section data-tone={CT_TONES.cream} aria-label="Causes" className={cn(SECTION, "bg-[#fdf8ee] pb-[clamp(3rem,8svh,5.5rem)]")}>
        <ul className={cn(WRAP, "divide-y divide-[#b07d2a]/30 border-t border-[#b07d2a]/30")}>
          {CAUSES.map((c, i) => (
            <li key={c.id} id={c.id} className="grid items-center gap-x-[clamp(2rem,5vw,5rem)] gap-y-6 py-[clamp(2rem,5svh,3.5rem)] md:grid-cols-2">
              <Image src={c.image[0]} alt={c.image[1]} width={1200} height={800} loading={i ? "lazy" : "eager"} sizes="(min-width: 768px) 38rem, 92vw" className={cn("aspect-[3/2] w-full rounded-lg object-cover", i % 2 && "md:order-2")} />
              <div>
                <h2 className={TITLE}>{c.name}</h2>
                <div className="mt-4 space-y-3 leading-[1.7] text-pretty">
                  {c.text.map((t) => (
                    <p key={t}>{t}</p>
                  ))}
                </div>
                <button type="button" onClick={() => toForm(c.id)} aria-label={`Contribute to ${c.name}`} className={cn(SOLID, "mt-6")}>Contribute</button>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section ref={form} id="give" data-tone={CT_TONES.sand} data-no-split aria-labelledby="give-title" className={cn(SECTION, "bg-[#f3e8d5] pt-[clamp(6rem,13svh,7.5rem)] pb-[clamp(3rem,8svh,5.5rem)]")}>
        <div className={cn(WRAP, "grid items-start gap-x-[clamp(2rem,5vw,5rem)] gap-y-8 lg:grid-cols-[4fr_8fr]")}>
          <div>
            <h2 id="give-title" className={TITLE}>Make a contribution</h2>
            <p className="mt-4 leading-relaxed">{CONTRIBUTIONS.taxNote}</p>
            <p className="mt-4 leading-relaxed">
              Phone:{" "}
              <a href={`tel:${CONTRIBUTIONS.phone}`} className="whitespace-nowrap underline decoration-[#b07d2a] underline-offset-4">{CONTRIBUTIONS.phone}</a>
            </p>
          </div>

          <form onSubmit={submit} onChange={() => setChecked(false)} {...(PAYMENT.endpoint ? { action: PAYMENT.endpoint, method: "post" } : {})} className="grid gap-x-5 gap-y-6 rounded-2xl bg-[#fdf8ee] p-[clamp(1.25rem,3vw,2.5rem)] sm:grid-cols-2">
            <fieldset className="sm:col-span-2">
              <legend className={NAME}>I would like to contribute to</legend>
              <div className="flex flex-wrap gap-2">
                {CAUSES.map((c) => (
                  <label key={c.id} className="cursor-pointer">
                    <input type="radio" name="cause" value={c.id} checked={cause === c.id} onChange={() => setCause(c.id)} className="peer sr-only" />
                    <span className={cn("block rounded-full border border-[#2b1a10]/25 bg-white px-4 py-2", CHECKED)}>{c.name}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="sm:col-span-2">
              <legend className={NAME}>Amount</legend>
              <div className="flex flex-wrap items-stretch gap-2">
                {AMOUNTS.map((a) => (
                  <label key={a} className="cursor-pointer">
                    <input type="radio" name="suggested" value={a} checked={amount === String(a)} onChange={() => setAmount(String(a))} className="peer sr-only" />
                    <span className={cn("flex h-full items-center rounded-lg border border-[#2b1a10]/25 bg-white px-5 py-3 tabular-nums", CHECKED)}>{rupees(a)}</span>
                  </label>
                ))}
                <div className="relative min-w-[11rem] flex-1">
                  <span aria-hidden className="absolute top-1/2 left-4 -translate-y-1/2">₹</span>
                  <input name="amount" aria-label="Amount in rupees" placeholder="Other amount" inputMode="numeric" pattern="[1-9][0-9]{1,6}" title="An amount in whole rupees, at least 10" required maxLength={7} value={amount} onChange={(e) => setAmount(e.target.value.replace(/\D/g, ""))} className={cn(FIELD, "pl-9 tabular-nums")} />
                </div>
              </div>
            </fieldset>

            <Field name="name" label="Full name" required minLength={2} autoComplete="name" />
            <Field name="phone" label="Phone number" required type="tel" autoComplete="tel" pattern="[+]?[0-9 \-]{8,16}" title="A phone number, with the country code if it is outside India" />
            <Field name="email" label="Email address" required type="email" autoComplete="email" className="sm:col-span-2" />

            <fieldset>
              <legend className={NAME}>I am</legend>
              <div className="flex gap-2">
                {["Indian", "NRI"].map((k) => (
                  <label key={k} className="flex-1 cursor-pointer">
                    <input type="radio" name="resident" value={k} checked={nri === (k === "NRI")} onChange={() => setNri(k === "NRI")} className="peer sr-only" />
                    <span className={cn("block rounded-lg border border-[#2b1a10]/25 bg-white px-4 py-3 text-center", CHECKED)}>{k}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            {nri ? (
              <Field key="passport" name="passport" label="Passport number" required minLength={5} maxLength={20} autoComplete="off" />
            ) : (
              <Field key="pan" name="pan" label="PAN" required autoComplete="off" maxLength={10} pattern="[A-Za-z]{5}[0-9]{4}[A-Za-z]" title="Ten characters, such as ABCDE1234F" className="[&_input]:uppercase" />
            )}

            <Field name="address" label="Address" required autoComplete="street-address" className="sm:col-span-2" />
            <Field name="city" label="City / Town" required autoComplete="address-level2" />
            <Field name="state" label="State" required autoComplete="address-level1" />
            <Field name="pincode" label="PIN code" required autoComplete="postal-code" maxLength={10} />
            <Field name="country" label="Country" required autoComplete="country-name" defaultValue="India" />

            <Field name="gotram" label="Gotram" />
            <Field name="seva_date" label="Date" type="date" />
            <Field name="family_members" label="Family members" className="sm:col-span-2" />

            <div className="border-t border-[#2b1a10]/15 pt-6 sm:col-span-2">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <p>
                  {chosen.name}
                  <span className="block font-display text-[1.7rem] leading-tight text-[#7a3413] tabular-nums">{amount ? rupees(Number(amount)) : "₹0"}</span>
                </p>
                <button type="submit" className={SOLID}>Proceed to pay</button>
              </div>
              <div role="status">
                {checked && (
                  <p className="mt-5 rounded-lg border border-[#b07d2a]/50 bg-white p-4 leading-relaxed">
                    Online payment is not open on this page yet, and nothing has been charged or sent. To contribute today, please use the{" "}
                    <a href={PAYMENT.current} target="_blank" rel="noreferrer" className="underline decoration-[#b07d2a] underline-offset-4">Ashram’s current payment form</a> or call{" "}
                    <a href={`tel:${CONTRIBUTIONS.phone}`} className="whitespace-nowrap underline decoration-[#b07d2a] underline-offset-4">{CONTRIBUTIONS.phone}</a>.
                  </p>
                )}
              </div>
            </div>
          </form>
        </div>
        <p className={cn(WRAP, "mt-8 text-xs leading-relaxed text-[#2b1a10]/65")}>
          Cow and calf: “Cattle in Gurgaon” by Fred Cherrygarden, via Wikimedia Commons, resized (<a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer" className="underline">CC BY-SA 4.0</a>).
        </p>
      </section>
    </>
  );
}
