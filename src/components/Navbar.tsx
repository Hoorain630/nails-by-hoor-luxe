"use client";

import { useEffect, useRef, useState } from "react";
import { brand, nav } from "@/lib/content";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY.current;
      if (y < 80) {
        // near the top the bar is always present
        setHidden(false);
      } else if (delta > 6) {
        // travelling down the page — retire the bar
        setHidden(true);
        setOpen(false);
      } else if (delta < -6) {
        // moving upwards — bring it back
        setHidden(false);
      }
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-out ${
        hidden ? "-translate-y-[130%]" : "translate-y-0"
      }`}
    >
      <nav
        className="bg-gradient-to-b from-pearl/90 via-pearl/50 to-transparent pb-3"
        aria-label="Main"
      >
        <div className="flex items-center justify-between px-5 py-4 md:px-10">
          <a
            href="#top"
            className="font-[family-name:var(--font-display)] text-2xl tracking-[0.18em] uppercase text-ink"
          >
            Nails <span className="italic text-rosegold normal-case tracking-normal">by</span> Hoor
          </a>

          <ul className="hidden lg:flex items-center gap-9">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-[0.76rem] font-medium tracking-[0.24em] uppercase text-ink hover:text-rosegold transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href={brand.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-luxe hidden! md:inline-flex! !py-2.5 !px-5"
            >
              Order Now
            </a>
            <button
              className="lg:hidden flex flex-col gap-1.5 p-2"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label="Menu"
              onClick={() => setOpen((v) => !v)}
            >
              <span className={`block h-[2px] w-6 bg-ink transition-transform ${open ? "translate-y-[4px] rotate-45" : ""}`} />
              <span className={`block h-[2px] w-6 bg-ink transition-transform ${open ? "-translate-y-[4px] -rotate-45" : ""}`} />
            </button>
          </div>
        </div>

        {open && (
          <ul id="mobile-menu" className="glass lg:hidden mx-3 mb-3 rounded-2xl px-6 pb-6 pt-4 space-y-4">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block text-sm font-medium tracking-[0.2em] uppercase text-ink"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a href={brand.instagram} target="_blank" rel="noopener noreferrer" className="btn-luxe">
                Order Now
              </a>
            </li>
          </ul>
        )}
      </nav>
    </header>
  );
}
