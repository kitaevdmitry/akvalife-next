"use client";

import { useEffect, useState } from "react";

const NAV = [
  { href: "#ecosystem", label: "Экосистема" },
  { href: "#catalog", label: "Каталог" },
  { href: "#why", label: "Почему мы" },
  { href: "#reviews", label: "Отзывы" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-ink/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:h-18 sm:px-8">
        {/* Brand */}
        <a
          href="#hero"
          className="flex items-center gap-2 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua"
          aria-label="AkvaLife — на главную"
        >
          <span className="font-[family-name:var(--font-cormorant)] text-2xl font-semibold tracking-tight text-metal">
            AkvaLife
          </span>
        </a>

        {/* Desktop nav */}
        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Главная навигация"
        >
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-on-dark-muted transition-colors hover:text-on-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right */}
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="tel:88005050855"
            className="hidden text-sm font-semibold text-on-dark lg:block"
          >
            8-800-505-08-55
          </a>
          <button
            type="button"
            onClick={() =>
              window.dispatchEvent(new CustomEvent("akva:quick-order"))
            }
            className="hidden h-10 items-center justify-center rounded-full border border-white/20 bg-white/5 px-5 text-sm font-semibold text-on-dark backdrop-blur-md transition-colors hover:border-white/40 hover:bg-white/10 sm:inline-flex"
          >
            Быстрый заказ
          </button>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="relative z-50 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 backdrop-blur-md md:hidden"
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            <span className="relative block h-3.5 w-5">
              <span
                className={`absolute left-0 block h-0.5 w-5 bg-on-dark transition-all duration-300 ${
                  open ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 block h-0.5 w-5 bg-on-dark transition-all duration-300 ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 block h-0.5 w-5 bg-on-dark transition-all duration-300 ${
                  open ? "top-1.5 -rotate-45" : "top-3"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-nav"
        className={`fixed inset-0 top-0 z-40 flex flex-col bg-ink/95 backdrop-blur-xl transition-all duration-300 md:hidden ${
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <nav
          className="mt-24 flex flex-col gap-1 px-6"
          aria-label="Мобильная навигация"
        >
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="border-b border-white/10 py-4 font-[family-name:var(--font-cormorant)] text-3xl text-on-dark"
            >
              {item.label}
            </a>
          ))}
          <a
            href="tel:88005050855"
            className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-gradient-to-b from-silver-hi to-silver px-7 text-sm font-semibold text-ink"
          >
            Позвонить: 8-800-505-08-55
          </a>
        </nav>
      </div>
    </header>
  );
}
