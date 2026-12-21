import Image from "next/image";
import { FORMS, rupees } from "@/constants/forms";
import { PRIVACY } from "@/constants/guidelines";
import { CONTACTS, SITE } from "@/constants/site";
import { cn } from "@/lib/cn";
import { SaptahDays } from "./SaptahDays";

/* The small pages: the year, how to reach us, the policies and the list of registrations. */
const X = "relative px-[var(--space-gutter)]";
const WRAP = "mx-auto max-w-[80rem]";
const TOP = "pt-[clamp(8rem,18svh,10.5rem)]";
const PAD = "py-[clamp(3rem,9svh,6rem)]";
const H1 = "text-[clamp(2.6rem,1.5rem+4.2vw,5.8rem)] leading-[1]! tracking-[-0.04em] text-balance";
const H2 = "text-[clamp(1.8rem,1.3rem+1.8vw,2.9rem)] leading-[1.1]! tracking-[-0.025em] text-balance";

/* ------------------------------------------------------------------ calendar */

const ALWAYS = [
  ["Every Thursday", "Annadana Seva", "/contributions"],
  ["Every Sunday", "Ayur Yogic camp", "/contributions"],
  ["Third Saturday of every month", "Zoom Satsang, 8 AM & 8 PM IST", "https://sgaissp.org/zoom-satsang-event-registration/"],
] as const;

/** The festivals in the order of the year, by the occasion each one keeps. */
const YEAR = [
  ["Chetna", "The first crop of the year", "/festivals/chetana", "#2f7a4d"],
  ["Dhwani", "Basant Panchami", "/festivals/dhwani", "#e0a31a"],
  ["Hara Ratri", "Shiv Ratri", "/festivals/maha-shivaratri", "#33488f"],
  ["Rang Panchami", "Holika Dahan, on the full moon", "/utsava/rang-panchami", "#e2622a"],
  ["Sai Ram", "Sri Rama Navami", "/utsava#sai-ram", "#d98a1f"],
  ["Saptah Utsavam & Gurupournima Mahotsavam", "The full moon of Ashada (July)", "/utsava#saptah-utsavam", "#b5452c"],
  ["Krsna", "The advent of the supreme", "/utsava#krsna", "#2d6f94"],
  ["Nava-Utsav", "Nine days of Navarathri", "/utsava/shakti-homam", "#b11d33"],
  ["Kushmanda Seva", "Maharnavami", "/utsava#kushmanda-seva", "#c56a12"],
  ["Kartika Vana Mahotsavam", "The month after Deepavali", "/utsava#kartika-vana-mahotsavam", "#6b7d22"],
  ["Sarva Dosha Nivarana Maha Yajna", "The last Sunday of December", "/sarva-dosha", "#7c2412"],
] as const;

export function Calendar() {
  return (
    <>
      <section data-tone="#fbf3e0" data-no-split aria-labelledby="ca-title" className={cn(X, TOP, "bg-[#fbf3e0] pb-[clamp(2.5rem,7svh,4.5rem)] text-[#33190c]")}>
        <div className={cn(WRAP, "grid items-end gap-x-16 gap-y-10 lg:grid-cols-[6fr_6fr]")}>
          <div>
            <p className="font-label text-sm tracking-[0.3em] text-[#a3561a] uppercase">Event Calendar</p>
            <h1 id="ca-title" className={cn(H1, "mt-4")}>A year at the Ashram</h1>
          </div>
          <ul>
            {ALWAYS.map(([when, what, href]) => (
              <li key={what} className="border-t border-[#33190c]/20 last:border-b">
                <a href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})} className="group flex items-center justify-between gap-4 py-3.5">
                  <span>
                    <span className="block text-[#a3561a]">{when}</span>
                    <span className="block text-[1.2rem] leading-snug">{what}</span>
                  </span>
                  <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <SaptahDays />

      <section data-tone="#fbf3e0" data-no-split aria-labelledby="ca-year" className={cn(X, PAD, "bg-[#fbf3e0] text-[#33190c]")}>
        <div className={WRAP}>
          <h2 id="ca-year" className={H2}>The festivals, in order</h2>
          <p className="mt-3 max-w-[40rem] leading-relaxed">Most follow the moon, so their dates change each year. The Ashram announces them; call <a href="tel:9095383940" className="whitespace-nowrap underline underline-offset-4">9095383940</a> to ask.</p>
          <ol className="mt-9 space-y-2">
            {YEAR.map(([name, when, href, colour], i) => (
              <li key={name} style={{ marginLeft: `min(${i * 2.1}%, ${i * 1.5}rem)` }}>
                <a href={href} className="group grid items-center gap-x-6 gap-y-1 rounded-full px-[clamp(1.5rem,3vw,2.5rem)] py-4 text-white transition hover:brightness-110 max-md:rounded-3xl md:grid-cols-[1fr_auto_1.5rem]" style={{ background: colour }}>
                  <span className="text-[clamp(1.2rem,1rem+0.8vw,1.7rem)] leading-tight tracking-[-0.015em]">{name}</span>
                  <span className="opacity-90">{when}</span>
                  <span aria-hidden className="transition-transform group-hover:translate-x-1 max-md:hidden">→</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ contact */

const MAILS = [
  ["The Ashram, utsavas and contributions", "saigeethaashram@gmail.com"],
  ["Yoga, Inner Balance, Sync with Nature", "sgalife.info@gmail.com"],
  ["The Curing Tree, health and wellness", "tct.tree@gmail.com"],
] as const;

export function Contact() {
  return (
    <section data-tone="#1b3a2b" data-no-split aria-labelledby="co-title" className="relative bg-[#1b3a2b] text-[#f5eeda]">
      <div className="grid lg:min-h-svh lg:grid-cols-[6fr_6fr]">
        <div className="px-[var(--space-gutter)] pt-[clamp(8rem,18svh,10.5rem)] pb-14">
          <h1 id="co-title" className={H1}>Come, sit with us</h1>
          <p className="mt-6 max-w-[26rem] text-[1.15rem] leading-relaxed">
            {SITE.name}
            <br />
            {SITE.address}
          </p>
          <a href="https://www.google.com/maps/search/?api=1&query=Sai+Geetha+Ashram+Medchal+Road+Hyderabad" target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-3 rounded-full bg-[#e8c27a] px-7 py-3 font-label text-sm tracking-[0.18em] text-[#1b3a2b] uppercase transition hover:bg-white">
            Find us on the map <span aria-hidden>→</span>
          </a>
          <h2 className="mt-12 text-[1.5rem] leading-tight!">Write to us</h2>
          <dl className="mt-3">
            {MAILS.map(([who, mail]) => (
              <div key={mail} className="border-t border-[#f5eeda]/20 py-3">
                <dt className="opacity-75">{who}</dt>
                <dd><a href={`mailto:${mail}`} className="text-[1.1rem] break-all underline-offset-4 hover:underline">{mail}</a></dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative min-h-[70svh]">
          <Image src="/images/inner-balance/grove-devotees.webp" alt="Devotees sitting under the trees of the Ashram" fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
      </div>
      <div className={cn(X, "bg-[#f5eeda] py-[clamp(3rem,8svh,5rem)] text-[#1b3a2b]")} data-tone="#f5eeda">
        <div className={WRAP}>
          <h2 className={H2}>Call about</h2>
          <ul className="mt-7 grid gap-px overflow-hidden rounded-[1.5rem] bg-[#1b3a2b]/15 sm:grid-cols-2 lg:grid-cols-4">
            {CONTACTS.map(([what, phone], i) => (
              <li key={what} className={cn("bg-white", i === 0 && "sm:col-span-2")}>
                <a href={`tel:${phone.replace("-", "")}`} className="block h-full p-6 transition-colors hover:bg-[#e8c27a]">
                  <span className="block">{what}</span>
                  <span className={cn("mt-2 block tracking-[-0.02em] tabular-nums", i ? "text-[1.5rem]" : "text-[clamp(1.9rem,1.4rem+1.8vw,2.9rem)] leading-none")}>{phone}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ privacy, terms, refunds */

export function Privacy() {
  return (
    <section data-tone="#f4f1ea" data-no-split aria-labelledby="pr-title" className={cn(X, TOP, "bg-[#f4f1ea] pb-[clamp(3rem,9svh,6rem)] text-[#2a2622]")}>
      <div className={cn(WRAP, "grid items-start gap-x-16 gap-y-10 lg:grid-cols-[4fr_7fr]")}>
        <div className="lg:sticky lg:top-32">
          <h1 id="pr-title" className="text-[clamp(2.2rem,1.5rem+2.4vw,3.8rem)] leading-[1.04]! tracking-[-0.03em]">Privacy, terms and refunds</h1>
          <nav aria-label="On this page" className="mt-7 flex flex-wrap gap-2 lg:flex-col lg:items-start">
            {[...PRIVACY.map((p) => [p.id, p.title]), ["forms", "Registration forms"]].map(([id, t]) => (
              <a key={id} href={`#${id}`} className="rounded-full border border-[#2a2622]/25 px-5 py-2 transition-colors hover:bg-[#2a2622] hover:text-white">{t}</a>
            ))}
          </nav>
        </div>
        <div className="space-y-4">
          {PRIVACY.map((p) => (
            <article key={p.id} id={p.id} className="scroll-mt-28 rounded-[1.5rem] bg-white p-[clamp(1.5rem,4vw,3rem)]">
              <h2 className="text-[1.7rem] leading-tight!">{p.title}</h2>
              <div className="mt-4 space-y-4 leading-[1.75]">
                {p.text.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>
            </article>
          ))}
          <article id="forms" className="scroll-mt-28 rounded-[1.5rem] bg-[#2a2622] p-[clamp(1.5rem,4vw,3rem)] text-white">
            <h2 className="text-[1.7rem] leading-tight!">Registration forms</h2>
            <div className="mt-4 space-y-4 leading-[1.75]">
              <p>When you send a registration or contribution form, the details you type in it are sent to the Ashram so that it can arrange your registration and contact you.</p>
              <p>Payments are made on the page of PayU, the payment gateway. Your card or bank details are typed there and never reach this website.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ every registration */

const GROUPS = [
  ["Yajnas and festivals", "#7c2412", ["saptah-homam", "nava-utsav", "rang-panchami"]],
  ["Inner balance and learning", "#1f4d63", ["shwasa-dhyana-kriya", "bhagavad-gita", "plug-in", "yoga-teacher-training"]],
  ["The Curing Tree", "#2f6a45", ["new-life", "taming-the-toxins", "ph-balance", "extra-services"]],
] as const;

export function RegisterHub() {
  return (
    <section data-tone="#f7efe0" data-no-split aria-labelledby="rh-title" className={cn(X, TOP, "bg-[#f7efe0] pb-[clamp(3rem,9svh,6rem)] text-[#2b1a10]")}>
      <div className={WRAP}>
        <h1 id="rh-title" className={H1}>Register</h1>
        <p className="mt-4 text-[1.15rem]">Choose what you would like to join.</p>
        {GROUPS.map(([title, colour, ids]) => (
          <div key={title} className="mt-12">
            <h2 className="text-[1.5rem] leading-tight!" style={{ color: colour }}>{title}</h2>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {ids.map((id) => {
                const f = FORMS.find((x) => x.id === id)!;
                const from = f.fee ?? (f.items ? Math.min(...f.items.map((i) => i.price)) : 0);
                return (
                  <li key={id}>
                    {/* a ticket: the torn edge is a dashed line with two notches */}
                    <a href={`/register/${id}`} className="group flex h-full min-h-[13rem] flex-col overflow-hidden rounded-2xl text-white transition-transform hover:-translate-y-1" style={{ background: colour }}>
                      <span className="flex-1 p-5 text-[1.4rem] leading-tight tracking-[-0.015em]">{f.title}</span>
                      <span className="relative flex items-center justify-between border-t-2 border-dashed border-white/40 px-5 py-4 before:absolute before:-top-2.5 before:-left-2.5 before:size-5 before:rounded-full before:bg-[#f7efe0] after:absolute after:-top-2.5 after:-right-2.5 after:size-5 after:rounded-full after:bg-[#f7efe0]">
                        {f.interestOnly ? "Dates to be announced" : from ? `From ${rupees(from)}` : "Open the form"}
                        <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
        <p className="mt-12 border-t border-[#2b1a10]/20 pt-6">
          To give to Annadana, Gau Seva, the Dhuni and other causes, go to <a href="/contributions" className="underline underline-offset-4">Contributions</a>.
        </p>
      </div>
    </section>
  );
}
