import Image from "next/image";
import type { ReactNode } from "react";
import { ATTRACTION, CERTIFICATION, CURRICULUM, KIDS, STAY_LEAD, TEACHER, VACATION, YOGA, YOGA_CONTACT, YOGA_DIR, YOGA_ROUTES } from "@/constants/yoga";
import { cn } from "@/lib/cn";

/*
 * Yoga: a programme of the Ashram, never its look. Seven pages, each with a layout of its own:
 * three doors (hub), a road to teaching, a day from dawn to lights out (certification), nine
 * subjects (curriculum), two halves (VSK and Plug-in), a child's scrapbook, and a quiet holiday.
 */
const X = "relative px-[var(--space-gutter)]";
const WRAP = "mx-auto max-w-[80rem]";
const PAD = "py-[clamp(3rem,9svh,6rem)]";
const TOP = "pt-[clamp(8rem,18svh,10.5rem)]";
const H1 = "text-[clamp(2.5rem,1.5rem+3.8vw,5.2rem)] leading-[1.02]! tracking-[-0.035em] text-balance";
const H2 = "text-[clamp(1.8rem,1.3rem+1.8vw,2.9rem)] leading-[1.1]! tracking-[-0.025em] text-balance";
const LABEL = "font-label text-sm tracking-[0.28em] uppercase";
const PILL = "inline-flex items-center justify-center gap-3 rounded-full px-7 py-3 font-label text-sm tracking-[0.18em] uppercase transition";

const Back = ({ to, children, className }: { to: string; children: ReactNode; className?: string }) => (
  <a href={to} className={cn("font-label text-sm tracking-[0.18em] uppercase underline-offset-8 hover:underline", className)}>
    <span aria-hidden>← </span>
    {children}
  </a>
);
const Call = ({ className }: { className?: string }) => (
  <p className={className}>
    Contact : <a href={`tel:${YOGA_CONTACT.phone}`} className="whitespace-nowrap underline underline-offset-4">{YOGA_CONTACT.phone}</a>
    <br />
    Email : <a href={`mailto:${YOGA_CONTACT.email}`} className="underline underline-offset-4">{YOGA_CONTACT.email}</a>
  </p>
);

/* ------------------------------------------------------------------ hub: three doors */

export function YogaHub() {
  return (
    <>
      <section data-tone="#fbf1dd" data-no-split aria-labelledby="y-title" className={cn(X, TOP, "bg-[#fbf1dd] pb-[clamp(2.5rem,7svh,4.5rem)] text-[#3a2412]")}>
        <div className={cn(WRAP, "grid items-end gap-x-16 gap-y-8 md:grid-cols-[7fr_5fr]")}>
          <div>
            <p className={cn(LABEL, "text-[#b4561b]")}>{YOGA.sub}</p>
            <h1 id="y-title" className={cn(H1, "mt-4")}>
              <span className="block font-serif text-[0.5em] leading-[1.3] text-[#b4561b] italic">{YOGA.title[0]}</span>
              {YOGA.title[1]}
            </h1>
          </div>
          <p className="leading-[1.75] text-pretty">{YOGA.text}</p>
        </div>
      </section>

      <section data-tone="#fbf1dd" aria-labelledby="y-choose" className={cn(X, "bg-[#fbf1dd] pb-[clamp(3rem,9svh,6rem)] text-[#3a2412]")}>
        <div className={WRAP}>
          <h2 id="y-choose" className="text-center font-serif text-[clamp(1.4rem,1.1rem+1.2vw,2.1rem)] italic">{YOGA.choose}</h2>
          <ul className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-3">
            {YOGA.classes.map((c, i) => (
              <li key={c.name} className={cn("group relative text-center", i === 1 && "md:mt-14")}>
                <div className="overflow-hidden rounded-t-full rounded-b-2xl">
                  <Image src={c.image} alt={c.alt} width={768} height={1000} priority={i === 0} sizes="(min-width: 768px) 26rem, 92vw" className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <h3 className="mt-6 text-[1.7rem] max-md:text-[1.45rem] leading-tight! tracking-[-0.02em] text-[#b4561b]">{c.name}</h3>
                <p className="mx-auto mt-2 max-w-[20rem] leading-relaxed">{c.text}</p>
                <a href={c.href} aria-label={`Read more: ${c.name}`} className={cn(PILL, "mt-5 bg-[#b4561b] text-white after:absolute after:inset-0 hover:bg-[#8f4213]")}>
                  Read more <span aria-hidden>→</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section data-tone="#b4561b" data-no-split aria-label="Contact" className={cn(X, "bg-[#b4561b] py-10 text-white")}>
        <div className={cn(WRAP, "flex flex-wrap items-center justify-between gap-6")}>
          <Call className="leading-relaxed" />
          <a href={YOGA_ROUTES.register} className={cn(PILL, "bg-white text-[#8f4213] hover:bg-[#fbf1dd]")}>Register <span aria-hidden>→</span></a>
        </div>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ teacher training: the road */

export function TeacherTraining() {
  return (
    <>
      <section data-tone="#16241b" data-no-split aria-labelledby="t-title" className="relative flex min-h-svh flex-col justify-end overflow-hidden bg-[#16241b] text-white">
        <Image src="/images/yoga/yttp-hero.webp" alt="A yoga class seated in meditation on red durries under the trees of the Ashram" fill priority sizes="100vw" className="object-cover object-[60%_60%]" />
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgba(14,24,18,0.95)_0%,rgba(14,24,18,0.7)_40%,rgba(14,24,18,0.15)_75%)]" />
        <div className={cn(X, "pt-40 pb-[clamp(2.5rem,8svh,5rem)]")}>
          <div className={WRAP}>
            <Back to={YOGA_ROUTES.hub}>Yoga</Back>
            <h1 id="t-title" className={cn(H1, "mt-6 max-w-[13em]")}>{TEACHER.name}</h1>
            <p className="mt-4 font-serif text-[1.3rem] text-[#f1d9a4] italic max-md:text-[1.1rem]">{TEACHER.lead}</p>
            <p className="mt-2 text-white/85">{TEACHER.sub}</p>
            <a href={YOGA_ROUTES.register} className={cn(PILL, "mt-7 bg-[#f1d9a4] text-[#16241b] hover:bg-white")}>Registration <span aria-hidden>→</span></a>
          </div>
        </div>
      </section>

      <section data-tone="#f4f0e2" aria-label="About the training" className={cn(X, PAD, "bg-[#f4f0e2] text-[#16241b]")}>
        <div className={cn(WRAP, "max-w-[56rem] text-center")}>
          <p className="text-[clamp(1.15rem,1rem+0.7vw,1.5rem)] leading-[1.7] text-pretty max-md:text-base max-md:leading-[1.65]">{TEACHER.text}</p>
          <p className="mt-6 font-serif text-[1.3rem] text-[#8a5a12] italic max-md:text-[1.1rem]">{TEACHER.after}</p>
          <div className="mt-8 flex justify-center gap-6">
            <Image src={`${YOGA_DIR}ryt-200.webp`} alt="Registered Yoga Teacher, RYT 200, Yoga Alliance" width={225} height={225} className="size-24 rounded-full" />
            <Image src={`${YOGA_DIR}threesandhya.webp`} alt="Threesandya Yogalaya" width={225} height={225} className="size-24 rounded-full" />
          </div>
        </div>
      </section>

      <section data-tone="#dfe7d3" aria-labelledby="t-embark" className={cn(X, PAD, "bg-[#dfe7d3] text-[#16241b]")}>
        <div className={cn(WRAP, "grid gap-x-16 gap-y-10 lg:grid-cols-[4fr_7fr]")}>
          <div>
            <h2 id="t-embark" className={H2}>{TEACHER.embark.title}</h2>
            <p className="mt-5 leading-[1.75]">{TEACHER.embark.text}</p>
          </div>
          <ol className="relative border-l-2 border-dashed border-[#2f6a45]/50">
            {TEACHER.paths.map((p, i) => (
              <li key={p.name} className="relative pb-10 pl-10 last:pb-0">
                <span aria-hidden className="absolute top-0 left-0 grid size-11 -translate-x-1/2 place-items-center rounded-full bg-[#2f6a45] font-display text-lg text-white">{i + 1}</span>
                <h3 className="text-[1.7rem] max-md:text-[1.4rem] leading-[1.25]! tracking-[-0.02em]">{p.name}</h3>
                {p.text.map((t) => (
                  <p key={t} className="mt-2 max-w-[36rem] leading-[1.7]">{t}</p>
                ))}
                {"href" in p && <a href={p.href} className="mt-3 inline-block border-b border-[#2f6a45] pb-0.5 font-label text-sm tracking-[0.18em] text-[#2f6a45] uppercase">{p.link} <span aria-hidden>→</span></a>}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section data-tone="#f4f0e2" aria-label="Teachers" className={cn(X, PAD, "bg-[#f4f0e2] text-[#16241b]")}>
        <ul className={cn(WRAP, "grid gap-10 md:grid-cols-3")}>
          {TEACHER.people.map((p) => (
            <li key={p.name} className="text-center">
              <Image src={p.image} alt={p.name} width={400} height={400} sizes="11rem" className="mx-auto size-44 rounded-full object-cover object-top ring-4 ring-white" />
              <h2 className="mt-5 text-[1.5rem] leading-tight!">{p.name}</h2>
              <p className="mt-1 text-[#8a5a12]">{p.role}</p>
              <p className="mx-auto mt-3 max-w-[22rem] leading-[1.7]">{p.text}</p>
              {"link" in p && <a href={p.link[1]} aria-label={`Know more: ${p.name}`} className="mt-3 inline-block underline underline-offset-4">{p.link[0]}</a>}
            </li>
          ))}
        </ul>
      </section>

      <section data-tone="#16241b" data-no-split aria-labelledby="t-touch" className={cn(X, "bg-[#16241b] py-12 text-white")}>
        <div className={cn(WRAP, "flex flex-wrap items-center justify-between gap-6")}>
          <div>
            <h2 id="t-touch" className="text-[1.6rem] leading-tight!">Get in touch and visit us.</h2>
            <p className="mt-2 text-white/75">The next course dates will be announced by the Ashram.</p>
            <Call className="mt-3 leading-relaxed" />
          </div>
          <a href={YOGA_ROUTES.register} className={cn(PILL, "bg-[#f1d9a4] text-[#16241b] hover:bg-white")}>Registration <span aria-hidden>→</span></a>
        </div>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ certification: one day */

/** The colour of the sky at each step of the day, from before sunrise to lights out. */
const SKY = ["#3b3a5e", "#b8674a", "#e39a56", "#f3c777", "#f7dc9c", "#f9e7b8", "#fbf0cf", "#fbf0cf", "#f9e7b8", "#f7dc9c", "#f0b968", "#cf7a4a", "#5a4a70", "#262848"];
const DARK = new Set([0, 1, 11, 12, 13]);

export function Certification() {
  const c = CERTIFICATION;
  return (
    <>
      <section data-tone="#fdf6e8" data-no-split aria-labelledby="c-title" className={cn(X, TOP, "bg-[#fdf6e8] pb-[clamp(3rem,8svh,5rem)] text-[#2e2431]")}>
        <div className={cn(WRAP, "grid items-center gap-x-16 gap-y-10 md:grid-cols-[7fr_5fr]")}>
          <div>
            <Back to={YOGA_ROUTES.teacher}>{TEACHER.name}</Back>
            <h1 className={cn(H1, "mt-6")} id="c-title">{c.title}</h1>
            <h2 className={cn(LABEL, "mt-8 text-[#a14f2c]")}>Eligibility</h2>
            <ul className="mt-3 divide-y divide-[#2e2431]/15 border-y border-[#2e2431]/15">
              {c.eligibility.map((e) => (
                <li key={e} className="py-3 text-[1.1rem]">{e}</li>
              ))}
            </ul>
            <p className="mt-5 leading-[1.75] text-pretty">{c.intended}</p>
          </div>
          <figure className="mx-auto max-w-[21rem] rotate-2 bg-white p-4 shadow-[0_30px_60px_-30px_rgba(46,36,49,0.5)]">
            <Image src={`${YOGA_DIR}certificate.webp`} alt="The certificate given after the 200 hours training" width={724} height={1024} priority sizes="21rem" className="w-full" />
            <figcaption className="pt-3 text-center font-serif italic">Certificate</figcaption>
          </figure>
        </div>
      </section>

      <section data-tone="#2e2431" aria-labelledby="c-benefits" className={cn(X, PAD, "bg-[#2e2431] text-white")}>
        <div className={WRAP}>
          <h2 id="c-benefits" className={H2}>Program benefits</h2>
          <ul className="mt-8 grid gap-x-12 gap-y-8 md:grid-cols-2">
            {c.benefits.map((b, i) => (
              <li key={b} className="flex gap-5">
                <span aria-hidden className="font-display text-[2.2rem] leading-none text-[#f0b968]">{i + 1}</span>
                <p className="leading-[1.7]">{b}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section data-tone="#fdf6e8" aria-labelledby="c-day" className={cn(X, PAD, "bg-[#fdf6e8] text-[#2e2431]")}>
        <div className={WRAP}>
          <h2 id="c-day" className={cn(H2, "text-center")}>Daily schedule</h2>
          <ol data-no-split className="mx-auto mt-9 max-w-[58rem] overflow-hidden rounded-[2rem]">
            {c.day.map(([time, what], i) => (
              <li key={time} style={{ background: SKY[i] }} className={cn("grid gap-x-8 gap-y-1 px-[clamp(1.25rem,4vw,3rem)] py-4 sm:grid-cols-[13rem_1fr]", DARK.has(i) ? "text-white" : "text-[#2e2431]")}>
                <span className="tabular-nums opacity-85">{time}</span>
                <span className="text-[1.08rem] leading-snug">{what}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section data-tone="#f3e6d2" aria-label="Guidelines" className={cn(X, PAD, "bg-[#f3e6d2] text-[#2e2431]")}>
        <div className={cn(WRAP, "grid gap-x-16 gap-y-12 md:grid-cols-2")}>
          <div>
            <h2 className={H2}>Guidelines</h2>
            <p className="mt-4 leading-[1.7]">{c.guidelinesLead}</p>
            <ul className="mt-5 space-y-3">
              {c.guidelines.map((g) => (
                <li key={g} className="border-l-2 border-[#a14f2c] pl-4 leading-[1.6]">{g}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={H2}>Students Responsibilities</h2>
            <ul className="mt-5 space-y-3">
              {c.duties.map((g) => (
                <li key={g} className="border-l-2 border-[#a14f2c] pl-4 leading-[1.6]">{g}</li>
              ))}
            </ul>
            {c.notes.map(([h, t]) => (
              <div key={h} className="mt-8">
                <h3 className="text-[1.3rem] leading-tight!">{h}</h3>
                <p className="mt-2 leading-[1.7]">{t}</p>
              </div>
            ))}
          </div>
        </div>
        <div className={cn(WRAP, "mt-12 flex flex-wrap items-center justify-between gap-5 border-t border-[#2e2431]/20 pt-8")}>
          <Back to={YOGA_ROUTES.teacher}>Back</Back>
          <a href={YOGA_ROUTES.register} className={cn(PILL, "bg-[#a14f2c] text-white hover:bg-[#2e2431]")}>Register <span aria-hidden>→</span></a>
        </div>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ curriculum: nine subjects */

export function Curriculum() {
  return (
    <section data-tone="#f5f2ea" aria-labelledby="cu-title" className={cn(X, TOP, "bg-[#f5f2ea] pb-[clamp(3rem,9svh,6rem)] text-[#1f2b2b]")}>
      <div className={WRAP}>
        <Back to={YOGA_ROUTES.teacher}>{TEACHER.name}</Back>
        <h1 id="cu-title" data-no-split className={cn(H1, "mt-6")}>Curriculum</h1>
        <p className="mt-4 max-w-[38rem] text-[1.1rem] leading-relaxed">{TEACHER.paths[1].text[0]}</p>
        <ol className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CURRICULUM.map((s, i) => (
            <li key={s.name} className={cn("flex flex-col overflow-hidden rounded-[1.5rem] bg-white", i === 2 && "lg:row-span-2", i === 7 && "md:col-span-2", (i === 6 || i === 7) && "lg:col-span-2 lg:flex-row")}>
              <Image src={s.image} alt={s.alt} width={900} height={600} priority={i < 3} sizes="(min-width: 1024px) 26rem, (min-width: 768px) 45vw, 92vw" className={cn("aspect-[16/10] w-full object-cover", (i === 6 || i === 7) && "lg:aspect-auto lg:w-1/2")} />
              <div className="p-6">
                <h2 data-no-split className="flex items-baseline gap-3 text-[1.5rem] leading-tight! tracking-[-0.02em]">
                  <span aria-hidden className="text-[1rem] text-[#37736c] tabular-nums">{i + 1}</span>
                  {s.name}
                </h2>
                {s.intro && <p className="mt-3 font-serif leading-relaxed text-[#37736c] italic">{s.intro}</p>}
                <ul className="mt-4 space-y-2 leading-[1.55]">
                  {s.list.map((l) => (
                    <li key={l} className="border-t border-[#1f2b2b]/10 pt-2 first:border-0 first:pt-0">{l}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-5">
          <Back to={YOGA_ROUTES.teacher}>Back</Back>
          <a href={YOGA_ROUTES.register} className={cn(PILL, "bg-[#37736c] text-white hover:bg-[#1f2b2b]")}>Register <span aria-hidden>→</span></a>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ VSK and Plug-in: two halves */

export function Attraction() {
  return (
    <section data-tone="#14221a" data-no-split aria-labelledby="a-title" className="relative bg-[#14221a] text-white">
      <div className={cn(X, TOP, "pb-10")}>
        <div className={cn(WRAP, "flex flex-wrap items-end justify-between gap-6")}>
          <div>
            <Back to={YOGA_ROUTES.teacher}>{TEACHER.name}</Back>
            <h1 id="a-title" className={cn(H1, "mt-6")}>Added Attraction</h1>
            <p className="mt-3 text-white/80">200 HR Yoga Teachers Training Programme Sai Geetha Ashram</p>
          </div>
          <a href={YOGA_ROUTES.register} className={cn(PILL, "bg-[#e9c46f] text-[#14221a] hover:bg-white")}>Register <span aria-hidden>→</span></a>
        </div>
      </div>
      <div className="grid md:grid-cols-2">
        {ATTRACTION.map((a) => (
          <article key={a.name} className="relative flex min-h-[78svh] flex-col justify-end overflow-hidden">
            <Image src={a.image} alt={a.alt} fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgba(10,18,13,0.94)_0%,rgba(10,18,13,0.7)_40%,rgba(10,18,13,0)_75%)]" />
            <div className="relative p-[clamp(1.5rem,4vw,3.5rem)]">
              <h2 className={H2}>{a.name}</h2>
              <p className="mt-4 max-w-[34rem] leading-[1.75] text-white/90">{a.text}</p>
              <a href={a.href} aria-label={`Read more: ${a.name}`} className={cn(PILL, "mt-6 border border-white/60 hover:bg-white hover:text-[#14221a]")}>Read more <span aria-hidden>→</span></a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ the rules of a stay */

function StayRules({ items, ink, accent }: { items: readonly string[]; ink: string; accent: string }) {
  return (
    <div style={{ color: ink }}>
      <h2 className={H2}>Guidelines</h2>
      <p className="mt-2 font-serif text-[1.15rem] italic">7 days Stay @ Sai Geetha Ashram</p>
      <p className="mt-4 max-w-[46rem] leading-[1.7]">{STAY_LEAD}</p>
      <ul className="mt-7 grid gap-x-12 gap-y-4 md:grid-cols-2">
        {items.map((g) => (
          <li key={g} className="flex gap-3 leading-[1.6]">
            <span aria-hidden className="mt-[0.55em] size-2 shrink-0 rounded-full" style={{ background: accent }} />
            {g}
          </li>
        ))}
      </ul>
      <p className="mt-8">
        The dates of the next camp are announced by the Ashram. To take part, call <a href={`tel:${YOGA_CONTACT.phone}`} className="whitespace-nowrap underline underline-offset-4">{YOGA_CONTACT.phone}</a> or write to{" "}
        <a href={`mailto:${YOGA_CONTACT.email}`} className="underline underline-offset-4">{YOGA_CONTACT.email}</a>.
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ children: the scrapbook */

const TILT = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2"];
const BRIGHT = ["#e4572e", "#1f8a70", "#2a6fb0", "#b23a78"];

export function LetsPlayYoga() {
  return (
    <>
      <section data-tone="#ffd45c" data-no-split aria-labelledby="k-title" className={cn(X, TOP, "overflow-hidden bg-[#ffd45c] pb-[clamp(3rem,8svh,5rem)] text-[#1d2d44]")}>
        <div className={cn(WRAP, "grid items-center gap-x-12 gap-y-10 md:grid-cols-[6fr_6fr]")}>
          <div>
            <Back to={YOGA_ROUTES.hub}>Yoga</Back>
            <h1 id="k-title" className="mt-6 text-[clamp(3rem,1.6rem+5.6vw,6.8rem)] leading-[0.95]! tracking-[-0.045em]">{KIDS.title}</h1>
            <p className="mt-5 max-w-[26rem] text-[1.2rem] leading-snug">{KIDS.lead}</p>
            <p className="mt-5 inline-block -rotate-2 rounded-full bg-[#1d2d44] px-5 py-2 text-white">{KIDS.age}</p>
          </div>
          <div className="relative mx-auto w-full max-w-[36rem]">
            <Image src={`${YOGA_DIR}${KIDS.photos[1][0]}.webp`} alt={KIDS.photos[1][1]} width={947} height={553} priority sizes="(min-width: 768px) 34rem, 92vw" className="w-[88%] -rotate-3 border-8 border-white shadow-xl" />
            <Image src={`${YOGA_DIR}${KIDS.photos[0][0]}.webp`} alt={KIDS.photos[0][1]} width={947} height={553} priority sizes="(min-width: 768px) 26rem, 70vw" className="relative -mt-[12%] ml-auto w-[68%] rotate-3 border-8 border-white shadow-xl" />
          </div>
        </div>
      </section>

      <section data-tone="#fffaf0" aria-label="Yoga for children" className={cn(X, PAD, "bg-[#fffaf0] text-[#1d2d44]")}>
        <div className={cn(WRAP, "grid gap-x-16 gap-y-8 md:grid-cols-[5fr_7fr]")}>
          <blockquote className="text-[clamp(1.6rem,1.2rem+1.6vw,2.5rem)] leading-[1.2] tracking-[-0.02em] text-[#e4572e]">{KIDS.quote}</blockquote>
          <div className="space-y-4 leading-[1.75] text-pretty">
            {KIDS.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section data-tone="#fffaf0" aria-labelledby="k-why" className={cn(X, "bg-[#fffaf0] pb-[clamp(3rem,9svh,6rem)] text-white")}>
        <div className={WRAP}>
          <h2 id="k-why" className={cn(H2, "text-[#1d2d44]")}>{KIDS.whyTitle}</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {KIDS.why.map(([h, t], i) => (
              <li key={h} className="rounded-[2rem] p-[clamp(1.5rem,3vw,2.5rem)]" style={{ background: BRIGHT[i] }}>
                <h3 className="text-[1.9rem] leading-tight! tracking-[-0.02em]">{h}</h3>
                <p className="mt-3 leading-[1.7]">{t}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section data-tone="#bfe3e0" aria-label="The camp" className={cn(X, PAD, "overflow-hidden bg-[#bfe3e0] text-[#1d2d44]")}>
        <div className={WRAP}>
          <ul className="grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-3">
            {KIDS.photos.slice(2).map(([f, alt], i) => (
              <li key={f} className={cn("bg-white p-2 pb-5 shadow-lg md:p-3 md:pb-8", TILT[i % 4])}>
                <Image src={`${YOGA_DIR}${f}.webp`} alt={alt} width={947} height={553} sizes="(min-width: 768px) 26rem, 45vw" className="aspect-[5/3] w-full object-cover" />
              </li>
            ))}
          </ul>
          <div className="mt-14 grid gap-x-12 gap-y-4 leading-[1.75] md:grid-cols-2">
            {KIDS.immerse.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section data-tone="#1d2d44" aria-labelledby="k-do" className={cn(X, PAD, "bg-[#1d2d44] text-white")}>
        <div className={cn(WRAP, "text-center")}>
          <p>{KIDS.tasks}</p>
          <h2 id="k-do" className={cn(H2, "mt-3")}>{KIDS.activitiesTitle}</h2>
          <ul className="mt-8 flex flex-wrap justify-center gap-3">
            {KIDS.activities.map((a, i) => (
              <li key={a} className={cn("rounded-full px-6 py-3 text-[1.15rem]", TILT[i % 4], i % 3 === 0 ? "bg-[#ffd45c] text-[#1d2d44]" : i % 3 === 1 ? "bg-white text-[#1d2d44]" : "bg-[#e4572e]")}>{a}</li>
            ))}
          </ul>
        </div>
      </section>

      <section data-tone="#fffaf0" aria-label="Guidelines" className={cn(X, PAD, "bg-[#fffaf0]")}>
        <div className={WRAP}>
          <StayRules items={KIDS.guidelines} ink="#1d2d44" accent="#e4572e" />
        </div>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ vacation */

export function YogaVacation() {
  return (
    <>
      <section data-tone="#12343b" data-no-split aria-labelledby="v-title" className="relative grid bg-[#12343b] text-white md:min-h-svh md:grid-cols-2">
        <div className="flex flex-col justify-center px-[var(--space-gutter)] pt-36 pb-12 md:py-32">
          <Back to={YOGA_ROUTES.hub}>Yoga</Back>
          <h1 id="v-title" className="mt-6 font-serif text-[clamp(3rem,1.8rem+5vw,6.2rem)] leading-[0.98]! tracking-[-0.03em] italic">{VACATION.title}</h1>
          <p className="mt-5 max-w-[28rem] text-[1.2rem] leading-relaxed">{VACATION.lead}</p>
          <p className="mt-4 text-[#f2c98a]">{VACATION.age}</p>
        </div>
        <div className="relative min-h-[60vw] md:min-h-0">
          <Image src={`${YOGA_DIR}meditation-deck.webp`} alt="A hand resting on a knee in meditation beside the water" fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
      </section>

      <section data-tone="#f2efe6" aria-labelledby="v-benefits" className={cn(X, PAD, "bg-[#f2efe6] text-[#12343b]")}>
        <div className={cn(WRAP, "grid gap-x-16 gap-y-10 md:grid-cols-[5fr_7fr]")}>
          <div className="space-y-4 text-[1.08rem] leading-[1.75]">
            {VACATION.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div>
            <h2 id="v-benefits" className={H2}>Benefits of Yoga</h2>
            <ul className="mt-5 grid border-t border-[#12343b]/20 sm:grid-cols-2 sm:gap-x-10">
              {VACATION.benefits.map((b) => (
                <li key={b} className="border-b border-[#12343b]/20 py-3.5 text-[1.15rem]">{b}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section data-tone="#f2efe6" aria-label="At the Ashram" className="relative bg-[#f2efe6] pb-[clamp(3rem,9svh,6rem)] text-[#12343b]">
        <ul tabIndex={0} aria-label="Photographs of practice at the Ashram; scroll sideways" className="flex snap-x gap-3 overflow-x-auto px-[var(--space-gutter)] pb-4">
          {VACATION.photos.map((n) => (
            <li key={n} className="w-[min(82vw,30rem)] shrink-0 snap-center">
              <Image src={`${YOGA_DIR}grove-practice-${n}.webp`} alt={n === 3 || n === 5 ? "Sadguruji leading the practice" : "Seekers in white practising together under the trees"} width={768} height={576} sizes="30rem" className="w-full rounded-xl" />
            </li>
          ))}
        </ul>
        <div className={cn(X, "mt-10")}>
          <div className={cn(WRAP, "grid gap-x-12 gap-y-4 leading-[1.75] md:grid-cols-2")}>
            {VACATION.immerse.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      <section data-tone="#12343b" aria-labelledby="v-do" className={cn(X, PAD, "bg-[#12343b] text-white")}>
        <div className={cn(WRAP, "grid gap-x-16 gap-y-8 md:grid-cols-[4fr_8fr]")}>
          <h2 id="v-do" className={H2}>{VACATION.activitiesTitle}</h2>
          <ol className="columns-1 gap-x-12 sm:columns-2">
            {VACATION.activities.map((a) => (
              <li key={a} className="break-inside-avoid border-b border-white/20 py-3.5 font-serif text-[1.25rem] italic">{a}</li>
            ))}
          </ol>
        </div>
      </section>

      <section data-tone="#f2efe6" aria-label="Guidelines" className={cn(X, PAD, "bg-[#f2efe6]")}>
        <div className={WRAP}>
          <StayRules items={VACATION.guidelines} ink="#12343b" accent="#b87a2c" />
        </div>
      </section>
    </>
  );
}
