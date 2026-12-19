"use client";

import { useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faLocationDot, faPhone } from "@fortawesome/free-solid-svg-icons";
import { Eyebrow } from "@/components/ui/Type";
import { useParallax } from "@/animations/scroll/useChapter";
import { useReveal } from "@/animations/gsap/useReveal";
import { CloudSeam } from "@/components/ui/CloudSeam";
import { SITE } from "@/constants/site";
import { FooterBrand, FooterPages, SocialLinks } from "./FooterParts";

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
          <FooterPages />
        </nav>
      </div>
      </div>

      <footer className="border-t border-gold/15 px-[var(--space-gutter)] py-5 text-xs text-ivory/45">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <FooterBrand />
          <SocialLinks />
          <span>3D models from Sketchfab (CC BY 4.0) · Dawn HDRI by Greg Zaal, Poly Haven (CC0). Full credits in the repository.</span>
        </div>
      </footer>
    </section>
  );
}
