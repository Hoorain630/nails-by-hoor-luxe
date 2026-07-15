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
const JOURNEY_A = [
  "rgba(255,250,244,0.50)", // pearl white
  "rgba(240,222,200,0.46)", // champagne
  "rgba(248,240,228,0.46)", // warm ivory
  "rgba(243,198,191,0.50)", // blush pink
  "rgba(238,205,207,0.46)", // rose quartz
  "rgba(242,222,198,0.46)", // champagne glow
  "rgba(238,220,204,0.46)", // soft nude beige
  "rgba(252,246,238,0.50)", // warm pearl
];
const JOURNEY_B = [
  "rgba(250,240,232,0.40)",
  "rgba(248,236,222,0.38)",
  "rgba(244,232,216,0.36)",
  "rgba(233,183,178,0.40)",
  "rgba(226,186,192,0.36)",
  "rgba(238,214,186,0.36)",
  "rgba(230,206,186,0.36)",
  "rgba(246,236,226,0.40)",
];
const JOURNEY_C = [
  "rgba(251,247,243,0.46)",
  "rgba(246,238,228,0.42)",
  "rgba(249,243,234,0.42)",
  "rgba(247,222,217,0.42)",
  "rgba(244,224,224,0.40)",
  "rgba(247,236,220,0.40)",
  "rgba(243,230,216,0.40)",
  "rgba(250,245,238,0.44)",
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
