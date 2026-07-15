"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useReducedMotion } from "framer-motion";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { brand, orderSteps } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

export default function OrderTimeline() {
  const reduce = useReducedMotion();
  const listRef = useRef<HTMLOListElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);

  /* The spine fills with scroll, covering each step as it passes. */
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tween = gsap.fromTo(
        fillRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: listRef.current,
            start: "top 72%",
            end: "bottom 60%",
            scrub: 0.6,
          },
        }
      );
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="order" aria-label="How to order" className="py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-6 md:px-10">
        <SectionHeader
          eyebrow="The process"
          title={
            <>
              How to <em>order</em>
            </>
          }
          sub="From your dream design to your doorstep — here's exactly how it works."
        />

        <ol ref={listRef} className="relative space-y-10 md:space-y-14">
          {/* spine track + scroll-driven fill */}
          <div
            aria-hidden="true"
            className="absolute left-[1.35rem] top-2 h-[calc(100%-1rem)] w-px bg-champagne md:left-1/2"
          />
          <div
            ref={fillRef}
            aria-hidden="true"
            className="order-fill absolute left-[1.35rem] top-2 h-[calc(100%-1rem)] w-[3px] -translate-x-[1px] origin-top scale-y-0 rounded-full bg-gradient-to-b from-rosegold via-blush-deep to-blush shadow-[0_0_12px_rgba(192,133,119,0.45)] md:left-1/2"
          />

          {orderSteps.map((step, i) => (
            <motion.li
              key={step.title}
              className={`relative flex gap-6 md:w-1/2 md:gap-0 ${
                i % 2 === 0 ? "md:pr-14 md:text-right" : "md:ml-auto md:pl-14"
              }`}
              initial={reduce ? false : { opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              whileInView={reduce ? {} : { opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <span
                aria-hidden="true"
                className={`glass-deep z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full font-[family-name:var(--font-display)] text-sm text-rosegold md:absolute md:top-0 ${
                  i % 2 === 0 ? "md:-right-[1.375rem]" : "md:-left-[1.375rem]"
                }`}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="glass rounded-3xl p-7 md:p-8">
                <h3 className="font-[family-name:var(--font-display)] text-2xl text-ink">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-taupe">{step.text}</p>
              </div>
            </motion.li>
          ))}
        </ol>

        <Reveal className="mt-14 text-center">
          <a href={brand.instagram} target="_blank" rel="noopener noreferrer" className="btn-luxe">
            Start your order →
          </a>
        </Reveal>
      </div>
    </section>
  );
}
