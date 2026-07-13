import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { brand, contact } from "@/lib/content";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export default function Contact() {
  return (
    <section id="contact" aria-label="Contact" className="bg-pearl py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeader
          eyebrow="Let's talk"
          title={
            <>
              Get in <em>touch</em>
            </>
          }
          sub={contact.sub}
        />

        <div className="grid gap-8 lg:grid-cols-5">
          <Reveal className="glass rounded-[2rem] p-9 lg:col-span-2 md:p-11">
            <h3 className="font-[family-name:var(--font-display)] text-2xl text-ink">Reach out anytime</h3>
            <p className="mt-3 text-sm leading-relaxed text-taupe">{contact.blurb}</p>
            <dl className="mt-8 space-y-6 text-sm">
              <div>
                <dt className="eyebrow !text-[0.58rem]">Instagram</dt>
                <dd className="mt-1">
                  <a
                    href={brand.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ink underline decoration-blush-deep underline-offset-4 hover:text-rosegold"
                  >
                    {brand.instagramHandle}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="eyebrow !text-[0.58rem]">Based in</dt>
                <dd className="mt-1 text-charcoal/85">{brand.location}</dd>
              </div>
              <div>
                <dt className="eyebrow !text-[0.58rem]">Response time</dt>
                <dd className="mt-1 text-charcoal/85">{brand.responseTime}</dd>
              </div>
            </dl>
          </Reveal>

          <Reveal
            delay={0.12}
            className="glass-deep flex flex-col items-center justify-center rounded-[2rem] p-10 text-center lg:col-span-3 md:p-14"
          >
            <span className="grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-blush-deep to-rosegold text-pearl shadow-luxe">
              <InstagramIcon />
            </span>
            <h3 className="mt-7 font-[family-name:var(--font-display)] text-3xl text-ink">
              Let&apos;s chat on Instagram
            </h3>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-taupe">{contact.cta}</p>
            <a
              href={brand.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-luxe mt-8"
            >
              Message us on Instagram →
            </a>
            <p className="mt-5 text-xs text-taupe">
              {brand.instagramHandle} · Reply within 12 hours
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
