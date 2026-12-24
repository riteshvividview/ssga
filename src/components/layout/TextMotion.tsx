"use client";

import { useEffect } from "react";
import { gsap, ScrollTrigger, SplitText } from "@/animations/gsap";
import { REVEAL_EVENT, isRevealed } from "@/components/layout/PageLoader";
import { isShown } from "@/lib/shown";

/**
 * GSAP text motion for the whole page, started once the loader's reveal has finished.
 *  - Hero: the headline rises word by word out of soft masks, the eyebrow letters drift
 *    in, the lead paragraph follows line by line.
 *  - Every other heading: words rise out of line masks as it scrolls into view.
 *  - Paragraphs not already animated by their section: lines rise into view.
 * Elements whose own section already choreographs them (chakra cards, live regions,
 * buttons) are left alone. Reduced motion: nothing moves.
 */
const SKIP = "[data-card], [aria-live], button, nav, [data-no-split]";

export function TextMotion() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const splits: SplitText[] = [];
    let ctx: gsap.Context | undefined;

    const start = () => {
      ctx = gsap.context(() => {
        // Hero entrance
        const hero = [...document.querySelectorAll("#welcome")].find(isShown);
        const h1 = hero?.querySelector("h1");
        if (h1) {
          const s = SplitText.create(h1.querySelectorAll(":scope > span"), { type: "words", mask: "words" });
          splits.push(s);
          gsap.from(s.words, { yPercent: 110, duration: 0.9, ease: "expo.out", stagger: 0.05, delay: 0.05 });
        }
        const eyebrow = hero?.querySelector("[data-intro] > *");
        if (eyebrow) {
          const s = SplitText.create(eyebrow, { type: "chars" });
          splits.push(s);
          gsap.from(s.chars, { autoAlpha: 0, y: 8, filter: "blur(4px)", duration: 0.55, stagger: 0.008, ease: "power2.out" });
        }
        const lead = hero?.querySelector("h1 ~ p");
        if (lead) {
          const s = SplitText.create(lead, { type: "lines", mask: "lines" });
          splits.push(s);
          gsap.from(s.lines, { yPercent: 100, duration: 0.8, ease: "expo.out", stagger: 0.06, delay: 0.3 });
        }

        // Headings across the page
        document.querySelectorAll<HTMLElement>("main h2, main h3").forEach((el) => {
          if (!isShown(el) || el.closest("#welcome") || el.closest(SKIP)) return;
          // autoSplit: the lines are measured again when the width changes (rotating a phone,
          // resizing), so a line never keeps a break measured at another width
          const s = SplitText.create(el, {
            type: "words,lines",
            mask: "lines",
            autoSplit: true,
            onSplit: (self) => {
              // room under each line mask so descenders (g, p, y) are not cut off
              for (const m of self.masks as HTMLElement[]) Object.assign(m.style, { paddingBottom: "0.16em", marginBottom: "-0.16em" });
              return gsap.from(self.words, {
                yPercent: 115,
                duration: 0.75,
                ease: "expo.out",
                stagger: 0.03,
                scrollTrigger: { trigger: el, start: "top 88%", once: true },
              });
            },
          });
          splits.push(s);
        });

        // Paragraphs that no section animates yet
        document.querySelectorAll<HTMLElement>("main p").forEach((el) => {
          if (!isShown(el) || el.closest("#welcome") || el.closest(SKIP) || el.closest("[data-reveal], [data-in], [data-arrive], [data-intro]")) return;
          if ((el.textContent ?? "").trim().length < 24) return; // labels, chips, numbers
          const s = SplitText.create(el, {
            type: "lines",
            mask: "lines",
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.lines, {
                yPercent: 100,
                autoAlpha: 0,
                duration: 0.7,
                ease: "power3.out",
                stagger: 0.04,
                scrollTrigger: { trigger: el, start: "top 90%", once: true },
              }),
          });
          splits.push(s);
        });
      });
      ScrollTrigger.refresh();
    };

    if (isRevealed()) start();
    else window.addEventListener(REVEAL_EVENT, start, { once: true });

    return () => {
      window.removeEventListener(REVEAL_EVENT, start);
      ctx?.revert();
      splits.forEach((s) => s.revert());
    };
  }, []);

  return null;
}
