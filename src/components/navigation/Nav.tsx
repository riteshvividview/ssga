"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useLenis } from "@/animations/scroll/SmoothScroll";
import { PROGRAMMES, PROGRAMME_TOOLS } from "@/constants/programmes";
import { cn } from "@/lib/cn";
import { NavAura } from "./NavAura";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHandHoldingHeart } from "@fortawesome/free-solid-svg-icons";

/** The menu. The one without an address opens the list of programmes and events. */
const LINKS = [
  ["About us", "/about-us"],
  ["Our Master", "/our-master"],
  ["Uttaradhikari", "/uttaradhikari"],
  ["Programmes & Events", null],
  ["Health & Wellness", "/health-and-wellness"],
] as const;
/** Pages that belong to "Programmes & Events"; Health & Wellness has its own place in the menu. */
const UNDER = [...PROGRAMMES.map((g) => g.href), ...PROGRAMME_TOOLS.map(([, h]) => h)].filter((h) => h !== "/health-and-wellness");

const ITEM = "group relative inline-flex items-center gap-2 py-1 font-label text-[0.72rem] tracking-[0.2em] uppercase opacity-75 transition-opacity duration-300 hover:opacity-100 focus-visible:opacity-100 aria-[current=page]:opacity-100";
const LINE = "absolute inset-x-0 -bottom-0.5 h-px origin-right scale-x-0 bg-current transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:origin-left group-hover:scale-x-100 group-focus-visible:origin-left group-focus-visible:scale-x-100 group-aria-[current=page]:scale-x-100";

/** Phone menu */
const BIG = "block py-4 font-display text-[clamp(1.7rem,7.4vw,2.6rem)] leading-none tracking-[-0.03em] aria-[current=page]:text-[#e8c27a]";

const Chevron = ({ up, className }: { up: boolean; className?: string }) => (
  <svg viewBox="0 0 10 6" aria-hidden className={cn("w-2 transition-transform duration-300", up && "rotate-180", className)}><path d="m1 1 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
);

/**
 * A floating pill at the top, light over dark sections and dark over light ones. On phones the links
 * open from a menu button. Links between pages are plain links on purpose: each page
 * opens behind its own loader and the previous page's WebGL contexts are released.
 */
export function Nav({ current }: { current?: string }) {
  const lenis = useLenis();
  const [open, setOpen] = useState(false);
  const inside = !!current && UNDER.includes(current);

  // the programmes list: opens under a mouse, by a tap or from the keyboard
  const [list, setList] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const show = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(timer.current);
    setList(true);
  };
  const leave = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setList(false), 180); // time to cross the gap
  };
  useEffect(() => {
    if (!list) return;
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setList(false);
      button.current?.focus();
    };
    const away = (e: PointerEvent) => !(e.target as Element).closest?.("[data-programmes]") && setList(false);
    addEventListener("keydown", key);
    addEventListener("pointerdown", away);
    return () => (removeEventListener("keydown", key), removeEventListener("pointerdown", away));
  }, [list]);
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
      setList(false);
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
          className="relative z-10 mx-auto flex w-full max-w-full items-center justify-between gap-6 rounded-full xl:w-fit xl:gap-12 py-3 pr-3 pl-3 shadow-[0_10px_40px_-18px_rgba(0,0,0,0.45)] ring-1 ring-black/5 backdrop-blur-2xl backdrop-saturate-150 transition-[background-color,color] duration-700 ease-out sm:pl-3 xl:pr-8"
          style={{ backgroundColor: shade.bg, color: shade.ink }}
        >
          <NavAura dark={shade.solid === "#1B140E"} paused={hidden} />
          <a href={current ? "/" : "#welcome"} onClick={(e) => go(e, to("#welcome"))} className="relative flex shrink-0 items-center gap-2 font-label text-[0.68rem] tracking-[0.16em] whitespace-nowrap sm:gap-3 sm:text-sm sm:tracking-[0.28em]">
            <Image src="/images/brand-emblem.png" alt="" width={72} height={74} priority className="size-9 rounded-full" />
            SAI GEETHA ASHRAM
          </a>
          <ul className="relative hidden gap-8 whitespace-nowrap xl:flex 2xl:gap-10">
            {LINKS.map(([label, href]) => (
              <li key={label} className="flex items-center">
                {href ? (
                  <a href={href} aria-current={href === current ? "page" : undefined} className={ITEM}>
                    {label}
                    <span aria-hidden className={LINE} />
                  </a>
                ) : (
                  <button
                    ref={button}
                    type="button"
                    data-programmes
                    aria-expanded={list}
                    aria-controls="programmes"
                    onPointerEnter={show}
                    onPointerLeave={leave}
                    // under a mouse it is already open; a tap or the Enter key opens and closes it
                    onClick={(e) => setList((v) => (e.nativeEvent as PointerEvent).pointerType === "mouse" || !v)}
                    className={cn(ITEM, "cursor-pointer", (list || inside) && "opacity-100")}
                  >
                    {label}
                    <Chevron up={list} />
                    <span aria-hidden className={cn(LINE, (list || inside) && "scale-x-100")} />
                  </button>
                )}
              </li>
            ))}
          </ul>
          <button type="button" aria-label="Open menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(true)} className="relative grid shrink-0 size-10 place-content-center gap-[6px] rounded-full border border-current/40 xl:hidden">
            <span className="block h-px w-4 bg-current" />
            <span className="block h-px w-4 bg-current" />
          </button>
        </nav>
        {/* every programme and event, side by side */}
        <div
          id="programmes"
          data-programmes
          inert={!list}
          onPointerEnter={show}
          onPointerLeave={leave}
          onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && e.relatedTarget !== button.current && setList(false)}
          className={cn("absolute top-full left-1/2 z-20 hidden w-[min(64rem,calc(100vw-3rem))] -translate-x-1/2 pt-3 transition-[opacity,translate,visibility] duration-300 xl:block", list ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0")}
        >
          <div className="rounded-[1.75rem] p-8 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.65)] ring-1 ring-black/10" style={{ backgroundColor: shade.solid === "#1B140E" ? "#1B140E" : "#F2EBDD", color: shade.ink }}>
            <div className="grid grid-cols-4 gap-x-10">
              {PROGRAMMES.map((g) => (
                <div key={g.href}>
                  <a href={g.href} onClick={() => setList(false)} className="block border-b border-current/25 pb-3 font-display text-[1.2rem] leading-tight tracking-[-0.01em] underline-offset-4 hover:underline">{g.title}</a>
                  <ul className="mt-2">
                    {g.links.map(([label, href]) => (
                      <li key={href}>
                        <a href={href} onClick={() => setList(false)} className="block py-1.5 text-[0.97rem] leading-snug opacity-75 underline-offset-4 transition-opacity hover:underline hover:opacity-100 focus-visible:opacity-100">{label}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-6 flex gap-3 border-t border-current/25 pt-5">
              {PROGRAMME_TOOLS.map(([label, href]) => (
                <a key={href} href={href} onClick={() => setList(false)} className="rounded-full border border-current/40 px-5 py-2 font-label text-[0.72rem] tracking-[0.2em] uppercase transition-colors hover:bg-current/10">{label} <span aria-hidden>→</span></a>
              ))}
            </div>
          </div>
        </div>
        {/* part of the header, but its own pill: tucked under the bar's right end */}
        <a
          href="/contributions"
          aria-current={current === "/contributions" ? "page" : undefined}
          className={cn("absolute right-3 top-full mt-2 hidden items-center gap-2 rounded-full px-4 py-2 font-label text-[0.62rem] tracking-[0.22em] uppercase shadow-[0_10px_30px_-16px_rgba(0,0,0,0.5)] ring-1 ring-black/5 backdrop-blur-2xl transition-[background-color,color,opacity,translate] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] hover:opacity-90 md:flex", hidden && "translate-y-4")}
          style={{ backgroundColor: shade.bg, color: shade.ink }}
        >
          <FontAwesomeIcon icon={faHandHoldingHeart} className="size-3.5" />
          Contributions
        </a>
        </div>
      </header>

      {/* phone menu: the pages, large */}
      <div
        id="menu"
        data-lenis-prevent
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!open}
        className={cn(
          "fixed inset-0 z-[55] flex flex-col overflow-y-auto overscroll-contain bg-[#1B140E] px-[var(--space-gutter)] pt-6 pb-10 text-[#F2EBDD] transition-[clip-path] duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] xl:hidden",
          open ? "[clip-path:inset(0_0_0_0)]" : "[clip-path:inset(0_0_100%_0)]",
        )}
      >
        <div className="flex h-10 shrink-0 items-center justify-between">
          <span className="font-label text-[0.68rem] tracking-[0.16em]">SAI GEETHA ASHRAM</span>
          <button type="button" aria-label="Close menu" onClick={() => setOpen(false)} className="relative size-10 rounded-full border border-current">
            <span className="absolute top-1/2 left-1/2 h-px w-4 -translate-x-1/2 rotate-45 bg-current" />
            <span className="absolute top-1/2 left-1/2 h-px w-4 -translate-x-1/2 -rotate-45 bg-current" />
          </button>
        </div>
        <ul className="mt-auto grid gap-2 pt-8">
          {LINKS.map(([label, href], i) => (
            <li key={label} className={cn("border-b border-[#F2EBDD]/15 transition-all duration-700 ease-out", open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0")} style={{ transitionDelay: open ? `${200 + i * 70}ms` : "0ms" }}>
              {href ? (
                <a href={href} aria-current={href === current ? "page" : undefined} onClick={() => setOpen(false)} className={BIG}>{label}</a>
              ) : (
                <details className="group">
                  <summary className={cn(BIG, "flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden", inside && "text-[#e8c27a]")}>
                    {label}
                    <Chevron up={false} className="w-4 shrink-0 group-open:rotate-180" />
                  </summary>
                  <div className="grid grid-cols-2 gap-x-5 gap-y-6 pt-2 pb-6">
                    {PROGRAMMES.map((g) => (
                      <div key={g.href}>
                        <a href={g.href} onClick={() => setOpen(false)} className="block py-1.5 text-[1.1rem] leading-tight text-[#e8c27a]">{g.title}</a>
                        <ul>
                          {g.links.map(([l, h]) => (
                            <li key={h}><a href={h} onClick={() => setOpen(false)} className="block py-1.5 leading-snug text-[#F2EBDD]/80">{l}</a></li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </details>
              )}
            </li>
          ))}
        </ul>
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-1 text-lg">
          {[...PROGRAMME_TOOLS, ["Gallery", "/gallery"], ["Contact", "/contact"]].map(([label, href]) => (
            <li key={href}>
              <a href={href} aria-current={href === current ? "page" : undefined} onClick={() => setOpen(false)} className="block py-1.5 text-[#F2EBDD]/80 aria-[current=page]:text-[#e8c27a]">{label}</a>
            </li>
          ))}
        </ul>
        <a href="/contributions" onClick={() => setOpen(false)} className="mt-8 self-start flex items-center gap-2 rounded-full border border-current/40 px-6 py-3 font-label text-xs tracking-[0.24em] uppercase">
          <FontAwesomeIcon icon={faHandHoldingHeart} className="size-3.5" />
          Contributions
        </a>
      </div>
    </>
  );
}
