"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { hero } from "@/lib/content";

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
  const scrubVideoRef = useRef<HTMLVideoElement>(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      () => {
        const q = gsap.utils.selector(sectionRef);
        const video = scrubVideoRef.current;
        if (!video) return;

        // Decode ahead so the first scrubbed frames are ready the moment
        // the story starts.
        video.load();

        /* Scroll → video time proxy. Seeks are throttled to the video's
           frame duration (24 fps) so we never spam the decoder. */
        const FRAME = 1 / 24;
        const proxy = { t: 0 }; // 0→1 progress through the film
        const applySeek = () => {
          if (video.readyState < 1) return;
          const duration = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 10;
          const target = proxy.t * (duration - FRAME);
          if (Math.abs(video.currentTime - target) >= FRAME) {
            video.currentTime = target;
          }
        };

        /* Scenes 2–6 — one pinned, scrubbed timeline. */
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=3800",
            scrub: 1,
            pin: true,
            anticipatePin: 1,
          },
          defaults: { ease: "none" },
        });

        // The hero copy retires gently; navigation stays.
        tl.to(q(".hero-copy"), { opacity: 0, y: -70, duration: 0.12 }, 0.02)
          .to(q(".hero-scrollhint"), { opacity: 0, duration: 0.06 }, 0.02)

          // Invisible hand-off: the scrub video (same scene, same light)
          // fades in over the looping background video, while an equal
          // pearl wash rides above it so overall brightness never shifts.
          .to(q(".scrub-video"), { opacity: 1, duration: 0.12, ease: "sine.inOut" }, 0.06)
          .to(q(".hero-veil"), { opacity: 0, duration: 0.12, ease: "sine.inOut" }, 0.06)
          .to(q(".film-veil"), { opacity: 1, duration: 0.12, ease: "sine.inOut" }, 0.06)
          .to(q(".hero-particle"), { opacity: 0, duration: 0.08 }, 0.08)

          // Scroll drives the film: bottle approaches, opens, pours.
          // The last beat holds on the final flooded frame.
          .to(
            proxy,
            {
              t: 1,
              duration: 0.72,
              onUpdate: applySeek,
              onReverseComplete: applySeek,
            },
            0.1
          )

          // The spilled polish becomes the page: a blush wash matching the
          // Collections gradient breathes in over the frozen final frame.
          .to(q(".spill-fade"), { opacity: 1, duration: 0.12, ease: "sine.inOut" }, 0.86)
          .fromTo(
            q(".spill-title"),
            { opacity: 0, y: 46 },
            { opacity: 1, y: 0, duration: 0.1, ease: "sine.out" },
            0.9
          );

        // If metadata arrives after the user has already started scrolling,
        // snap the film to the current scroll position.
        video.addEventListener("loadedmetadata", applySeek, { once: true });

        return () => {
          video.removeEventListener("loadedmetadata", applySeek);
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

        {/* The provided transition film — scroll-scrubbed, never autoplayed.
            Sits above the loop and fades in for an invisible hand-off. */}
        <video
          ref={scrubVideoRef}
          className="scrub-video absolute inset-0 z-20 hidden h-full w-full object-cover opacity-0 will-change-[opacity] [filter:brightness(1.05)_saturate(0.98)] md:block"
          src="/video/bottle-transition.mp4"
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
        />

        {/* soft pearl veil so type stays legible and the scene stays light */}
        <div className="hero-veil absolute inset-0 z-10 bg-gradient-to-r from-pearl/85 via-pearl/30 to-pearl/10" />
        {/* uniform pearl wash above the film — keeps the whole story as light as the hero */}
        <div className="film-veil pointer-events-none absolute inset-0 z-[25] bg-pearl/30 opacity-0" />
        <div className="absolute inset-x-0 top-0 z-30 h-32 bg-gradient-to-b from-pearl/70 to-transparent" />

        {/* floating luxury particles */}
        {PARTICLES.map((p, i) => (
          <span
            key={i}
            aria-hidden="true"
            className="hero-particle absolute z-10 rounded-full bg-gradient-to-br from-white to-blush-deep/70 shadow-[0_0_12px_rgba(232,167,158,0.65)] animate-float"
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
        <div className="hero-copy relative z-30 mx-auto flex h-full max-w-7xl items-center px-6 md:px-10">
          <div className="w-full min-w-0 max-w-3xl pt-24">
            <p className="eyebrow mb-6">✦ {hero.eyebrow} ✦</p>
            <h1 className="display text-4xl sm:text-5xl md:text-6xl xl:text-[5.5rem]">
              {hero.titleLine1}
              <br />
              <em>{hero.titleLine2}</em>
            </h1>
            <p className="mt-7 max-w-md text-lg font-medium leading-relaxed text-charcoal/90">
              {hero.subtitle}
            </p>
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

        {/* the spilled polish dissolves into the Collections gradient */}
        {/* translucent blush tint — the polish colors the atmosphere while the
            glossy flooded frame keeps shining through underneath */}
        <div
          className="spill-fade pointer-events-none absolute inset-0 z-40 opacity-0"
          style={{
            background:
              "radial-gradient(120% 90% at 50% 30%, rgba(246, 226, 218, 0.55) 0%, rgba(242, 212, 200, 0.4) 55%, rgba(239, 231, 223, 0.3) 100%)",
          }}
        />
        <div className="pointer-events-none absolute inset-0 z-40 hidden items-center justify-center md:flex">
          <p className="spill-title display absolute text-center text-4xl text-ink opacity-0 md:text-6xl">
            The <em>Collections</em>
            <span className="mt-6 block text-[0.68rem] font-[family-name:var(--font-body)] uppercase not-italic tracking-[0.3em] text-charcoal/70">
              Keep scrolling
            </span>
          </p>
        </div>

        {/* scroll hint */}
        <div className="hero-scrollhint absolute bottom-8 left-1/2 z-30 -translate-x-1/2 text-center">
          <p className="text-[0.62rem] uppercase tracking-[0.35em] text-taupe">Scroll</p>
          <span className="mx-auto mt-3 block h-10 w-px bg-gradient-to-b from-rosegold to-transparent" />
        </div>
      </div>
    </section>
  );
}
