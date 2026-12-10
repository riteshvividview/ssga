"use client";

import { useRef } from "react";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faLocationDot, faPhone } from "@fortawesome/free-solid-svg-icons";
import { faFacebookF, faInstagram, faYoutube } from "@fortawesome/free-brands-svg-icons";
import { Eyebrow } from "@/components/ui/Type";
import { Plate } from "@/components/ui/Plate";
import { CloudSeam } from "@/components/ui/CloudSeam";
import { useParallax } from "@/animations/scroll/useChapter";
import { useReveal } from "@/animations/gsap/useReveal";
import { SITE } from "@/constants/site";

const PROGRAMMES = [
  ["200 Hour Yoga Teacher Training", "In the traditional gurukula way", "https://sites.google.com/view/therealignretreat/home"],
  ["Letsplayyoga", "For ages 10–18", null],
  ["Yoga Vacation", "For adults 18+", null],
  ["The Curing Tree", "Ayurvedic cleansing and pH balance", "http://thecuringtree.in/"],
  ["Zoom Satsang", "International Shirdi Sai Prachar", "https://sgaissp.org/"],
] as const;

const SOCIAL = [
  [faFacebookF, "Facebook", "https://www.facebook.com/saigeethaashram.org"],
  [faYoutube, "YouTube", "https://www.youtube.com/user/sgashram"],
  [faInstagram, "Instagram", "https://www.instagram.com/saigeethaashram/"],
] as const;

/** VIII · Programmes & Visit, closing the journey on the teaching of oneness. */
export function VisitSection() {
  const ref = useRef<HTMLElement>(null);
  useParallax(ref);
  useReveal(ref);

  return (
    <section ref={ref} id="visit" data-tone="#0F2A1D" aria-label="Programmes and visit" className="relative overflow-hidden text-ivory">
      <div className="relative h-[90svh] overflow-hidden">
        {/* no top edge: the dusk photo and tint fade in from the live page colour,
            and a cloud band hides any remaining line (as in Nature) */}
        <div data-speed="-10" className="absolute inset-[-10%_0] [mask-image:linear-gradient(to_bottom,transparent_8%,black_45%)]">
          <Plate name="dusk" className="h-full w-full" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-forest-deep/30 to-forest-deep" />
        <CloudSeam className="absolute left-0 top-0 h-[24svh] w-full" />
        <div className="relative mx-auto flex h-full max-w-4xl flex-col items-center justify-center px-[var(--space-gutter)] text-center">
          <p data-reveal className="font-display text-[length:var(--text-h2)] font-light italic leading-snug">
            When there is no separate Buddhist air, Christian water, Muslim ether, Zoroastrian fire
            or Hindu earth, is your God different from mine? Are you different from me?
          </p>
          <p data-reveal className="mt-8 font-label text-xs uppercase tracking-[0.32em] text-gold-soft">Sadguru Sai Kumar Babaji</p>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-16 px-[var(--space-gutter)] pb-24 md:grid-cols-12">
        <div className="md:col-span-5">
          <div data-reveal><Eyebrow className="text-gold-soft">VIII · Visit</Eyebrow></div>
          <h2 data-reveal className="mt-5 font-display text-[length:var(--text-h1)] font-light leading-none">
            Come, <em className="text-gold-soft">sit with us.</em>
          </h2>
          <ul data-reveal className="mt-10 space-y-4 text-sm text-ivory/75">
            <li className="flex gap-3"><FontAwesomeIcon icon={faLocationDot} className="mt-1 size-3.5 text-gold" />{SITE.address}</li>
            <li className="flex gap-3"><FontAwesomeIcon icon={faPhone} className="mt-1 size-3.5 text-gold" /><a href="tel:+919491248247" className="hover:text-ivory">+91 94912 48247</a></li>
            <li className="flex gap-3"><FontAwesomeIcon icon={faEnvelope} className="mt-1 size-3.5 text-gold" /><a href="mailto:saigeethaashram@gmail.com" className="hover:text-ivory">saigeethaashram@gmail.com</a></li>
          </ul>
          <div data-reveal className="mt-8 flex gap-3">
            {SOCIAL.map(([icon, label, href]) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="flex size-10 items-center justify-center rounded-full border border-gold/40 text-ivory/80 transition hover:border-gold hover:text-gold">
                <FontAwesomeIcon icon={icon} className="size-3.5" />
              </a>
            ))}
          </div>
        </div>

        <div className="md:col-span-6 md:col-start-7">
          <div data-reveal><Eyebrow className="text-gold-soft">Programmes</Eyebrow></div>
          <ul className="mt-5 divide-y divide-gold/20 border-y border-gold/20">
            {PROGRAMMES.map(([name, line, href]) => {
              const body = (
                <>
                  <span className="font-display text-xl">{name}</span>
                  <span className="text-right text-sm text-ivory/55">{line}</span>
                </>
              );
              return (
                <li data-reveal key={name}>
                  {href ? (
                    <a href={href} target="_blank" rel="noreferrer" className="flex items-baseline justify-between gap-4 py-4 transition-[padding] hover:pl-2">{body}</a>
                  ) : (
                    <div className="flex items-baseline justify-between gap-4 py-4">{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <footer className="border-t border-gold/15 px-[var(--space-gutter)] py-8 text-xs text-ivory/45">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-4">
          <span className="flex items-center gap-3">
            <Image src="/images/brand-emblem.png" alt="Sai Geetha Ashram emblem" width={72} height={74} className="size-8 rounded-full" />
            © {SITE.name}
          </span>
          <span>3D models from Sketchfab (CC BY 4.0) · Dawn HDRI by Greg Zaal, Poly Haven (CC0). Full credits in the repository.</span>
        </div>
      </footer>
    </section>
  );
}
