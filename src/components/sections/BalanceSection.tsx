"use client";

import { useEffect, useRef, useState } from "react";
import { Stage } from "@/components/layout/Stage";
import { Eyebrow, Sanskrit } from "@/components/ui/Type";
import { AuraDrawing } from "@/components/ui/svg/AuraDrawing";
import { useChapter } from "@/animations/scroll/useChapter";
import { journey } from "@/three/journey/store";
import { BalanceScene, CHAKRA_START, CHAKRA_SPAN } from "@/three/scenes/BalanceScene";
import { CHAKRAS } from "@/constants/chakras";
import { ChakraSymbol } from "@/components/ui/svg/ChakraSymbol";

/** Press-and-hold breath control; the ring fills as the 3D figure inhales. */
function BreathButton() {
  const ring = useRef<SVGCircleElement>(null);
  const [holding, setHolding] = useState(false);

  useEffect(() => {
    let raf = 0;
    const loop = () => {
      journey.breath += ((journey.breathHold ? 1 : 0) - journey.breath) * 0.02;
      if (ring.current) ring.current.style.strokeDashoffset = String(1 - journey.breath);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const set = (v: boolean) => {
    journey.breathHold = v;
    setHolding(v);
  };

  return (
    <button
      type="button"
      onPointerDown={() => set(true)}
      onPointerUp={() => set(false)}
      onPointerLeave={() => set(false)}
      onKeyDown={(e) => (e.key === " " || e.key === "Enter") && set(true)}
      onKeyUp={() => set(false)}
      className="relative flex size-28 shrink-0 select-none items-center justify-center rounded-full"
      aria-label="Press and hold to breathe in; release to breathe out"
    >
      <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90">
        <circle cx="50" cy="50" r="47" fill="none" stroke="rgba(196,154,82,0.3)" strokeWidth="0.6" />
        <circle ref={ring} cx="50" cy="50" r="47" fill="none" stroke="#EDDCBD" strokeWidth="1.2" pathLength={1} strokeDasharray={1} strokeDashoffset={1} strokeLinecap="round" />
      </svg>
      <span className="font-label text-[0.62rem] uppercase tracking-[0.3em] text-ivory/85">{holding ? "Inhale" : "Hold"}</span>
    </button>
  );
}

/** Chakra i wakes at this fraction of the section (same timing as the 3D scene). */
const STEP = CHAKRA_SPAN / 7;
const wakeAt = (i: number) => CHAKRA_START + i * STEP;

/**
 * The seven drawn chakra symbols in a column beside the figure, each linked by a thin
 * line of light to its point on the body. Positions follow the 3D figure every frame.
 */
function ChakraColumn() {
  const root = useRef<HTMLDivElement>(null);
  const syms = useRef<(HTMLDivElement | null)[]>([]);
  const lines = useRef<(SVGLineElement | null)[]>([]);

  useEffect(() => {
    let raf = 0;
    const loop = () => {
      const r = root.current?.getBoundingClientRect();
      const pts = journey.chakraScreen;
      if (r) {
        // Follow the 3D figure when it is live; otherwise (no WebGL / still loading)
        // stand the symbols in a calm column on the right so the content still works.
        const live = pts[0]!.ok;
        const vh = window.innerHeight;
        const span = live ? pts[0]!.y - pts[6]!.y : vh * 0.6;
        const gap = Math.max(82, span / 6);
        const mid = live ? (pts[0]!.y + pts[6]!.y) / 2 : vh * 0.5;
        const colX = live
          ? Math.min(...pts.map((p) => p.x)) - Math.min(window.innerWidth * 0.15, 230)
          : window.innerWidth * 0.68;
        pts.forEach((p, i) => {
          const y = mid + (3 - i) * gap;
          const el = syms.current[i];
          if (el) el.style.transform = `translate(${colX - r.left}px, ${y - r.top}px) translate(-50%, -50%)`;
          const ln = lines.current[i];
          if (ln) {
            ln.style.display = live ? "" : "none";
            ln.setAttribute("x1", String(colX - r.left + 40));
            ln.setAttribute("y1", String(y - r.top));
            ln.setAttribute("x2", String(p.x - r.left));
            ln.setAttribute("y2", String(p.y - r.top));
          }
        });
        root.current!.style.visibility = "visible";
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div ref={root} className="pointer-events-none absolute inset-0 hidden md:block" style={{ visibility: "hidden" }}>
      <svg className="absolute inset-0 h-full w-full overflow-visible" aria-hidden>
        {CHAKRAS.map((c, i) => (
          <line
            key={c.name}
            data-line={i}
            ref={(l) => {
              lines.current[i] = l;
            }}
            stroke={c.color}
            strokeWidth={0.8}
            strokeDasharray="2 5"
            style={{ opacity: 0 }}
          />
        ))}
      </svg>
      {CHAKRAS.map((c, i) => (
        <div
          key={c.name}
          ref={(el) => {
            syms.current[i] = el;
          }}
          className="absolute left-0 top-0 size-[4.75rem]"
        >
          {/* faint resting outline */}
          <ChakraSymbol chakra={c} drawn className="absolute inset-0 text-gold/20" />
          {/* glow halo */}
          <div
            data-halo={i}
            className="absolute -inset-5 rounded-full"
            style={{ background: `radial-gradient(circle, ${c.color}55, transparent 65%)`, opacity: 0 }}
          />
          {/* the living symbol, drawn with scroll */}
          <div data-sym={i} className="absolute inset-0" style={{ color: c.color, filter: `drop-shadow(0 0 5px ${c.color})` }}>
            <ChakraSymbol chakra={c} className="h-full w-full" />
          </div>
        </div>
      ))}
    </div>
  );
}

function BalanceOverlay() {
  const ref = useRef<HTMLDivElement>(null);
  useChapter(ref, (tl, q) => {
    // heading is visible as the section scrolls in; it gives way to the chakras
    tl.to(q("[data-a]"), { autoAlpha: 0, y: -30, stagger: 0.01, duration: 0.04 }, CHAKRA_START - 0.05);

    CHAKRAS.forEach((_, i) => {
      const t = wakeAt(i);
      const last = i === CHAKRAS.length - 1;
      tl.to(q(`[data-sym="${i}"] [data-draw]`), { strokeDashoffset: 0, stagger: 0.0006, duration: STEP * 0.55, ease: "power1.inOut" }, t)
        .to(q(`[data-sym="${i}"] [data-bija]`), { opacity: 1, duration: STEP * 0.3 }, t + STEP * 0.4)
        .to(q(`[data-halo="${i}"]`), { opacity: 1, duration: STEP * 0.4 }, t + STEP * 0.3)
        .to(q(`[data-line="${i}"]`), { opacity: 0.7, duration: STEP * 0.4 }, t + STEP * 0.3)
        .fromTo(q(`[data-card="${i}"]`), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: STEP * 0.35 }, t + STEP * 0.1);
      if (!last) {
        tl.to(q(`[data-card="${i}"]`), { autoAlpha: 0, y: -16, duration: STEP * 0.25 }, t + STEP * 0.85)
          .to(q(`[data-halo="${i}"]`), { opacity: 0.35, duration: STEP * 0.3 }, t + STEP)
          .to(q(`[data-line="${i}"]`), { opacity: 0.25, duration: STEP * 0.3 }, t + STEP);
      }
    });

    // crown: all seven glow together, then the practices
    const crown = CHAKRA_START + CHAKRA_SPAN;
    tl.to(q("[data-halo]"), { opacity: 1, duration: 0.03 }, crown + 0.01)
      .to(q("[data-line]"), { opacity: 0.6, duration: 0.03 }, crown + 0.01)
      .to(q(`[data-card="6"]`), { autoAlpha: 0, duration: 0.02 }, crown + 0.04)
      .fromTo(q("[data-k1] > *"), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, stagger: 0.01, duration: 0.03 }, crown + 0.06)
      .to(q("[data-k1]"), { autoAlpha: 0, duration: 0.02 }, crown + 0.14)
      .fromTo(q("[data-k2] > *"), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, stagger: 0.01, duration: 0.03 }, crown + 0.16);
  });

  return (
    <div ref={ref} className="relative flex h-full items-center">
      <Sanskrit className="bottom-[6svh] right-0 text-[7rem] md:text-[10rem]">श्वास</Sanskrit>
      <ChakraColumn />
      <div className="relative w-full max-w-md -translate-y-[4svh] md:max-w-xl">
        <div data-a>
          <Eyebrow className="text-gold-soft">IV · Inner Balance</Eyebrow>
        </div>
        <h2 data-a className="mt-5 font-display text-[length:var(--text-h2)] font-light leading-[1.1] text-ivory">
          Still the mind.
          <br />
          <em className="text-gold-soft">Wake the light within.</em>
        </h2>
        <div data-a className="mt-8 flex items-center gap-6">
          <BreathButton />
          <p className="max-w-[16rem] text-sm leading-relaxed text-ivory/65">
            Press and hold to breathe with the figure. Keep scrolling, and the seven centres wake one by one.
          </p>
        </div>

        {/* One card per chakra, shown as it wakes */}
        {CHAKRAS.map((c, i) => (
          <div key={c.name} data-card={i} className="invisible absolute inset-x-0 top-1/2 max-w-md -translate-y-1/2">
            <p className="font-label text-[0.68rem] uppercase tracking-[0.3em]" style={{ color: c.color }}>
              {i + 1} / 7 · {c.meaning}
            </p>
            <h3 className="mt-3 flex items-baseline gap-4 font-display text-[length:var(--text-h2)] font-light leading-tight text-ivory">
              {c.name}
              <span className="font-sanskrit text-[0.6em] text-ivory/45">{c.devanagari}</span>
            </h3>
            <dl className="mt-5 grid grid-cols-3 gap-4 border-y border-ivory/10 py-4 text-sm">
              <div>
                <dt className="text-[0.62rem] uppercase tracking-[0.25em] text-ivory/45">Place</dt>
                <dd className="mt-1 text-ivory/85">{c.place}</dd>
              </div>
              <div>
                <dt className="text-[0.62rem] uppercase tracking-[0.25em] text-ivory/45">Element</dt>
                <dd className="mt-1 text-ivory/85">{c.element}</dd>
              </div>
              <div>
                <dt className="text-[0.62rem] uppercase tracking-[0.25em] text-ivory/45">Seed sound</dt>
                <dd className="mt-1 text-ivory/85">{c.bija}</dd>
              </div>
            </dl>
            <p className="mt-4 text-ivory/70">{c.governs}</p>
          </div>
        ))}

        <div data-k1 className="absolute top-1/2 -translate-y-1/2">
          <div className="invisible"><Eyebrow className="text-gold-soft">Shwasa Dhyana Kriya · Tune-in</Eyebrow></div>
          <p className="invisible mt-4 font-display text-[length:var(--text-h2)] font-light leading-tight text-ivory">A second-dimensional awakening.</p>
          <p className="invisible mt-4 text-ivory/70">
            A cleansing process to still the turbulent mind, unravel repeated thought patterns, and tune into the infinite.
          </p>
        </div>

        <div data-k2 className="absolute top-1/2 -translate-y-1/2">
          <div className="invisible"><Eyebrow className="text-gold-soft">Hamsa Mandala Kriya · Door to Ananda</Eyebrow></div>
          <p className="invisible mt-4 font-display text-[length:var(--text-h2)] font-light leading-tight text-ivory">A third-dimensional awakening.</p>
          <p className="invisible mt-4 text-ivory/70">
            Like the musk deer searching the forest for a fragrance it carries, we seek bliss outside. Tune the body and mind, and the door to Ananda opens within.
          </p>
        </div>
      </div>
    </div>
  );
}

/** Aura yantra behind the canvas, so the figure covers it; drawn and turned by scroll. */
function BalanceAura() {
  const ref = useRef<HTMLDivElement>(null);
  useChapter(ref, (tl, q) => {
    tl.to(q("[data-draw]"), { strokeDashoffset: 0, stagger: 0.004, duration: 0.6, ease: "none" }, 0)
      .to(q("[data-aura]"), { rotate: 30, duration: 1, ease: "none" }, 0);
  });
  return (
    <div ref={ref} className="h-full w-full">
      <div data-aura className="absolute left-[72%] top-1/2 w-[min(88svh,52rem)] -translate-x-1/2 -translate-y-1/2 opacity-60">
        <AuraDrawing className="w-full" />
      </div>
    </div>
  );
}

export function BalanceSection() {
  return (
    <Stage id="inner-balance" label="Inner Balance" length={4.4} tone="#0F1C24" Scene={BalanceScene} backdrop={<BalanceAura />}>
      <BalanceOverlay />
    </Stage>
  );
}
