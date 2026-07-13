import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { about, brand } from "@/lib/content";

export default function About() {
  return (
    <>
      {/* editorial quote band */}
      <section aria-label="Quote" className="bg-pearl py-24 md:py-32">
        <Reveal className="mx-auto max-w-3xl px-6 text-center">
          <span className="font-[family-name:var(--font-display)] text-7xl leading-none text-blush-deep">
            “
          </span>
          <blockquote className="display -mt-6 text-3xl md:text-5xl">{brand.quote}</blockquote>
          <p className="eyebrow mt-8">— {brand.quoteAuthor}</p>
        </Reveal>
      </section>

      <section id="about" aria-label="About Hoor" className="bg-ivory py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid items-start gap-14 lg:grid-cols-2 lg:gap-20">
            <div className="lg:sticky lg:top-36">
              <SectionHeader
                align="left"
                eyebrow="The maker"
                title={
                  <>
                    Hi, I&apos;m <em>Hoor</em>
                  </>
                }
                sub={about.sub}
              />
              <Reveal delay={0.15}>
                <a
                  href={brand.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-luxe"
                >
                  Let&apos;s create something beautiful
                </a>
              </Reveal>
            </div>

            <div className="space-y-7">
              {about.paragraphs.map((p, i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <p className="font-[family-name:var(--font-display)] text-xl leading-relaxed text-charcoal/85 md:text-2xl">
                    {p}
                  </p>
                </Reveal>
              ))}
              <Reveal delay={0.3}>
                <p className="eyebrow pt-2">— Hoor</p>
              </Reveal>
            </div>
          </div>

          {/* values */}
          <div className="mt-20 grid gap-6 md:grid-cols-3">
            {about.values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.12} className="glass rounded-3xl p-8">
                <span className="mb-5 block h-px w-10 bg-rosegold" />
                <h3 className="font-[family-name:var(--font-display)] text-2xl text-ink">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-taupe">{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
