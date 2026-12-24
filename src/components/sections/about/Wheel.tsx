"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger, useGSAP } from "@/animations/gsap";
import { EB_Garamond, Marcellus } from "next/font/google";
import { PLACES } from "@/constants/aboutUs";
import { cn } from "@/lib/cn";

/** Only for the words of this section (client's wish): a classic, temple-inscription face for the names, an old book face for the text. */
const nameFace = Marcellus({ subsets: ["latin"], weight: "400", display: "swap" });
const textFace = EB_Garamond({ subsets: ["latin"], weight: ["500"], display: "swap" });

const SRC = "/images/ashram/places/";
const STEP = 360 / PLACES.length;
const at = (deg: number, r: number) => {
  const a = (deg * Math.PI) / 180;
  return [+(500 + Math.cos(a) * r).toFixed(2), +(500 + Math.sin(a) * r).toFixed(2)] as const;
};

/** Dial of the wheel: hour and minute strokes, a ring of leaves, as on a clock without hands. */
function Dial({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1000 1000" aria-hidden className={className} fill="none" stroke="currentColor" strokeWidth={1}>
      <circle cx={500} cy={500} r={496} />
      <circle cx={500} cy={500} r={330} />
      <circle cx={500} cy={500} r={322} strokeOpacity={0.5} />
      <circle cx={500} cy={500} r={120} />
      {Array.from({ length: 180 }, (_, i) => {
        const long = i % 15 === 0;
        const [x1, y1] = at(i * 2, 496);
        const [x2, y2] = at(i * 2, long ? 462 : i % 3 === 0 ? 480 : 488);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={long ? 3 : 1} />;
      })}
      {Array.from({ length: 48 }, (_, i) => (
        <path key={i} transform={`rotate(${i * 7.5} 500 500)`} d="M822 500c-12-13-30-13-46 0c16 13 34 13 46 0zM776 500h34" strokeOpacity={0.75} />
      ))}
      {Array.from({ length: 24 }, (_, i) => (
        <path key={i} transform={`rotate(${i * 15} 500 500)`} d="M620 500c30-22 70-22 96 0c-26 22-66 22-96 0z" strokeOpacity={0.45} />
      ))}
    </svg>
  );
}

/** The six sacred places on one great wheel; it moves on, like a clock, as each place is read. */
export function WheelSection() {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const wheel = ref.current!.querySelector<HTMLElement>("[data-wheel]")!;
      const items = gsap.utils.toArray<HTMLElement>("[data-place]", ref.current!);
      const photos = gsap.utils.toArray<HTMLElement>("[data-photo]", ref.current!);
      const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const turn = gsap.quickTo(wheel, "rotation", { duration: still ? 0 : 0.9, ease: "power3.out" });
      const paint = () => {
        const vh = innerHeight;
        let n = 0;
        for (let i = 1; i < items.length; i++) {
          const p = gsap.utils.clamp(0, 1, (vh * 0.92 - items[i]!.getBoundingClientRect().top) / (vh * 0.62));
          n += p * p * (3 - 2 * p);
        }
        turn(-n * STEP);
        photos.forEach((ph, i) => (ph.style.opacity = String(1 - 0.55 * Math.min(1, Math.abs(i - n)))));
      };
      paint();
      ScrollTrigger.create({ trigger: ref.current, start: "top bottom", end: "bottom top", onUpdate: paint, onRefresh: paint });
      // phones: the piece of dial behind each photo turns with the scroll
      gsap.utils.toArray<HTMLElement>("[data-dial]", ref.current!).forEach((d) => {
        if (!still) gsap.fromTo(d, { rotation: 35 }, { rotation: -35, ease: "none", scrollTrigger: { trigger: d, start: "top bottom", end: "bottom top", scrub: true } });
      });
    },
    { scope: ref },
  );
  return (
    <div ref={ref} id="sacred-places" className="relative">
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden overflow-x-clip md:block">
        <div className="sticky top-0 h-svh [mask-image:linear-gradient(to_bottom,transparent,black_16%,black_84%,transparent)]">
          {/* hub of the wheel, left of the screen's edge */}
          <div data-wheel className="absolute top-[53%] left-[calc(25.5vw-var(--r))] size-0 [--r:42vw]">
            <Dial className="absolute top-1/2 left-1/2 size-[calc(var(--r)*2.82)] -translate-x-1/2 -translate-y-1/2 text-[#b9762f]/60" />
            {PLACES.map((p, i) => (
              <div key={p.id} className="absolute size-0" style={{ transform: `rotate(${i * STEP}deg) translateX(var(--r))` }}>
                <div data-photo className="absolute aspect-[4/5] w-[min(25vw,58svh)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[0.4rem] shadow-[0_2rem_4rem_-1.5rem_rgba(30,12,4,0.55)]">
                  <Image src={SRC + p.image} alt="" fill sizes="26vw" className="object-cover" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {PLACES.map((p) => (
        <section key={p.id} id={p.id} data-place data-tone={p.tone} aria-labelledby={`${p.id}-name`} className="relative px-[var(--space-gutter)]" style={{ color: p.ink }}>
          <div className="mx-auto flex max-w-[96rem] flex-col justify-center py-[11svh] max-md:py-12 md:min-h-[125svh] md:pl-[44vw]">
            <div className="relative mb-9 max-md:mb-7 md:hidden">
              <div className="absolute top-1/2 left-1/2 size-[190vw] -translate-x-1/2 -translate-y-1/2 [mask-image:radial-gradient(closest-side,black_60%,transparent_98%)]">
                <div data-dial className="size-full"><Dial className="size-full text-[#b9762f]/60" /></div>
              </div>
              <Image src={SRC + p.image} alt={p.alt} width={1121} height={1402} sizes="(min-width: 768px) 1px, 80vw" className="relative mx-auto w-[82%] rounded-[0.4rem]" />
            </div>
            <span className="sr-only max-md:hidden">{p.alt}</span>
            <h2 id={`${p.id}-name`} className="relative text-[clamp(2.3rem,1.3rem+3.6vw,5rem)] max-md:text-[2rem] leading-[1.14]! tracking-[-0.01em] text-balance" style={{ color: p.strong, ...nameFace.style }}>
              {p.name}
            </h2>
            {p.text.map((t) => (
              <p
                key={t}
                className={cn(
                  textFace.className,
                  // Garamond draws small: match the size the text had before
                  "relative mt-6 max-md:mt-4 max-w-[40rem] text-pretty [font-size-adjust:0.47]",
                  t[0] === "!" ? "text-[clamp(1.2rem,1rem+0.95vw,1.75rem)] leading-[1.34] max-md:text-[1.15rem]" : "text-[clamp(1.02rem,0.97rem+0.28vw,1.18rem)] leading-[1.62]",
                )}
              >
                {t.replace(/^!/, "")}
              </p>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
