import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebookF, faInstagram, faYoutube } from "@fortawesome/free-brands-svg-icons";
import { Eyebrow } from "@/components/ui/Type";
import { PROGRAMMES, PROGRAMME_TOOLS } from "@/constants/programmes";
import { MORE_PAGES, SITE } from "@/constants/site";
import { cn } from "@/lib/cn";

/** Same order as the menu at the top: About Us, Our Master, Uttaradhikari, Programmes & Events, Health & Wellness. */
const PAGES = [
  ["About Us", "/about-us"],
  ["Our Master", "/our-master"],
  ["Uttaradhikari", "/uttaradhikari"],
] as const;
const HEALTH = ["Health & Wellness", "/health-and-wellness"] as const;
/** The rest of the footer row: everything the top menu's "Programmes & Events" does not already hold. */
const MORE = MORE_PAGES.filter(([, h]) => !PROGRAMMES.some((g) => g.href === h) && !PROGRAMME_TOOLS.some(([, t]) => t === h));

const SOCIAL = [
  [faFacebookF, "Facebook", "https://www.facebook.com/saigeethaashram.org"],
  [faYoutube, "YouTube", "https://www.youtube.com/user/sgashram"],
  [faInstagram, "Instagram", "https://www.instagram.com/saigeethaashram/"],
] as const;

function BigLink({ label, href, current, compact }: { label: string; href: string; current?: string; compact?: boolean }) {
  return (
    <a href={href} aria-current={href === current ? "page" : undefined} className={cn("group flex h-full items-center justify-between gap-3 font-display leading-tight text-ivory/85 transition-colors hover:text-gold-soft aria-[current=page]:text-gold-soft", compact ? "py-3 text-base md:py-3.5 md:text-xl" : "py-3.5 text-lg md:py-7 md:text-2xl")}>
      {label}
      <span aria-hidden className="text-base text-gold/60 transition-transform group-hover:translate-x-1 max-sm:hidden">→</span>
    </a>
  );
}

/** The site's pages, in two columns read downwards. `compact` has lower rows, for the plain pages. */
export function FooterPages({ current, compact }: { current?: string; compact?: boolean }) {
  return (
    <>
      <Eyebrow className="text-gold-soft">Pages</Eyebrow>
      <ul className={cn("grid grid-flow-col grid-cols-2 grid-rows-3 gap-x-8 max-sm:grid-flow-row max-sm:grid-cols-1 max-sm:grid-rows-none md:gap-x-12", compact ? "mt-3" : "mt-5")}>
        {PAGES.map(([label, href]) => (
          <li key={href} className="border-t border-gold/20">
            <BigLink label={label} href={href} current={current} compact={compact} />
          </li>
        ))}
        <li className={cn("row-span-2 border-t border-gold/20", compact ? "py-3 md:py-3.5" : "py-3.5 md:py-7")}>
          <p className={cn("font-display leading-tight text-ivory/85", compact ? "text-base md:text-xl" : "text-lg md:text-2xl")}>Programmes &amp; Events</p>
          <ul className="mt-2 grid grid-cols-2 gap-x-6">
            {[...PROGRAMMES.map((g) => [g.title, g.href] as const), ...PROGRAMME_TOOLS].map(([label, href]) => (
              <li key={href}>
                <a href={href} aria-current={href === current ? "page" : undefined} className="block py-1 text-[0.95rem] text-ivory/70 transition-colors hover:text-gold-soft aria-[current=page]:text-gold-soft">{label}</a>
              </li>
            ))}
          </ul>
        </li>
        <li className="border-t border-gold/20">
          <BigLink label={HEALTH[0]} href={HEALTH[1]} current={current} compact={compact} />
        </li>
      </ul>
      <ul className={cn("flex flex-wrap gap-x-6 gap-y-0.5 border-t border-gold/20 pt-3 max-sm:gap-x-5", compact ? "text-sm" : "text-base")}>
        {MORE.map(([label, href]) => (
          <li key={href}>
            <a href={href} aria-current={href === current ? "page" : undefined} className="block py-1.5 text-ivory/75 transition-colors hover:text-gold-soft aria-[current=page]:text-gold-soft">{label}</a>
          </li>
        ))}
      </ul>
    </>
  );
}

export function FooterBrand() {
  return (
    <span className="flex items-center gap-3">
      <Image src="/images/brand-emblem.png" alt="Sai Geetha Ashram emblem" width={72} height={74} className="size-8 rounded-full" />
      © {SITE.name}
    </span>
  );
}

export function SocialLinks() {
  return (
    <div className="flex gap-3">
      {SOCIAL.map(([icon, label, href]) => (
        <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="flex size-10 items-center justify-center rounded-full border border-gold/40 text-ivory/80 transition hover:border-gold hover:text-gold">
          <FontAwesomeIcon icon={icon} className="size-3.5" />
        </a>
      ))}
    </div>
  );
}
