"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/animations/gsap";
import { Eyebrow, Sanskrit } from "@/components/ui/Type";
import { Plate } from "@/components/ui/Plate";
import { useReveal } from "@/animations/gsap/useReveal";

/** A full page load on purpose: see Nav. */
const OUR_MASTER = "/our-master";

const TIMELINE = [
  ["1950s", "As a boy of twelve, Sadguruji lives in the forests of Kerala among the trees."],
  ["1973", "Dr. Sai Kumar Vyadhi Nivarana Ashram is founded at Padmarao Nagar, Secunderabad."],
  ["1987", "Sai Geetha Ashram is founded near Medchal. Over 500 sacred trees are planted."],
  ["1991", "The Navagraha Shanti Kund is kindled with sunlight. It has burned ever since."],
  ["2010", "Ma Srikeerthi is anointed Uttaradhikari, spiritual successor."],
] as const;

/** II · The Ashram: editorial, ivory, with Sadguruji's portrait. */
export function AshramSection() {
  const ref = useRef<HTMLElement>(null);
  useReveal(ref);

  // As the page colour turns green for Nature (BackgroundFlow: Nature's top travels from
  // 85% to 15% of the viewport), the ink and earth text lighten to ivory and soft gold.
  useGSAP(() => {
    const el = ref.current;
    const nature = document.getElementById("nature");
    if (!el || !nature) return;
    const mix = gsap.utils.interpolate;
    const paint = () => {
      const vh = window.innerHeight;
      const bg = gsap.utils.clamp(0, 1, (vh * 0.85 - nature.getBoundingClientRect().top) / (vh * 0.7));
      // switch quickly around the middle, so the text is never mid-grey on mid-green for long
      const p = gsap.utils.clamp(0, 1, (bg - 0.3) / 0.25);
      el.style.setProperty("--color-ink", mix("#1c1a16", "#f2ebdd", p));
      el.style.setProperty("--color-earth", mix("#73513a", "#eddcbd", p));
    };
    paint();
    const st = ScrollTrigger.create({ start: 0, end: "max", onUpdate: paint, onRefresh: paint });
    return () => st.kill();
  });

  return (
    <section
      ref={ref}
      id="ashram"
      data-tone="#F8F6F1"
      data-tone-early
      aria-label="The Ashram"
      className="relative overflow-hidden px-[var(--space-gutter)] pt-[calc(var(--space-section)*0.45)] pb-12 text-ink max-md:z-10 max-md:bg-[#F8F6F1] max-md:pb-8 max-md:pt-1"
    >
      <Sanskrit className="right-[-2rem] top-24 text-[12rem] text-earth/10 md:text-[20rem]">आश्रम</Sanskrit>

      <div className="mx-auto grid max-w-7xl items-center gap-16 max-md:gap-10 md:grid-cols-12">
        <div className="md:col-span-6 md:col-start-1">
          <div data-reveal>
            <Eyebrow className="text-earth">II · The Ashram</Eyebrow>
          </div>
          <h2 data-reveal className="mt-6 font-display text-[length:var(--text-h1)] font-light leading-[1.02]">
            A Sacred Grove of <em className="text-earth">Universal Harmony.</em>
          </h2>
          <p data-reveal className="mt-8 max-w-[var(--measure)] text-[length:var(--text-lead)] leading-relaxed text-ink/75 max-md:mt-6 max-md:text-base">
            Sai Geetha Ashram was established in 1987 by H.H. Sadguru Sri Sri Sri Sai Kumarji with a
            vision to serve humanity through the cosmic divine trees and rekindle our reverence for
            Mother Nature.
          </p>
          <p data-reveal className="mt-5 max-w-[var(--measure)] leading-relaxed text-ink/65 max-md:mt-4 max-md:text-base">
            At the heart of his teachings lies the message of oneness. The five elements—air, water,
            fire, ether and earth—unite us all, transcending the boundaries of faith. Here, devotion
            blossoms in the embrace of a sacred grove.
          </p>
        </div>

        {/* Sadguruji's portrait, large, with the book card on its corner */}
        <div data-reveal className="relative md:col-span-6 md:col-start-7 md:ml-auto md:w-[92%] max-md:mb-6">
          <Plate name="masterPortrait" className="aspect-square w-full rounded-sm shadow-[0_40px_80px_-30px_rgba(28,26,22,0.45)]" sizes="(max-width: 768px) 100vw, 42vw" />
          <div className="absolute -bottom-8 right-0 max-w-[15rem] border-l border-earth/40 bg-ivory/90 py-3 pl-5 pr-3 backdrop-blur-sm [--color-earth:#73513a] [--color-ink:#1c1a16] md:-right-6">
            <p className="font-display text-xl italic leading-snug text-ink">&ldquo;The Tree Master&rdquo;</p>
            <p className="mt-1 text-xs text-ink/60">The story of Sadguruji&apos;s forest years</p>
            <a href={OUR_MASTER} className="mt-3 inline-block border-b border-earth/50 pb-0.5 text-sm text-earth transition-colors hover:border-earth hover:text-ink">Our Master</a>
          </div>
        </div>
      </div>

      <ol className="mx-auto mt-14 grid max-w-7xl gap-10 border-t max-md:mt-8 max-md:gap-6 max-md:pt-8 border-earth/25 pt-10 md:grid-cols-5">
        {TIMELINE.map(([year, text]) => (
          <li data-reveal key={year}>
            <span className="font-display text-4xl font-light text-earth max-md:text-3xl">{year}</span>
            <p className="mt-3 text-sm leading-relaxed max-md:mt-1.5 text-ink/70">{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
