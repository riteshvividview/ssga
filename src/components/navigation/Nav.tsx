"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useLenis } from "@/animations/scroll/SmoothScroll";
import { cn } from "@/lib/cn";

/** The site's pages. Sections of the home page are not listed. */
const LINKS = [
  ["About us", "/about-us"],
  ["Our Master", "/our-master"],
  ["Uttaradhikari", "/uttaradhikari"],
  ["Sync with Nature", "/sync-with-nature"],
] as const;

/**
 * Minimal fixed navigation. Blends with whatever tone is behind it. On phones the links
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
      {/* the emblem sits outside the blended header so its colours are never inverted */}
      <div className="pointer-events-none fixed left-[var(--space-gutter)] top-6 z-40 flex h-9 items-center">
        <Image src="/images/brand-emblem.png" alt="" width={72} height={74} priority className="size-9 rounded-full" />
      </div>
      <header className="fixed inset-x-0 top-0 z-40 mix-blend-difference">
        <nav className="flex items-center justify-between gap-6 px-[var(--space-gutter)] py-6 text-[#F2EBDD]">
          <a href={current ? "/" : "#welcome"} onClick={(e) => go(e, to("#welcome"))} className="flex shrink-0 items-center gap-2 font-label text-[0.68rem] tracking-[0.16em] whitespace-nowrap sm:gap-3 sm:text-sm sm:tracking-[0.28em]">
            <span aria-hidden className="size-9" />
            SAI GEETHA ASHRAM
          </a>
          <ul className="hidden gap-7 whitespace-nowrap md:flex lg:gap-10">
            {LINKS.map(([label, href]) => (
              <li key={href}>
                <a href={href} aria-current={href === current ? "page" : undefined} className="group relative inline-block py-1 font-label text-[0.68rem] tracking-[0.2em] uppercase opacity-80 transition-opacity duration-300 hover:opacity-100 focus-visible:opacity-100 aria-[current=page]:opacity-100 lg:text-[0.72rem]">
                  {label}
                  <span aria-hidden className="absolute inset-x-0 -bottom-0.5 h-px origin-right scale-x-0 bg-current transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:origin-left group-hover:scale-x-100 group-focus-visible:origin-left group-focus-visible:scale-x-100 group-aria-[current=page]:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3">
            <a href={to("#visit")} onClick={(e) => go(e, to("#visit"))} className="rounded-full border border-current px-5 py-2 font-label text-[0.68rem] tracking-[0.24em] uppercase transition-colors duration-300 hover:bg-[#F2EBDD] hover:text-[#1B140E] focus-visible:bg-[#F2EBDD] focus-visible:text-[#1B140E] max-[380px]:hidden">
              Visit
            </a>
            <button type="button" aria-label="Open menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(true)} className="grid size-10 place-content-center gap-[6px] rounded-full border border-current md:hidden">
              <span className="block h-px w-4 bg-current" />
              <span className="block h-px w-4 bg-current" />
            </button>
          </div>
        </nav>
      </header>

      {/* phone menu: the four pages, large */}
      <div
        id="menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!open}
        className={cn(
          "fixed inset-0 z-[55] flex flex-col bg-[#1B140E] px-[var(--space-gutter)] pt-6 pb-10 text-[#F2EBDD] transition-[clip-path] duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] md:hidden",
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
        <a href={to("#visit")} onClick={(e) => (setOpen(false), go(e, to("#visit")))} className="mt-10 self-start rounded-full border border-current px-6 py-3 font-label text-xs tracking-[0.24em] uppercase">
          Visit
        </a>
      </div>
    </>
  );
}
