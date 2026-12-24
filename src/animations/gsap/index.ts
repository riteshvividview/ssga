"use client";

/**
 * Single GSAP entry point. Always import gsap / ScrollTrigger / useGSAP from here
 * so plugins are registered exactly once.
 */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { motion } from "@/constants/theme";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
  gsap.defaults({ ease: motion.easeSacred, duration: motion.durationBase });
  // phones: the address bar showing and hiding resizes the viewport; do not recalculate every
  // scroll position for that (it makes pinned sections jump)
  ScrollTrigger.config({ ignoreMobileResize: true });
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
