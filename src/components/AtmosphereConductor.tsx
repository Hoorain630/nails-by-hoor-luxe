"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * One continuous color journey for the whole page, scrubbed by scroll.
 * Three translucent tints (two radial pools + one vertical wash) glide
 * through the palette below; the interpolation is piecewise across the
 * stops, so no section ever has a visible boundary.
 *
 * Journey: pearl white → champagne → warm ivory → blush pink →
 *          rose quartz → champagne glow → soft nude beige → warm pearl
 */
/* Neutral pearl-and-champagne room; blush exists only as a brief warm
   reflection near the spill, never as the environment itself. */
const JOURNEY_A = [
  "rgba(249,246,243,0.52)", // pearl white
  "rgba(244,214,206,0.30)", // blush *reflection* (spill warmth, low alpha)
  "rgba(239,231,223,0.48)", // champagne
  "rgba(245,241,236,0.46)", // warm ivory
  "rgba(242,230,214,0.44)", // champagne glow
  "rgba(236,227,218,0.44)", // soft beige
  "rgba(250,247,243,0.52)", // warm pearl
];
const JOURNEY_B = [
  "rgba(250,244,238,0.42)",
  "rgba(242,216,206,0.24)",
  "rgba(244,234,224,0.38)",
  "rgba(248,242,235,0.36)",
  "rgba(240,228,212,0.36)",
  "rgba(238,229,219,0.36)",
  "rgba(248,243,237,0.42)",
];
const JOURNEY_C = [
  "rgba(249,246,243,0.46)",
  "rgba(246,226,218,0.28)",
  "rgba(243,235,227,0.42)",
  "rgba(247,242,236,0.40)",
  "rgba(244,234,220,0.40)",
  "rgba(240,232,223,0.40)",
  "rgba(250,246,241,0.46)",
];

export default function AtmosphereConductor() {
  useLayoutEffect(() => {
    const root = document.documentElement;
    const a = gsap.utils.interpolate(JOURNEY_A);
    const b = gsap.utils.interpolate(JOURNEY_B);
    const c = gsap.utils.interpolate(JOURNEY_C);

    const st = ScrollTrigger.create({
      trigger: document.body,
      start: "top top",
      end: "bottom bottom",
      scrub: 1.4,
      onUpdate(self) {
        const p = self.progress;
        gsap.set(root, {
          "--atmo-a": a(p),
          "--atmo-b": b(p),
          "--atmo-c": c(p),
          // whisper of depth: the environment drifts up 2.5% over the journey
          "--atmo-shift": `${(-2.5 * p).toFixed(3)}%`,
        });
      },
    });

    return () => st.kill();
  }, []);

  return null;
}
