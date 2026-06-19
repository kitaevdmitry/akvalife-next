"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { CATEGORIES, PRODUCTS } from "@/data/products";

export default function Catalog() {
  const [cat, setCat] = useState("all");

  const items = useMemo(
    () => (cat === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === cat)),
    [cat]
  );

  return (
    <section id="catalog" className="relative bg-paper py-20 text-on-light sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Head */}
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-aqua-deep">
            Каталог
          </span>
          <h2 className="mt-4 font-[family-name:var(--font-cormorant)] text-[clamp(2rem,5vw,3.5rem)] font-medium leading-tight text-on-light">
            Выберите продукт{" "}
            <em className="italic text-on-light-muted">под вашу задачу</em>
          </h2>
        </div>

        {/* Filter tabs */}
        <div className="mt-9 flex flex-wrap justify-center gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => setCat(c.id)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200 ${
                cat === c.id
                  ? "border-on-light bg-on-light text-paper"
                  : "border-black/12 bg-transparent text-on-light-muted hover:border-on-light/40 hover:text-on-light"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {items.map((p) => (
            <a
              key={p.id}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col overflow-hidden rounded-2xl border border-black/8 bg-paper-soft transition-all duration-300 hover:-translate-y-1 hover:border-black/15 hover:shadow-[0_24px_60px_rgba(0,0,0,0.12)]"
            >
              <div className="relative aspect-square w-full overflow-hidden bg-white">
                <Image
                  src={p.img}
                  alt={p.title}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-4">
                <span className="text-[11px] font-medium uppercase tracking-wide text-aqua-deep">
                  {p.categoryName}
                </span>
                <h3 className="mt-1.5 text-sm font-semibold leading-snug text-on-light">
                  {p.title}
                </h3>
                <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-on-light-muted">
                  {p.desc}
                </p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-on-light">
                  Подробнее
                  <svg
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="https://akvalife.club/catalog/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center rounded-full border border-on-light/20 px-7 text-sm font-semibold text-on-light transition-colors hover:bg-on-light hover:text-paper"
          >
            Смотреть все продукты
          </a>
        </div>
      </div>
    </section>
  );
}
