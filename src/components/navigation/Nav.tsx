"use client";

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
    <header className="fixed inset-x-0 top-0 z-40 mix-blend-difference">
      <nav className="flex items-center justify-between px-[var(--space-gutter)] py-6 text-[#F2EBDD]">
        <a href="#welcome" onClick={(e) => go(e, "#welcome")} className="font-label text-sm tracking-[0.28em]">
          SAI GEETHA ASHRAM
        </a>
        <ul className="hidden gap-8 md:flex">
          {LINKS.map(([label, href]) => (
            <li key={href}>
              <a href={href} onClick={(e) => go(e, href)} className="font-label text-[0.7rem] uppercase tracking-[0.24em] opacity-80 transition-opacity hover:opacity-100">
                {label}
              </a>
            </li>
          ))}
        </ul>
        <a href="#visit" onClick={(e) => go(e, "#visit")} className="rounded-full border border-current px-5 py-2 font-label text-[0.68rem] uppercase tracking-[0.24em]">
          Visit
        </a>
      </nav>
    </header>
  );
}
