"use client";

import { useLayoutEffect, useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useLenis } from "@/animations/scroll/SmoothScroll";
import { REVEAL_EVENT, isRevealed } from "./PageLoader";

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
  "/models/health/mortar.glb",
  "/models/spiritual/incense.glb",
  "/models/spiritual/om.glb",
  "/models/spiritual/temple-bell.glb",
  "/models/people/seated-meditation.glb",
  "/models/people/meditating-man.glb",
  "/models/people/meditating-woman-saree.glb",
  "/models/meditation/sahasrara.glb",
  "/models/inner-balance/musk-deer.bin",
  "/models/trees/leaf.glb",
  "/models/trees/bodhi-tree.glb",
  "/models/architecture/yoga-barn.glb",
];

export function RouteTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const lenis = useLenis();
  const shownPath = useRef(pathname);

  // Every page opens at its top, before it is painted. (A link to a section, "/#visit", is
  // scrolled to afterwards by the PageLoader.)
  useLayoutEffect(() => {
    if (shownPath.current === pathname) return;
    shownPath.current = pathname;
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
      router.push(url.pathname + url.search + url.hash, { scroll: false });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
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

  return null;
}
