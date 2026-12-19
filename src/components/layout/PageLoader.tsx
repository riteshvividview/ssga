"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useProgress } from "@react-three/drei";
import { gsap } from "@/animations/gsap";
import { useLenis } from "@/animations/scroll/SmoothScroll";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import { journey } from "@/three/journey/store";
import { HOME_STAGES, onReadyChange, readyCount, resetStages } from "@/three/readiness";

/** Fired once the page is revealed; the hero entrance and text reveals start on it. */
export const REVEAL_EVENT = "site:revealed";
export const isRevealed = () => typeof window !== "undefined" && !!(window as unknown as { __revealed?: boolean }).__revealed;

/**
 * Full-screen loader. The page opens only when every 3D stage has loaded its models and
 * warmed up (shaders compiled, shadows drawn), and the fonts are in. Scroll stays locked
 * until then. Without WebGL it waits for the fonts only. A safety timeout never lets a
 * slow network trap the visitor.
 */
const MAX_WAIT = 25000;

/** Marks the page revealed; TextMotion starts the hero entrance on this event. */
function announce() {
  if ((window as unknown as { __revealed?: boolean }).__revealed) return;
  (window as unknown as { __revealed?: boolean }).__revealed = true;
  document.documentElement.classList.add("revealed");
  journey.revealedAt = performance.now();
  window.dispatchEvent(new Event(REVEAL_EVENT));
}

export function PageLoader(props: { /** Ids of the 3D stages this page waits for */ stages?: readonly string[] }) {
  // the loader runs once, on the first page of a visit; later pages open behind the route veil
  const [first] = useState(() => !isRevealed());
  return first ? <FirstLoad {...props} /> : <Arrive {...props} />;
}

/**
 * A later page: it opens behind the curtain that RouteTransition raised, waits for any 3D scenes
 * (cached by then; never longer than a few seconds), then unlocks scrolling and slides the curtain
 * away upwards. Reduced motion: the curtain is simply gone.
 */
const ARRIVE_MAX = 3500;
/** The look of the curtain, shared with RouteTransition so that one takes over from the other unseen. */
export const CURTAIN = "fixed inset-0 z-[60] flex items-center justify-center border-y border-[#e8c27a]/60 bg-[#1B140E]";

function Arrive({ stages: wanted = HOME_STAGES }: { stages?: readonly string[] }) {
  const lenis = useLenis();
  const webgl = useWebGLSupport();
  const [stages, setStages] = useState(() => {
    resetStages(wanted);
    return 0;
  });
  const [timedOut, setTimedOut] = useState(false);
  const [gone, setGone] = useState(false);
  const veil = useRef<HTMLDivElement>(null);
  useEffect(() => onReadyChange(() => setStages(readyCount(wanted))), [wanted]);
  useEffect(() => {
    const t = setTimeout(() => setTimedOut(true), ARRIVE_MAX);
    return () => clearTimeout(t);
  }, []);
  const done = webgl !== "pending" && (webgl === null || stages >= wanted.length || timedOut);

  useEffect(() => {
    const at = location.hash.length > 1 ? document.getElementById(location.hash.slice(1)) : null;
    if (!done) {
      window.scrollTo(0, 0);
      lenis?.scrollTo(0, { immediate: true, force: true });
      lenis?.stop();
      document.documentElement.style.overflow = "hidden";
      return;
    }
    lenis?.start();
    document.documentElement.style.overflow = "";
    if (at) {
      lenis?.resize(); // it still holds the last page's height
      if (lenis) lenis.scrollTo(at, { immediate: true, force: true });
      else at.scrollIntoView();
    }
    journey.revealedAt = performance.now();
    const el = veil.current;
    if (!el) return; // a kept page shown again by the Back button: its curtain went up long ago
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const t = setTimeout(() => setGone(true), 0);
      return () => clearTimeout(t);
    }
    // a short breath first: the new page has just been built and its first frames are the slowest
    const tl = gsap.timeline({ delay: 0.15, onComplete: () => setGone(true) });
    tl.to(el.querySelector("img"), { y: -40, autoAlpha: 0, duration: 0.35, ease: "power2.in" }, 0).to(el, { yPercent: -100, duration: 0.75, ease: "power3.inOut" }, 0.1);
    return () => void tl.kill();
  }, [done, lenis]);

  if (gone) return null;
  return (
    <div
      role="status"
      aria-label={done ? "Loaded" : "Loading"}
      ref={veil}
      data-veil
      className={`${CURTAIN} ${done ? "pointer-events-none" : ""}`}
    >
      <Image src="/images/brand-emblem.png" alt="" width={72} height={74} className="size-14 rounded-full" />
    </div>
  );
}

function FirstLoad({ stages: wanted = HOME_STAGES }: { stages?: readonly string[] }) {
  const webgl = useWebGLSupport();
  const lenis = useLenis();
  const { progress: assets } = useProgress();
  const [stages, setStages] = useState(() => readyCount(wanted));
  const [fonts, setFonts] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => onReadyChange(() => setStages(readyCount(wanted))), [wanted]);
  useEffect(() => {
    document.fonts.ready.then(() => setFonts(true));
    const t = setTimeout(() => setTimedOut(true), MAX_WAIT);
    return () => clearTimeout(t);
  }, []);

  const no3D = webgl === null;
  const done = fonts && (no3D || stages >= wanted.length || timedOut) && webgl !== "pending";
  // Downloads finish fast; preparing each 3D scene (decoding, shaders, first frames) is
  // the slow part, so it carries most of the weight. While a scene is still preparing,
  // the bar creeps slowly toward the next step instead of sitting still.
  const target = done ? 100 : no3D ? (fonts ? 100 : 40) : Math.min(99, (assets / 100) * 25 + (wanted.length ? stages / wanted.length : 1) * 75);
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (gone) return;
    let raf = 0;
    const tick = () => {
      setShown((v) => {
        const next = done ? 100 : Math.min(target + 75 / Math.max(1, wanted.length) - 2, 99);
        const goal = v < target ? target : next;
        const rate = v < target ? 0.12 : 0.004; // catch up quickly, creep slowly
        return v + (goal - v) * rate;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, done, gone, wanted.length]);
  const pct = Math.min(100, Math.round(shown));

  // lock scrolling while loading; start from the top
  useEffect(() => {
    if (done) {
      lenis?.start();
      document.documentElement.style.overflow = "";
      // arriving from another page at a section ("/#visit"): start there, not at the top
      const at = location.hash.length > 1 ? document.getElementById(location.hash.slice(1)) : null;
      if (at) {
        if (lenis) lenis.scrollTo(at, { immediate: true, force: true });
        else at.scrollIntoView();
      }
      // the loader slides up like a curtain; once it has cleared the screen the hero
      // opens (camera move) and the text animations begin
      const a = setTimeout(announce, 900);
      const t = setTimeout(() => setGone(true), 1100);
      return () => {
        clearTimeout(a);
        clearTimeout(t);
      };
    }
    window.scrollTo(0, 0);
    lenis?.scrollTo(0, { immediate: true });
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
  }, [done, lenis]);

  if (gone) return null;
  return (
    <>
    <div
      role="status"
      aria-live="polite"
      aria-label={done ? "Loaded" : `Loading, ${pct}%`}
      className={`fixed inset-0 z-[60] flex flex-col items-center justify-center bg-[#1B140E] text-ivory transition-transform duration-[900ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${done ? "pointer-events-none -translate-y-full" : "translate-y-0"}`}
    >
      <div className={`flex flex-col items-center transition-opacity duration-300 ${done ? "opacity-0" : "opacity-100"}`}>
      <Image src="/images/brand-emblem.png" alt="" width={72} height={74} priority className="size-16 rounded-full motion-safe:animate-pulse" />
      <p className="mt-6 font-label text-xs uppercase tracking-[0.35em] text-ivory/80">Sai Geetha Ashram</p>
      <div className="mt-6 h-px w-48 overflow-hidden bg-ivory/15">
        <div className="h-full bg-gold-soft" style={{ width: `${pct}%` }} />
      </div>
      <p className="mt-3 font-label text-[0.6rem] tracking-[0.3em] text-ivory/40">{pct}%</p>
      </div>
    </div>
    </>
  );
}
