"use client";

import Image from "next/image";
import { useLenis } from "@/animations/scroll/SmoothScroll";

const LINKS = [
  ["The Ashram", "#ashram"],
  ["Nature", "#nature"],
  ["Inner Balance", "#inner-balance"],
  ["Sacred Places", "#sacred-places"],
  ["Utsava", "#utsava"],
] as const;

/** Minimal fixed navigation. Blends with whatever tone is behind it. */
export function Nav() {
  const lenis = useLenis();
  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!lenis) return;
    e.preventDefault();
    lenis.scrollTo(href, { duration: 1.8 });
  };

  return (
    <>
    {/* the emblem sits outside the blended header so its colours are never inverted */}
    <div className="pointer-events-none fixed left-[var(--space-gutter)] top-6 z-40 flex h-9 items-center">
      <Image src="/images/brand-emblem.png" alt="" width={72} height={74} priority className="size-9 rounded-full" />
    </div>
    <header className="fixed inset-x-0 top-0 z-40 mix-blend-difference">
      <nav className="flex items-center justify-between px-[var(--space-gutter)] py-6 text-[#F2EBDD]">
        <a href="#welcome" onClick={(e) => go(e, "#welcome")} className="flex items-center gap-3 font-label text-sm tracking-[0.28em]">
          <span aria-hidden className="size-9" />
          SAI GEETHA ASHRAM
        </a>
        <ul className="hidden gap-8 md:flex">
          {LINKS.map(([label, href]) => (
            <li key={href}>
              <a href={href} onClick={(e) => go(e, href)} className="group relative inline-block py-1 font-label text-[0.7rem] uppercase tracking-[0.24em] opacity-80 transition-opacity duration-300 hover:opacity-100 focus-visible:opacity-100">
                {label}
                <span aria-hidden className="absolute inset-x-0 -bottom-0.5 h-px origin-right scale-x-0 bg-current transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:origin-left group-hover:scale-x-100 group-focus-visible:origin-left group-focus-visible:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>
        <a href="#visit" onClick={(e) => go(e, "#visit")} className="rounded-full border border-current px-5 py-2 font-label text-[0.68rem] uppercase tracking-[0.24em] transition-colors duration-300 hover:bg-[#F2EBDD] hover:text-[#1B140E] focus-visible:bg-[#F2EBDD] focus-visible:text-[#1B140E]">
          Visit
        </a>
      </nav>
    </header>
    </>
  );
}
