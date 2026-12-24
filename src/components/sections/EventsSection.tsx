import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { Eyebrow, Sanskrit } from "@/components/ui/Type";
import { Plate } from "@/components/ui/Plate";
import { EmberField } from "@/components/ui/EmberField";
import { EventMotif } from "@/components/ui/svg/EventMotif";
import { EVENTS, type AshramEvent } from "@/constants/events";
import { cn } from "@/lib/cn";

/**
 * V · Gatherings. A calm, static 3 x 2 grid of equal event cards: no hover-select, no scroll
 * choreography. The previous lamp-and-motif version is in .claude/revert/events-lamp.
 * Facts from the Ashram's own pages (src/constants/events.ts).
 */

function Actions({ ev }: { ev: AshramEvent }) {
  return (
    <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2 pt-5 max-md:pt-4">
      {ev.cta && (
        <a
          href={ev.cta.href}
          {...(ev.cta.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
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
function CardBed({ ev }: { ev: AshramEvent }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {ev.image && <Plate name={ev.image} sizes="200px" className="absolute -inset-8 -scale-y-100 opacity-45 blur-2xl saturate-150" />}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1a110c]/30 via-[#1a110c]/55 to-[#1a110c]/85" />
      <EventMotif drawn motif={ev.motif} className="absolute -right-10 -bottom-10 size-44 opacity-20" />
    </div>
  );
}

/** One gathering. Every card has the same shape; a confirmed date adds its date lines. */
function EventCard({ ev }: { ev: AshramEvent }) {
  return (
    <article className="flex w-full flex-col overflow-hidden rounded-2xl md:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-2.5rem)/3)] bg-[#1a110c]/75 backdrop-blur-sm ring-1 ring-ivory/10">
      {ev.image ? (
        <Plate name={ev.image} sizes="(min-width:1024px) 30vw, (min-width:768px) 50vw, 100vw" className="aspect-[3/2] w-full text-ivory" />
      ) : (
        <div aria-hidden className="relative flex aspect-[3/2] w-full items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_60%,#5a2a12,#1a110c_75%)]">
          <EventMotif drawn motif={ev.motif} className="size-[70%] text-gold-soft opacity-70" />
        </div>
      )}
      <div className="relative isolate flex flex-1 flex-col p-6 max-md:p-5">
        <CardBed ev={ev} />
        <div className="flex flex-col items-start gap-3">
          <DateChip ev={ev} />
          <span className="font-label text-[0.6rem] uppercase tracking-[0.22em] text-ivory/45">{ev.kind}</span>
        </div>
        <h3 className="mt-4 font-display text-2xl leading-tight text-ivory max-md:mt-3 max-md:text-[1.35rem]">{ev.name}</h3>
        {ev.date && (
          <>
            <p className="mt-2 text-sm text-ivory/85">{ev.date}</p>
            <p className="text-sm text-ivory/50">{`${ev.when} · ${ev.where}`}</p>
          </>
        )}
        <p className="mt-3 text-sm leading-relaxed text-ivory/70">{ev.summary}</p>
        <Actions ev={ev} />
      </div>
    </article>
  );
}

export function EventsSection() {
  return (
    <section id="gatherings" aria-label="Gatherings at the Ashram" data-tone="#140D09" className="relative overflow-hidden px-6 py-[14svh] max-md:px-5 max-md:pt-[5svh] max-md:pb-[6svh] md:px-12">
      <EmberField className="absolute inset-0 h-full w-full [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_75%,transparent)]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_80%,transparent)] md:block">
        <EventMotif drawn motif="lotus9" className="motif-turn absolute -left-[12vw] top-[18%] size-[48vw] opacity-[0.07]" />
        <EventMotif drawn motif="ripples" className="motif-turn absolute -right-[14vw] bottom-[4%] size-[44vw] opacity-[0.06]" />
      </div>
      <Sanskrit className="right-0 top-[4svh] text-[4.5rem] md:text-[8rem]">सत्सङ्ग</Sanskrit>
      <div className="relative mx-auto max-w-7xl">
        <Eyebrow className="text-gold-soft">V · Gatherings</Eyebrow>
        <h2 className="mt-4 font-display text-[length:var(--text-h2)] font-light leading-[1.1] text-ivory">
          Come, sit <em className="text-gold-soft">with us.</em>
        </h2>
        <div className="mt-12 flex flex-wrap justify-center gap-5 max-md:mt-7 max-md:gap-4">
          {EVENTS.map((e) => (
            <EventCard key={e.id} ev={e} />
          ))}
        </div>
      </div>
    </section>
  );
}
