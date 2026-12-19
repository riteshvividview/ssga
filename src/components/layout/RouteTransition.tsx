"use client";

import { useLayoutEffect, useEffect, useRef } from "react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { gsap } from "@/animations/gsap";
import { useLenis } from "@/animations/scroll/SmoothScroll";
import { CURTAIN, REVEAL_EVENT, isRevealed } from "./PageLoader";

/*
 * Page changes inside the site. The page loader runs only on the first visit; after that every
 * internal link is opened by the client router, with no reload. Once the first page is in, every
 * other page and every model is fetched in the background so later pages open at once.
 */
const ROUTES = [
  "/",
  "/about-us",
  "/our-master",
  "/uttaradhikari",
  "/sync-with-nature",
  "/inner-balance",
  "/inner-balance/shwasa-dhyana-kriya",
  "/inner-balance/hamsa-mandala-kriya",
  "/inner-balance/guidelines",
  "/health-and-wellness",
  "/contributions",
  "/utsava",
  "/sarva-dosha",
  "/sarva-dosha/what",
  "/sarva-dosha/why",
  "/sarva-dosha/where",
  "/sarva-dosha/how",
  "/health-and-wellness/new-life",
  "/health-and-wellness/taming-the-toxins",
  "/health-and-wellness/ph-balance",
  "/health-and-wellness/extra-services",
  "/register/shwasa-dhyana-kriya",
  "/register/extra-services",
  "/plug-in",
  "/vsk",
];

const ASSETS = [
  "/draco/draco_decoder.wasm",
  "/draco/draco_wasm_wrapper.js",
  "/models/spiritual/incense.glb",
  "/models/spiritual/om.glb",
  "/models/spiritual/temple-bell.glb",
  "/models/people/seated-meditation.glb",
  "/models/people/meditating-man.glb",
  "/models/people/meditating-woman-saree.glb",
  "/models/meditation/sahasrara.glb",
  "/models/trees/leaf.glb",
  "/models/trees/bodhi-tree.glb",
  "/models/architecture/yoga-barn.glb",
];

export function RouteTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const lenis = useLenis();
  const shownPath = useRef(pathname);
  const curtain = useRef<HTMLDivElement>(null);
  const leaving = useRef(false);

  // Every page opens at its top, before it is painted. (A link to a section, "/#visit", is
  // scrolled to afterwards by the PageLoader.)
  useLayoutEffect(() => {
    if (shownPath.current === pathname) return;
    shownPath.current = pathname;
    const cover = curtain.current;
    const covered = leaving.current;
    leaving.current = false;
    gsap.killTweensOf(cover);
    // A new page brings its own curtain, already closed: take this one away behind it. A page that
    // Next kept from an earlier visit has none, so this one slides away instead.
    const own = [...document.querySelectorAll("[data-veil]")].some((v) => v.getClientRects().length > 0);
    if (covered && !own) gsap.to(cover, { yPercent: -100, duration: 0.75, delay: 0.15, ease: "power3.inOut", onComplete: () => void gsap.set(cover, { autoAlpha: 0 }) });
    else gsap.set(cover, { autoAlpha: 0 });
    window.scrollTo(0, 0);
    lenis?.scrollTo(0, { immediate: true, force: true });
  }, [pathname, lenis]);

  // catch internal links and open them in place
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download") || a.dataset.reload !== undefined) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || !/^https?:$/.test(url.protocol)) return;
      if (/\.[a-z0-9]{2,5}$/i.test(url.pathname)) return; // files
      if (url.pathname === location.pathname) return; // same page: hash links scroll as before
      e.preventDefault();
      if (leaving.current) return;
      const open = () => router.push(url.pathname + url.search + url.hash, { scroll: false });
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return open();
      // the curtain rises over the page, then the next page opens behind it
      leaving.current = true;
      router.prefetch(url.pathname);
      const cover = curtain.current!;
      const img = cover.querySelector("img");
      gsap.set(cover, { autoAlpha: 1, yPercent: 100 });
      gsap.fromTo(img, { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.4, ease: "power2.out", delay: 0.2 });
      gsap.to(cover, { yPercent: 0, duration: 0.55, ease: "power3.inOut", onComplete: open });
      // never leave the visitor behind it if the next page does not come
      clearTimeout(rescue);
      rescue = setTimeout(() => {
        if (!leaving.current) return;
        leaving.current = false;
        gsap.to(cover, { autoAlpha: 0, duration: 0.4 });
      }, 10000);
    };
    let rescue: ReturnType<typeof setTimeout> | undefined;
    document.addEventListener("click", onClick);
    return () => {
      clearTimeout(rescue);
      document.removeEventListener("click", onClick);
    };
  }, [router]);

  // after the first page has opened, fetch every other page and every model in the background
  useEffect(() => {
    let cancelled = false;
    const warm = async () => {
      const idle = (cb: () => void) => ("requestIdleCallback" in window ? requestIdleCallback(cb, { timeout: 3000 }) : setTimeout(cb, 400));
      await new Promise<void>((r) => idle(r));
      ROUTES.forEach((r) => router.prefetch(r));
      for (const url of ASSETS) {
        if (cancelled) return;
        try {
          await fetch(url, { priority: "low" } as RequestInit);
        } catch {
          /* offline: the page fetches it when needed */
        }
      }
    };
    if (isRevealed()) warm();
    else window.addEventListener(REVEAL_EVENT, () => void warm(), { once: true });
    return () => {
      cancelled = true;
    };
  }, [router]);

  return (
    <div ref={curtain} aria-hidden className={CURTAIN} style={{ visibility: "hidden", opacity: 0 }}>
      <Image src="/images/brand-emblem.png" alt="" width={72} height={74} className="size-14 rounded-full" />
    </div>
  );
}
