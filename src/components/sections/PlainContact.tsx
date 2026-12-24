import { CONTACTS, SITE } from "@/constants/site";
import { FooterBrand, FooterPages, SocialLinks } from "./FooterParts";

/** Foot of the plain pages: how to reach the Ashram, the pages and the social links. A block of its own colour, so the page above never changes while it is read. */
export function PlainContact({ background, current }: { background: string; current: string }) {
  return (
    <footer id="contact" aria-labelledby="contact-title" className="relative text-ivory" style={{ background }}>
      <div className="px-[var(--space-gutter)] pt-12 pb-8 max-md:pt-9 max-md:pb-6">
        <div className="mx-auto grid max-w-[80rem] items-start gap-x-14 gap-y-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <h2 id="contact-title" className="text-[clamp(1.7rem,1.4rem+1vw,2.3rem)] leading-tight">{SITE.name}</h2>
            <address className="mt-2 max-w-sm text-sm leading-normal text-ivory/75 not-italic">{SITE.address}</address>
            <dl className="mt-4 divide-y divide-gold/20 border-y border-gold/20">
              {CONTACTS.map(([label, phone]) => (
                <div key={label} className="flex items-baseline justify-between gap-4 py-1.5 text-sm leading-snug">
                  <dt className="text-ivory/70">{label}</dt>
                  <dd>
                    <a href={`tel:${phone.replace("-", "")}`} className="whitespace-nowrap tabular-nums transition-colors hover:text-gold-soft">{phone}</a>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <nav aria-label="Pages" className="md:col-span-7">
            <FooterPages current={current} compact />
          </nav>
        </div>
      </div>
      <div className="border-t border-gold/15 px-[var(--space-gutter)] py-3 text-xs text-ivory/60">
        <div className="mx-auto flex max-w-[80rem] flex-wrap items-center justify-between gap-4 max-sm:flex-col max-sm:gap-3">
          <FooterBrand />
          <SocialLinks />
        </div>
      </div>
    </footer>
  );
}
