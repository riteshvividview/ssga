"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, SplitText, useGSAP } from "@/animations/gsap";
import { useChapter } from "@/animations/scroll/useChapter";
import { REVEAL_EVENT, isRevealed } from "@/components/layout/PageLoader";
import { GARDENER, GURU_PARENT, UTTARA_TONES, VOICE } from "@/constants/uttaradhikari";
import { cn } from "@/lib/cn";
import { SevenFlames, TwoLotuses } from "./Drawings";
import { FlowerSpiral } from "./FlowerSpiral";
import { BIG, BIG_SIZE, Cue, GUTTER, IMG, READ, StillFlower } from "./shared";

const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Her portrait at the homa inside a garland, strings of flowers on both sides. */
export function ThresholdSection() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    (_, contextSafe) => {
      if (still()) return;
      let split: SplitText | undefined;
      const start = contextSafe!(() => {
        split = SplitText.create(ref.current!.querySelector("h1"), { type: "chars", mask: "chars" });
        gsap.from(split.chars, { yPercent: 110, duration: 1.1, ease: "expo.out", stagger: 0.03, delay: 1 });
        gsap.from("[data-sub]", { autoAlpha: 0, y: 12, duration: 0.9, ease: "power3.out", delay: 1.6 });
        gsap.from("[data-portrait] img", { scale: 1.22, duration: 3.2, ease: "power2.out" });
      });
      if (isRevealed()) start();
      else window.addEventListener(REVEAL_EVENT, start, { once: true });
      return () => {
        window.removeEventListener(REVEAL_EVENT, start);
        split?.revert();
      };
    },
    { scope: ref },
  );
  return (
    <section
      ref={ref}
      id="threshold"
      data-tone={UTTARA_TONES.jasmine}
      aria-label="Uttaradhikari"
      className="relative flex min-h-svh flex-col items-center overflow-x-clip pt-[max(15svh,6.5rem)] pb-[7svh] text-center text-[#6d0d14]"
    >
      <div data-portrait data-petals="arch" className="relative aspect-[0.78] h-[min(52svh,94vw)]">
        {/* threads the flower strings hang from (same places as in formations.ts) */}
        {[1.8, 2.4, 3, 3.6].flatMap((x) => [x, -x]).map((x) => (
          <i key={x} aria-hidden className="petal-thread absolute bottom-[104%] h-[30svh] w-px bg-[#6d0d14]/35 max-md:hidden" style={{ left: `${50 + x * 50}%` }} />
        ))}
        <StillFlower name="arch" />
        <div className="absolute inset-0 overflow-hidden rounded-t-full">
          <Image src={`${IMG}havan.jpg`} alt="Ma Srikeerthi makes an offering into the homa fire" fill priority sizes="(min-width: 768px) 28rem, 74vw" className="object-cover object-[60%_12%]" />
        </div>
      </div>
      <h1 data-no-split className="relative z-30 mt-[7svh] text-[clamp(2.7rem,1.2rem+6.2vw,7rem)] leading-[0.98] tracking-[-0.035em]">
        Ma Srikeerthi
      </h1>
      <p data-sub className="relative z-30 mt-4 font-label text-sm uppercase tracking-[0.3em]">
        Uttaradhikari
      </p>
    </section>
  );
}

/** Daughter and disciple. */
export function ParentSection() {
  return (
    <section data-tone={UTTARA_TONES.jasmine} aria-label="Daughter and disciple" className={cn("relative text-[#6d0d14]", GUTTER)}>
      <div className="relative z-30 mx-auto grid max-w-[88rem] gap-10 pt-[12svh] pb-[20svh] md:grid-cols-12 md:items-end">
        <h2 className={cn(BIG, BIG_SIZE, "md:col-span-7")}>{GURU_PARENT[0]}</h2>
        <div className="md:col-span-4 md:col-start-9">
          <TwoLotuses tone={UTTARA_TONES.jasmine} className="mb-8 w-full max-w-[26rem] max-md:mx-auto max-md:max-w-[17rem]" />
          <p className={cn(READ, "text-[#4a1512]")}>{GURU_PARENT[1]}</p>
        </div>
      </div>
    </section>
  );
}

/** Out of myriads of flowers the gardener chooses one. */
export function GardenerSection() {
  const ref = useRef<HTMLElement>(null);
  // the spiral is drawn from its centre outwards while the section rises into view
  useGSAP(
    () => {
      if (still()) return;
      gsap
        .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: ref.current, start: "top 42%", end: "top -40%", scrub: 0.6 } })
        .fromTo("[data-arm]", { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1 }, 0)
        .fromTo("[data-ring]", { opacity: 0 }, { opacity: 1, duration: 0.3, stagger: 0.13 }, 0.05);
    },
    { scope: ref },
  );
  useChapter(ref, (tl, q) => {
    const [a, b, c] = q("[data-line]");
    const rise = { autoAlpha: 1, y: 0, duration: 0.07 };
    const leave = { autoAlpha: 0, y: -40, duration: 0.07 };
    tl.to(a!, leave, 0.2)
      .fromTo(b!, { autoAlpha: 0, y: 40 }, rise, 0.34)
      .to(b!, leave, 0.61)
      .fromTo(c!, { autoAlpha: 0, y: 40 }, rise, 0.7)
      .fromTo(q("[data-halo]"), { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.3 }, 0.25);
    tl.to(q("[data-spiral]"), { opacity: 0.6, duration: 0.2 }, 0.3);
  });
  return (
    <section ref={ref} data-tone={UTTARA_TONES.kumkum} aria-label="The chosen flower" className="relative h-[360svh] text-[#fff1da]">
      <Cue to="none" span={0.6} className="top-0" />
      <Cue to="bloom" on="#bloom" span={0.9} className="top-[42%]" />
      <div className="sticky top-0 h-svh overflow-hidden [mask-image:linear-gradient(to_bottom,transparent_2%,black_26%,black_74%,transparent_98%)]">
        {/* turns very slowly; quiet behind the words and the marigold, fades out at the section's edges */}
        <div data-spiral className="absolute top-[39%] left-1/2 size-[max(112vw,150svh)] -translate-x-1/2 -translate-y-1/2 [mask-image:radial-gradient(closest-side,rgb(0_0_0/0.1)_18%,black_52%)]">
          <FlowerSpiral className="motif-turn h-full w-full" />
        </div>
        <div id="bloom" className="absolute top-[39%] left-1/2 size-[min(54svh,78vw)] -translate-x-1/2 -translate-y-1/2">
          <div data-halo className="absolute -inset-[60%] bg-[radial-gradient(closest-side,rgba(255,170,70,0.42),rgba(255,120,40,0.14)_55%,transparent)]" />
          <StillFlower name="bloom" />
        </div>
      </div>
      {/* the words live above the petals, so they pin on a layer of their own */}
      <div className="pointer-events-none absolute inset-0 z-30">
        <div className="sticky top-0 h-svh" data-no-split>
          {GARDENER.map((line, i) => (
            <p
              key={line}
              data-line
              className={cn(
                BIG,
                "absolute inset-x-[var(--space-gutter)] mx-auto text-center",
                i === 0
                  ? "top-1/2 max-w-[18ch] -translate-y-1/2 text-[clamp(2.2rem,1.2rem+4.6vw,6rem)] leading-[1.04]! [text-shadow:0_0_14px_#56090F,0_0_44px_#56090F]"
                  : "bottom-[6svh] max-w-[26ch] text-[clamp(1.45rem,1rem+1.7vw,2.7rem)] leading-[1.22]! md:max-w-[44ch]",
              )}
            >
              {line}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Her voice, her word, her nature. */
export function VoiceSection() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (still()) return;
      gsap.fromTo("[data-drift]", { yPercent: -5 }, { yPercent: 5, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } });
    },
    { scope: ref },
  );
  return (
    <section ref={ref} data-tone={UTTARA_TONES.kumkum} aria-label="Her voice" className="relative overflow-x-clip text-[#fff1da]">
      <Cue to="none" span={0.6} className="top-0" />
      <div className="relative md:min-h-[118svh]">
        {/* the night around her is lifted into the kumkum of the page */}
        <div
          data-drift
          className="relative aspect-[4/5] w-full mix-blend-lighten [mask-image:radial-gradient(72%_46%_at_50%_46%,black_40%,transparent)] md:absolute md:top-[2svh] md:right-0 md:aspect-auto md:h-[108svh] md:w-[68vw]"
        >
          <Image src={`${IMG}singing.jpg`} alt="Ma Srikeerthi sings with closed eyes" fill sizes="(min-width: 768px) 68vw, 100vw" className="object-cover object-[46%_30%]" />
        </div>
        <div className={cn("relative z-30 -mt-[14svh] md:mt-0 md:w-[46vw] md:pt-[24svh]", GUTTER)}>
          <h2 className={cn(BIG, "text-[clamp(1.6rem,1.1rem+1.8vw,2.7rem)]")}>{VOICE.song}</h2>
          <p className={cn(READ, "mt-10 max-w-[30rem]")}>{VOICE.word}</p>
          <p className={cn(READ, "mt-6 max-w-[30rem]")}>{VOICE.mother}</p>
        </div>
      </div>
      <div className={cn("relative z-30 mx-auto max-w-[88rem] pt-[12svh] pb-[20svh]", GUTTER)}>
        <SevenFlames tone={UTTARA_TONES.kumkum} className="mx-auto mb-8 h-[42svh] md:absolute md:top-[6svh] md:right-[6%] md:mb-0 md:h-[72svh]" />
        <p data-no-split className={READ}>
          {VOICE.virtues[0]}{" "}
          <span className="my-6 block max-w-[10em] font-display text-[clamp(2rem,1rem+4.6vw,5.6rem)] leading-[1.08] tracking-[-0.03em] text-balance text-[#ffc766]">{VOICE.virtues[1]}</span>{" "}
          {VOICE.virtues[2]}
        </p>
        <p className={cn(READ, "mt-10 max-w-[34rem]")}>{VOICE.ashram}</p>
      </div>
    </section>
  );
}
