import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { Eyebrow, Sanskrit } from "@/components/ui/Type";
import { Plate } from "@/components/ui/Plate";
import { EmberField } from "@/components/ui/EmberField";
import { EventMotif } from "@/components/ui/svg/EventMotif";
import { EVENTS, type AshramEvent } from "@/constants/events";
import { cn } from "@/lib/cn";

/**
 * VI · Gatherings. A calm, static bento of event cards: no hover-select, no scroll
 * choreography. The previous lamp-and-motif version is in .claude/revert/events-lamp.
 * Facts from the Ashram's own pages (src/constants/events.ts).
 */

function Actions({ ev }: { ev: AshramEvent }) {
  return (
    <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 pt-5">
      {ev.cta && (
        <a
          href={ev.cta.href}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-3 border-b border-gold/60 pb-1 font-label text-[0.68rem] uppercase tracking-[0.24em] text-gold-soft"
        >
          {ev.cta.label} <FontAwesomeIcon icon={faArrowRight} className="size-3" />
        </a>
      )}
      {ev.contact && (
        <a href={`tel:${ev.contact.replace(/\s/g, "")}`} className="text-sm text-ivory/50">
          {ev.contact}
        </a>
      )}
    </div>
  );
}

function DateChip({ ev }: { ev: AshramEvent }) {
  return (
    <span
      className={cn(
        "inline-block rounded-full border px-3 py-1 font-label text-[0.6rem] uppercase tracking-[0.22em]",
        ev.date ? "border-gold-soft/50 text-gold-soft" : "border-ivory/15 text-ivory/45",
      )}
    >
      {ev.chip ?? "Dates TBA"}
    </span>
  );
}

/** Behind each card's text: its own picture, mirrored, blurred and dimmed, so the
 * photo's colours bleed down into the card, plus that gathering's gold drawing. */
function CardBed({ ev, big }: { ev: AshramEvent; big?: boolean }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <Plate name={ev.image} sizes="200px" className="absolute -inset-8 -scale-y-100 opacity-45 blur-2xl saturate-150" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#1a110c]/30 via-[#1a110c]/55 to-[#1a110c]/85" />
      <EventMotif drawn motif={ev.motif} className={cn("absolute opacity-20", big ? "-right-12 -bottom-12 size-64" : "-right-10 -bottom-10 size-44")} />
    </div>
  );
}

/** A large card for a gathering with a confirmed date. */
function Featured({ ev }: { ev: AshramEvent }) {
  return (
    <article className="relative flex flex-col overflow-hidden rounded-2xl bg-[#1a110c]/75 backdrop-blur-sm ring-1 ring-ivory/10 md:col-span-2 md:flex-row lg:flex-col">
      <Plate name={ev.image} sizes="(min-width:1024px) 40vw, 100vw" className="aspect-[4/3] w-full text-ivory md:aspect-auto md:w-1/2 lg:aspect-[16/10] lg:w-full" />
      <div className="relative isolate flex flex-1 flex-col p-6 md:p-8">
        <CardBed ev={ev} big />
        <div className="flex items-center gap-3">
          <DateChip ev={ev} />
          <span className="font-label text-[0.6rem] uppercase tracking-[0.24em] text-ivory/45">{ev.kind}</span>
        </div>
        <h3 className="mt-4 font-display text-2xl leading-tight text-ivory md:text-3xl">{ev.name}</h3>
        <p className="mt-2 text-ivory/85">{ev.date}</p>
        <p className="text-sm text-ivory/50">{ev.when} · {ev.where}</p>
        <p className="mt-3 text-ivory/70">{ev.summary}</p>
        <Actions ev={ev} />
      </div>
    </article>
  );
}

/** A compact card for a recurring gathering whose dates are not yet announced. */
function Compact({ ev }: { ev: AshramEvent }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl bg-[#1a110c]/75 backdrop-blur-sm ring-1 ring-ivory/10">
      <Plate name={ev.image} sizes="(min-width:1024px) 22vw, (min-width:768px) 50vw, 100vw" className="aspect-[4/3] w-full text-ivory" />
      <div className="relative isolate flex flex-1 flex-col p-5">
        <CardBed ev={ev} />
        <span className="relative"><DateChip ev={ev} /></span>
        <h3 className="relative mt-3 font-display text-xl leading-tight text-ivory">{ev.name}</h3>
        <p className="mt-1 font-label text-[0.6rem] uppercase tracking-[0.22em] text-ivory/45">{ev.kind}</p>
        <p className="mt-3 text-sm text-ivory/65">{ev.summary}</p>
        <Actions ev={ev} />
      </div>
    </article>
  );
}

export function EventsSection() {
  const featured = EVENTS.filter((e) => e.date);
  const rest = EVENTS.filter((e) => !e.date);
  return (
    <section id="gatherings" aria-label="Gatherings at the Ashram" data-tone="#140D09" className="relative overflow-hidden px-6 py-[14svh] md:px-12">
      <EmberField className="absolute inset-0 h-full w-full [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_75%,transparent)]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_80%,transparent)] md:block">
        <EventMotif drawn motif="lotus9" className="motif-turn absolute -left-[12vw] top-[18%] size-[48vw] opacity-[0.07]" />
        <EventMotif drawn motif="ripples" className="motif-turn absolute -right-[14vw] bottom-[4%] size-[44vw] opacity-[0.06]" />
      </div>
      <Sanskrit className="right-0 top-[6svh] text-[6rem] md:text-[8rem]">सत्सङ्ग</Sanskrit>
      <div className="relative mx-auto max-w-7xl">
        <Eyebrow className="text-gold-soft">VI · Gatherings</Eyebrow>
        <h2 className="mt-4 font-display text-[length:var(--text-h2)] font-light leading-[1.1] text-ivory">
          Come, sit <em className="text-gold-soft">with us.</em>
        </h2>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {featured.map((e) => (
            <Featured key={e.id} ev={e} />
          ))}
          {rest.map((e) => (
            <Compact key={e.id} ev={e} />
          ))}
        </div>
      </div>
    </section>
  );
}
