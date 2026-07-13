import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { brand, sizing } from "@/lib/content";

export default function Sizing() {
  return (
    <section id="sizing" aria-label="Sizing guide" className="bg-pearl py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          eyebrow="Get the perfect fit"
          title={
            <>
              Sizing <em>guide</em>
            </>
          }
          sub={sizing.intro}
        />

        <div className="grid gap-8 lg:grid-cols-2">
          <Reveal className="glass rounded-[2rem] p-9 md:p-11">
            <h3 className="font-[family-name:var(--font-display)] text-2xl text-ink">
              How to take your size — super easy
            </h3>
            <ol className="mt-7 space-y-5">
              {sizing.steps.map((s, i) => (
                <li key={i} className="flex gap-4 text-sm leading-relaxed text-charcoal/85">
                  <span className="font-[family-name:var(--font-display)] text-lg italic text-rosegold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {s}
                </li>
              ))}
            </ol>
          </Reveal>

          <div className="space-y-8">
            <Reveal delay={0.1} className="glass rounded-[2rem] p-9 md:p-11">
              <h3 className="font-[family-name:var(--font-display)] text-2xl text-ink">
                Pro tips for the perfect photo
              </h3>
              <ul className="mt-6 space-y-3">
                {sizing.tips.map((t) => (
                  <li key={t.label} className="text-sm leading-relaxed text-taupe">
                    <strong className="font-medium text-ink">{t.label}:</strong> {t.text}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal
              delay={0.18}
              className="rounded-[2rem] bg-gradient-to-br from-blush to-champagne p-9 shadow-luxe md:p-11"
            >
              <h3 className="font-[family-name:var(--font-display)] text-2xl text-ink">Need help sizing?</h3>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/80">
                If measuring feels confusing, don&apos;t worry! Just DM us a clear photo of your hand on a
                flat surface with a coin or ruler next to it — we&apos;ll guide you through everything.
              </p>
              <a
                href={brand.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-luxe mt-7"
              >
                Message us for help
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
