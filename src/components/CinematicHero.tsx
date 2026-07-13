"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Bottle from "./Bottle";
import { brand, hero } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

/* Deterministic particle field (SSR-safe — no Math.random at render). */
const PARTICLES = [
  { left: "8%", top: "22%", size: 7, delay: 0 },
  { left: "16%", top: "68%", size: 5, delay: 1.2 },
  { left: "24%", top: "38%", size: 4, delay: 2.1 },
  { left: "35%", top: "80%", size: 6, delay: 0.6 },
  { left: "44%", top: "16%", size: 5, delay: 1.8 },
  { left: "58%", top: "74%", size: 7, delay: 2.6 },
  { left: "66%", top: "28%", size: 4, delay: 0.9 },
  { left: "74%", top: "58%", size: 6, delay: 1.5 },
  { left: "83%", top: "20%", size: 5, delay: 2.3 },
  { left: "90%", top: "64%", size: 7, delay: 0.3 },
  { left: "50%", top: "48%", size: 4, delay: 3.1 },
  { left: "12%", top: "88%", size: 5, delay: 2.9 },
];

export default function CinematicHero() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      () => {
        const q = gsap.utils.selector(sectionRef);

        /* Scene 1 — idle: gentle float on the bottle itself. */
        const idle = gsap.to(q(".bottle-inner"), {
          y: -14,
          duration: 3.4,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });

        /* Scenes 2–6 — the pinned scroll story. */
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=3400",
            scrub: 1,
            pin: true,
            anticipatePin: 1,
          },
          defaults: { ease: "none" },
        });

        // Scene 2 — copy retires, the video softens to a backdrop, and the
        // animatable bottle takes centre stage with a slow luxury drift
        tl.to(q(".hero-copy"), { opacity: 0, y: -70, duration: 0.12 }, 0.02)
          .to(q(".hero-scrollhint"), { opacity: 0, duration: 0.06 }, 0.02)
          .to(q(".hero-dim"), { opacity: 0.72, duration: 0.16, ease: "sine.inOut" }, 0.03)
          .fromTo(
            q(".bottle-wrap"),
            { opacity: 0, y: 120, scale: 0.9 },
            { opacity: 1, y: 40, scale: 1.08, rotation: -3, duration: 0.2, ease: "sine.out" },
            0.05
          )

          // Scene 3 — the cap twists, lifts; glow + sparkles
          .to(q(".bottle-cap"), { rotation: 18, transformOrigin: "50% 85%", duration: 0.05, ease: "sine.in" }, 0.3)
          .to(q(".bottle-cap"), { y: -110, x: 26, rotation: 42, duration: 0.12, ease: "sine.out" }, 0.35)
          .to(q(".bottle-glow"), { opacity: 1, duration: 0.08 }, 0.36)
          .to(q(".spark"), { opacity: 1, scale: 1.25, transformOrigin: "center", stagger: 0.012, duration: 0.05 }, 0.38)
          .to(q(".spark"), { opacity: 0.25, stagger: 0.012, duration: 0.06 }, 0.5)

          // Scene 4 — polish rises through the neck
          .to(q(".neck-liquid"), { attr: { y: 122, height: 64 }, duration: 0.12, ease: "sine.inOut" }, 0.48)

          // Scene 5 — the luxury spill: slow tilt, liquid spreads
          .to(q(".bottle-wrap"), { rotation: -26, x: -60, y: 90, duration: 0.14, ease: "sine.inOut" }, 0.62)
          .to(q(".spill"), { scale: 26, rotation: 18, duration: 0.24, ease: "power1.inOut" }, 0.66)

          // Scene 6 — polish becomes the reveal: scene fades beneath the liquid
          .to(q(".hero-video, .hero-fallback, .bottle-wrap, .hero-ribbon, .hero-particle"), { opacity: 0, duration: 0.08 }, 0.84)
          .fromTo(
            q(".spill-title"),
            { opacity: 0, y: 46 },
            { opacity: 1, y: 0, duration: 0.1, ease: "sine.out" },
            0.88
          );

        return () => {
          idle.kill();
          tl.scrollTrigger?.kill();
          tl.kill();
        };
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} id="top" aria-label="Nails by Hoor — introduction">
      <div className="relative h-svh min-h-[640px] overflow-hidden">
        {/* Provided animated background video, image as poster + fallback */}
        <img
          src="/images/bg-liquid.png"
          alt=""
          aria-hidden="true"
          className="hero-fallback absolute inset-0 h-full w-full object-cover"
        />
        <video
          className="hero-video absolute inset-0 h-full w-full object-cover"
          src="/video/bottle-hero.mp4"
          poster="/images/bg-liquid.png"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        />
        {/* soft pearl veil so type stays legible and the scene stays light */}
        <div className="hero-veil absolute inset-0 bg-gradient-to-r from-pearl/85 via-pearl/30 to-pearl/10" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-pearl/70 to-transparent" />
        {/* pearl dim that rises as the story begins, softening the video to a backdrop */}
        <div className="hero-dim absolute inset-0 bg-pearl opacity-0" />

        {/* drifting light ribbons */}
        <div className="hero-ribbon absolute -left-24 top-1/4 h-72 w-[46rem] rotate-[-12deg] rounded-full bg-gradient-to-r from-blush/40 via-champagne/30 to-transparent blur-3xl animate-drift" />
        <div
          className="hero-ribbon absolute right-0 bottom-10 h-60 w-[38rem] rotate-[9deg] rounded-full bg-gradient-to-l from-blush-deep/30 via-blush/25 to-transparent blur-3xl animate-drift"
          style={{ animationDelay: "-7s" }}
        />

        {/* floating luxury particles */}
        {PARTICLES.map((p, i) => (
          <span
            key={i}
            aria-hidden="true"
            className="hero-particle absolute rounded-full bg-gradient-to-br from-white to-blush-deep/70 shadow-[0_0_12px_rgba(232,167,158,0.65)] animate-float"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              animationDelay: `${p.delay}s`,
              animationDuration: `${6 + (i % 4)}s`,
            }}
          />
        ))}

        {/* hero copy */}
        <div className="hero-copy relative z-10 mx-auto flex h-full max-w-7xl items-center px-6 md:px-10">
          <div className="w-full min-w-0 max-w-xl pt-24">
            <p className="eyebrow mb-6">✦ {hero.eyebrow} ✦</p>
            <h1 className="display text-5xl sm:text-6xl md:text-7xl xl:text-[5.4rem]">
              {hero.titleLine1}
              <br />
              <em>{hero.titleLine2}</em>
            </h1>
            <p className="mt-7 max-w-md leading-relaxed text-taupe">{hero.subtitle}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href={hero.primaryCta.href} className="btn-luxe">
                {hero.primaryCta.label}
              </a>
              <a
                href={hero.secondaryCta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                {hero.secondaryCta.label}
              </a>
            </div>
          </div>
        </div>

        {/* the bottle — main character, above the video */}
        <div className="bottle-wrap pointer-events-none absolute inset-0 z-20 hidden items-center justify-center opacity-0 md:flex">
          <div className="bottle-inner">
            <Bottle className="h-[62vh] max-h-[560px] w-auto drop-shadow-[0_30px_50px_rgba(166,120,92,0.35)]" />
          </div>
        </div>

        {/* the spill — grows from the bottle's mouth into a full-screen reveal */}
        <div className="pointer-events-none absolute inset-0 z-30 hidden items-center justify-center md:flex">
          <div
            className="spill h-[130px] w-[130px] scale-0 rounded-[45%_55%_52%_48%/48%_45%_55%_52%] will-change-transform"
            style={{
              background:
                "radial-gradient(circle at 40% 35%, #f8d5cc 0%, #f3c6bf 38%, #e8a79e 72%, #dd9186 100%)",
              transform: "scale(0)",
            }}
          />
          <p className="spill-title display absolute text-center text-4xl text-ink opacity-0 md:text-6xl">
            The <em>Collections</em>
            <span className="mt-6 block text-[0.68rem] font-[family-name:var(--font-body)] uppercase not-italic tracking-[0.3em] text-charcoal/70">
              Keep scrolling
            </span>
          </p>
        </div>

        {/* scroll hint */}
        <div className="hero-scrollhint absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-center">
          <p className="text-[0.62rem] uppercase tracking-[0.35em] text-taupe">Scroll</p>
          <span className="mx-auto mt-3 block h-10 w-px bg-gradient-to-b from-rosegold to-transparent" />
        </div>
      </div>
    </section>
  );
}
