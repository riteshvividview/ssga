import { CONTACTS, SITE } from "@/constants/site";

/** Foot of the plain pages: how to reach the Ashram. A block of its own colour, so the page above never changes while it is read. */
export function PlainContact({ background }: { background: string }) {
  return (
    <footer id="contact" aria-labelledby="contact-title" className="relative text-ivory" style={{ background }}>
      <div className="px-[var(--space-gutter)] pt-[11svh] pb-[9svh]">
        <div className="mx-auto grid max-w-[80rem] items-start gap-x-[clamp(2.5rem,6vw,6rem)] gap-y-10 md:grid-cols-2">
          <div>
            <h2 id="contact-title" className="text-[length:var(--text-h2)] leading-tight">{SITE.name}</h2>
            <address className="mt-4 max-w-sm leading-relaxed text-ivory/75 not-italic">{SITE.address}</address>
          </div>
          <dl className="divide-y divide-gold/20 border-y border-gold/20">
            {CONTACTS.map(([label, phone]) => (
              <div key={label} className="flex items-baseline justify-between gap-4 py-3">
                <dt className="text-sm text-ivory/70">{label}</dt>
                <dd>
                  <a href={`tel:${phone.replace("-", "")}`} className="tabular-nums transition-colors hover:text-gold-soft">{phone}</a>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      <div className="border-t border-gold/15 px-[var(--space-gutter)] py-6 text-xs text-ivory/60">
        <p className="mx-auto max-w-[80rem]">© {SITE.name}</p>
      </div>
    </footer>
  );
}
