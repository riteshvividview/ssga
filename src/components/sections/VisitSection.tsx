"use client";

import { useRef } from "react";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faLocationDot, faPhone } from "@fortawesome/free-solid-svg-icons";
import { faFacebookF, faInstagram, faYoutube } from "@fortawesome/free-brands-svg-icons";
import { Eyebrow } from "@/components/ui/Type";
import { useParallax } from "@/animations/scroll/useChapter";
import { useReveal } from "@/animations/gsap/useReveal";
import { CloudSeam } from "@/components/ui/CloudSeam";
import { SITE } from "@/constants/site";

const PAGES = [
  ["About Us", "/about-us"],
  ["Our Master", "/our-master"],
  ["Uttaradhikari", "/uttaradhikari"],
  ["Sync with Nature", "/sync-with-nature"],
  ["Inner Balance", "/inner-balance"],
  ["Health & Wellness", "/health-and-wellness"],
] as const;

const SOCIAL = [
  [faFacebookF, "Facebook", "https://www.facebook.com/saigeethaashram.org"],
  [faYoutube, "YouTube", "https://www.youtube.com/user/sgashram"],
  [faInstagram, "Instagram", "https://www.instagram.com/saigeethaashram/"],
] as const;

/** VII · Visit: how to reach the Ashram, the site links and the footer. */
export function VisitSection() {
  const ref = useRef<HTMLElement>(null);
  useParallax(ref);
  useReveal(ref);

  return (
    <section ref={ref} id="visit" data-tone="#0F2A1D" aria-label="Visit" className="relative overflow-hidden text-ivory">
      {/* the same mist, from the Seva ground into the forest */}
      <CloudSeam className="pointer-events-none absolute left-0 top-0 h-[22svh] w-full" />

      <div className="relative px-[var(--space-gutter)] pt-[10svh] pb-14">
      <div className="mx-auto grid max-w-7xl gap-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <div data-reveal><Eyebrow className="text-gold-soft">VII · Visit</Eyebrow></div>
          <h2 data-reveal className="mt-5 font-display text-[length:var(--text-h1)] font-light leading-none">
            Come, <em className="text-gold-soft">sit with us.</em>
          </h2>
          <ul data-reveal className="mt-10 space-y-4 text-sm text-ivory/75">
            <li className="flex gap-3"><FontAwesomeIcon icon={faLocationDot} className="mt-1 size-3.5 text-gold" />{SITE.address}</li>
            <li className="flex gap-3"><FontAwesomeIcon icon={faPhone} className="mt-1 size-3.5 text-gold" /><a href="tel:+919491248247" className="hover:text-ivory">+91 94912 48247</a></li>
            <li className="flex gap-3"><FontAwesomeIcon icon={faEnvelope} className="mt-1 size-3.5 text-gold" /><a href="mailto:saigeethaashram@gmail.com" className="hover:text-ivory">saigeethaashram@gmail.com</a></li>
          </ul>
        </div>

        <nav data-reveal aria-label="Pages" className="md:col-span-7">
          <Eyebrow className="text-gold-soft">Pages</Eyebrow>
          {/* two columns, read downwards */}
          <ul className="mt-5 grid grid-flow-col grid-cols-2 grid-rows-3 gap-x-8 md:gap-x-12">
            {PAGES.map(([label, href]) => (
              <li key={href} className="border-t border-gold/20">
                <a href={href} className="group flex h-full items-center justify-between gap-3 py-5 font-display text-lg leading-tight text-ivory/85 transition-colors hover:text-gold-soft md:py-7 md:text-2xl">
                  {label}
                  <span aria-hidden className="text-base text-gold/60 transition-transform group-hover:translate-x-1 max-sm:hidden">→</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      </div>

      <footer className="border-t border-gold/15 px-[var(--space-gutter)] py-5 text-xs text-ivory/45">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <span className="flex items-center gap-3">
            <Image src="/images/brand-emblem.png" alt="Sai Geetha Ashram emblem" width={72} height={74} className="size-8 rounded-full" />
            © {SITE.name}
          </span>
          <div className="flex gap-3">
            {SOCIAL.map(([icon, label, href]) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="flex size-10 items-center justify-center rounded-full border border-gold/40 text-ivory/80 transition hover:border-gold hover:text-gold">
                <FontAwesomeIcon icon={icon} className="size-3.5" />
              </a>
            ))}
          </div>
          <span>3D models from Sketchfab (CC BY 4.0) · Dawn HDRI by Greg Zaal, Poly Haven (CC0). Full credits in the repository.</span>
        </div>
      </footer>
    </section>
  );
}
