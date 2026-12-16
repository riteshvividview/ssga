"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useLenis } from "@/animations/scroll/SmoothScroll";
import { cn } from "@/lib/cn";
import { NavAura } from "./NavAura";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare, faHandHoldingHeart } from "@fortawesome/free-solid-svg-icons";

/** The site's pages. Sections of the home page are not listed. */
const LINKS = [
  ["About us", "/about-us"],
  ["Our Master", "/our-master"],
  ["Uttaradhikari", "/uttaradhikari"],
  ["Sync with Nature", "/sync-with-nature"],
  ["Inner Balance", "/inner-balance"],
  ["Health & Wellness", "/health-and-wellness"],
] as const;

/**
 * A floating pill at the top, light over dark sections and dark over light ones. On phones the links
 * open from a menu button. Links between pages are plain links on purpose: each page
 * opens behind its own loader and the previous page's WebGL contexts are released.
 */
export function Nav({ current }: { current?: string }) {
  const lenis = useLenis();
  const [open, setOpen] = useState(false);
  const to = (href: string) => (current && href.startsWith("#") ? `/${href}` : href);
  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!lenis || !href.startsWith("#")) return;
    e.preventDefault();
    lenis.scrollTo(href, { duration: 1.8 });
  };

  // the bar reads against the section beneath it
  const [shade, setShade] = useState({ bg: "rgba(27,20,14,0.94)", ink: "#F2EBDD", solid: "#1B140E" });
  useEffect(() => {
    let raf = 0;
    let last = "";
    const pick = () => {
      raf = 0;
      const y = 36;
      let tone = "";
      for (const el of document.querySelectorAll<HTMLElement>("[data-tone]")) {
        const r = el.getBoundingClientRect();
        if (r.top <= y && r.bottom > y) tone = el.dataset.tone || tone;
      }
      if (!tone || tone === last) return;
      last = tone;
      const hex = tone.replace("#", "");
      const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
      if ([r, g, b].some(Number.isNaN)) return;
      const lum = (0.299 * r! + 0.587 * g! + 0.114 * b!) / 255;
      const dark = lum < 0.55;
      // the bar is the opposite of the section: light over dark, dark over light
      setShade(dark ? { bg: "rgba(242,235,221,0.95)", ink: "#1B140E", solid: "#F2EBDD" } : { bg: "rgba(27,20,14,0.94)", ink: "#F2EBDD", solid: "#1B140E" });
    };
    const on = () => (raf ||= requestAnimationFrame(pick));
    pick();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => (removeEventListener("scroll", on), removeEventListener("resize", on), cancelAnimationFrame(raf));
  }, []);

  // hides while scrolling down, returns on the first move back up (always shown near the top)
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let lastY = scrollY;
    const on = () => {
      const y = scrollY;
      const d = y - lastY;
      if (Math.abs(d) < 4) return;
      setHidden(d > 0 && y > 120);
      lastY = y;
    };
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);

  // the page stays still while the menu is open; Escape closes it
  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", key);
    return () => {
      lenis?.start();
      window.removeEventListener("keydown", key);
    };
  }, [open, lenis]);

  return (
    <>
      <header className={cn("fixed inset-x-0 top-6 z-40 px-[max(0.75rem,calc(var(--space-gutter)-1.25rem))] transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)]", hidden && "-translate-y-[calc(100%+2rem)]")}>
        <div className="relative mx-auto w-full xl:w-fit">
        <nav
          className="relative mx-auto flex w-full max-w-full items-center justify-between gap-6 rounded-full xl:w-fit xl:gap-10 py-3 pr-3 pl-3 shadow-[0_10px_40px_-18px_rgba(0,0,0,0.45)] ring-1 ring-black/5 backdrop-blur-2xl backdrop-saturate-150 transition-[background-color,color] duration-700 ease-out sm:pr-3 sm:pl-3"
          style={{ backgroundColor: shade.bg, color: shade.ink }}
        >
          <NavAura dark={shade.solid === "#1B140E"} paused={hidden} />
          <a href={current ? "/" : "#welcome"} onClick={(e) => go(e, to("#welcome"))} className="relative flex shrink-0 items-center gap-2 font-label text-[0.68rem] tracking-[0.16em] whitespace-nowrap sm:gap-3 sm:text-sm sm:tracking-[0.28em]">
            <Image src="/images/brand-emblem.png" alt="" width={72} height={74} priority className="size-9 rounded-full" />
            SAI GEETHA ASHRAM
          </a>
          <ul className="relative hidden gap-7 whitespace-nowrap xl:flex 2xl:gap-9">
            {LINKS.map(([label, href]) => (
              <li key={href}>
                <a href={href} aria-current={href === current ? "page" : undefined} className="group relative inline-block py-1 font-label text-[0.68rem] tracking-[0.2em] uppercase opacity-75 transition-opacity duration-300 hover:opacity-100 focus-visible:opacity-100 aria-[current=page]:opacity-100 lg:text-[0.72rem]">
                  {label}
                  <span aria-hidden className="absolute inset-x-0 -bottom-0.5 h-px origin-right scale-x-0 bg-current transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:origin-left group-hover:scale-x-100 group-focus-visible:origin-left group-focus-visible:scale-x-100 group-aria-[current=page]:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>
          <div className="relative flex items-center gap-2">
            <a
              href={to("#visit")}
              onClick={(e) => go(e, to("#visit"))}
              className="rounded-full px-5 py-2.5 font-label text-[0.68rem] tracking-[0.24em] uppercase transition-opacity duration-300 hover:opacity-85 max-[380px]:hidden"
              style={{ backgroundColor: shade.ink, color: shade.solid }}
            >
              Visit
            </a>
            <button type="button" aria-label="Open menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(true)} className="grid size-10 place-content-center gap-[6px] rounded-full border border-current/40 xl:hidden">
              <span className="block h-px w-4 bg-current" />
              <span className="block h-px w-4 bg-current" />
            </button>
          </div>
        </nav>
        {/* part of the header, but its own pill: tucked under the bar's right end */}
        <a
          href="https://saigeethaashram.org/donations-2/"
          target="_blank"
          rel="noreferrer"
          className={cn("absolute right-3 top-full mt-2 hidden items-center gap-2 rounded-full px-4 py-2 font-label text-[0.62rem] tracking-[0.22em] uppercase shadow-[0_10px_30px_-16px_rgba(0,0,0,0.5)] ring-1 ring-black/5 backdrop-blur-2xl transition-[background-color,color,opacity,translate] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] hover:opacity-90 md:flex", hidden && "translate-y-4")}
          style={{ backgroundColor: shade.bg, color: shade.ink }}
        >
          <FontAwesomeIcon icon={faHandHoldingHeart} className="size-3.5" />
          Contributions
          <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="size-2.5 opacity-60" />
        </a>
        </div>
      </header>

      {/* phone menu: the four pages, large */}
      <div
        id="menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!open}
        className={cn(
          "fixed inset-0 z-[55] flex flex-col bg-[#1B140E] px-[var(--space-gutter)] pt-6 pb-10 text-[#F2EBDD] transition-[clip-path] duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] xl:hidden",
          open ? "[clip-path:inset(0_0_0_0)]" : "[clip-path:inset(0_0_100%_0)]",
        )}
      >
        <div className="flex h-10 items-center justify-between">
          <span className="font-label text-[0.68rem] tracking-[0.16em]">SAI GEETHA ASHRAM</span>
          <button type="button" aria-label="Close menu" onClick={() => setOpen(false)} className="relative size-10 rounded-full border border-current">
            <span className="absolute top-1/2 left-1/2 h-px w-4 -translate-x-1/2 rotate-45 bg-current" />
            <span className="absolute top-1/2 left-1/2 h-px w-4 -translate-x-1/2 -rotate-45 bg-current" />
          </button>
        </div>
        <ul className="mt-auto grid gap-2">
          {LINKS.map(([label, href], i) => (
            <li key={href} className={cn("transition-all duration-700 ease-out", open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0")} style={{ transitionDelay: open ? `${200 + i * 70}ms` : "0ms" }}>
              <a href={href} aria-current={href === current ? "page" : undefined} onClick={() => setOpen(false)} className="flex items-baseline gap-4 border-b border-[#F2EBDD]/15 py-4 font-display text-[clamp(2rem,9vw,3rem)] leading-none tracking-[-0.03em] aria-[current=page]:text-[#e8c27a]">
                <span className="font-label text-xs tracking-[0.2em] opacity-50">0{i + 1}</span>
                {label}
              </a>
            </li>
          ))}
        </ul>
        <a href="https://saigeethaashram.org/donations-2/" target="_blank" rel="noreferrer" className="mt-10 self-start flex items-center gap-2 rounded-full border border-current/40 px-6 py-3 font-label text-xs tracking-[0.24em] uppercase">
          <FontAwesomeIcon icon={faHandHoldingHeart} className="size-3.5" />
          Contributions
        </a>
        <a href={to("#visit")} onClick={(e) => (setOpen(false), go(e, to("#visit")))} className="mt-4 self-start rounded-full border border-current px-6 py-3 font-label text-xs tracking-[0.24em] uppercase">
          Visit
        </a>
      </div>
    </>
  );
}
