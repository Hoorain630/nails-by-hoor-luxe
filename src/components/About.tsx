"use client";

import { motion, useReducedMotion } from "framer-motion";
import Reveal from "./Reveal";
import { about, brand } from "@/lib/content";

/* Word-by-word rise for the heading — each word lifts out of its own mask. */
function AnimatedHeading() {
  const reduce = useReducedMotion();
  const words: { text: string; em?: boolean }[] = [
    { text: "Hi," },
    { text: "I'm" },
    { text: "Hoor", em: true },
  ];
  return (
    <h2 className="display text-5xl md:text-7xl" aria-label="Hi, I'm Hoor">
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-2 align-bottom">
          <motion.span
            className={`inline-block ${w.em ? "font-[family-name:var(--font-display)] italic text-rosegold" : ""}`}
            initial={reduce ? false : { y: "115%" }}
            whileInView={reduce ? {} : { y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.12 * i, ease: [0.16, 1, 0.3, 1] }}
          >
            {w.text}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </h2>
  );
}

export default function About() {
  const reduce = useReducedMotion();

  return (
    <>
      {/* editorial quote band */}
      <section aria-label="Quote" className="py-24 md:py-32">
        <Reveal className="mx-auto max-w-3xl px-6 text-center">
          <span className="font-[family-name:var(--font-display)] text-7xl leading-none text-blush-deep">
            “
          </span>
          <blockquote className="display -mt-6 text-3xl md:text-5xl">{brand.quote}</blockquote>
          <p className="eyebrow mt-8">— {brand.quoteAuthor}</p>
        </Reveal>
      </section>

      <section id="about" aria-label="About Hoor" className="py-24 md:py-32">
        <div className="mx-auto max-w-3xl px-6 text-center md:px-10">
          <Reveal>
            <p className="eyebrow mb-5">The maker</p>
          </Reveal>
          <AnimatedHeading />
          <motion.span
            aria-hidden="true"
            className="mx-auto mt-7 block h-px w-24 bg-gradient-to-r from-transparent via-rosegold to-transparent"
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={reduce ? {} : { scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          />
          <Reveal delay={0.35}>
            <p className="mt-6 text-sm font-medium uppercase tracking-[0.2em] text-taupe">
              {about.sub}
            </p>
          </Reveal>

          <div className="mt-14 space-y-7 text-left md:text-center">
            {about.paragraphs.map((p, i) => (
              <motion.p
                key={i}
                className={`mx-auto max-w-2xl leading-loose ${
                  i === 0
                    ? "font-[family-name:var(--font-display)] text-2xl leading-relaxed text-ink md:text-3xl"
                    : "text-base text-charcoal/75 md:text-lg"
                }`}
                initial={reduce ? false : { opacity: 0, y: 28 }}
                whileInView={reduce ? {} : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.85, delay: 0.08 * i, ease: [0.16, 1, 0.3, 1] }}
              >
                {p}
              </motion.p>
            ))}
          </div>

          <Reveal delay={0.2} className="mt-12">
            <p className="eyebrow mb-8">— Hoor</p>
            <a href={brand.instagram} target="_blank" rel="noopener noreferrer" className="btn-luxe">
              Let&apos;s create something beautiful
            </a>
          </Reveal>
        </div>

        {/* values */}
        <div className="mx-auto mt-24 grid max-w-7xl gap-6 px-6 md:grid-cols-3 md:px-10">
          {about.values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.12} className="glass rounded-3xl p-8">
              <span className="mb-5 block h-px w-10 bg-rosegold" />
              <h3 className="font-[family-name:var(--font-display)] text-2xl text-ink">{v.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-taupe">{v.text}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
