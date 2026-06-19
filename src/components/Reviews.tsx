"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

type Review = {
  id?: string;
  rating?: string | number;
  product?: string;
  text?: string;
  author?: string;
  approved?: boolean | string;
};
type Doctor = {
  id?: string;
  name?: string;
  specialty?: string;
  position?: string;
  text?: string;
  photo?: string;
};
type Clinic = { id?: string; name?: string; city?: string; logo?: string };

type TabKey = "buyers" | "doctors" | "clinics";
const TABS: { key: TabKey; label: string }[] = [
  { key: "buyers", label: "Покупатели" },
  { key: "doctors", label: "Врачи" },
  { key: "clinics", label: "Клиники" },
];

const PAGE = 6;

function Stars() {
  return (
    <div className="flex gap-0.5 text-aqua-deep" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
          <path d="M12 2l2.9 6.3 6.8.6-5.1 4.6 1.5 6.7L12 17.3 5.9 20.8l1.5-6.7L2.3 9.5l6.8-.6z" />
        </svg>
      ))}
    </div>
  );
}

function src(p?: string) {
  if (!p) return "";
  return /^(https?:)?\//.test(p) ? p : `/${p}`;
}

function initials(name = "") {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase())
      .join("") || "AL"
  );
}

export default function Reviews() {
  const [tab, setTab] = useState<TabKey>("buyers");
  const [reviews, setReviews] = useState<Review[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [clinics, setClinics] = useState<Clinic[]>([]);
  const [count, setCount] = useState(PAGE);

  useEffect(() => {
    const j = (u: string) => fetch(u).then((r) => r.json()).catch(() => []);
    j("/data/reviews.json").then((d) =>
      setReviews(Array.isArray(d) ? d.filter((r: Review) => r.text && r.approved !== false && r.approved !== "false") : [])
    );
    j("/data/doctors.json").then((d) => setDoctors(Array.isArray(d) ? d : []));
    j("/data/clinics.json").then((d) => setClinics(Array.isArray(d) ? d : []));
  }, []);

  const visibleReviews = useMemo(() => reviews.slice(0, count), [reviews, count]);

  return (
    <section id="reviews" className="relative bg-paper py-20 text-on-light sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-aqua-deep">
            Отзывы
          </span>
          <h2 className="mt-4 font-[family-name:var(--font-cormorant)] text-[clamp(2rem,5vw,3.5rem)] font-medium leading-tight text-on-light">
            Отзывы <em className="italic text-on-light-muted">покупателей и врачей</em>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-on-light-muted">
            Отзывы наших покупателей, а также мнение профессионального сообщества.
          </p>
        </div>

        {/* Tabs */}
        <div className="mt-9 flex flex-wrap justify-center gap-2">
          {TABS.map((t) => (
            <button
              key={t.key}
              onClick={() => {
                setTab(t.key);
                setCount(PAGE);
              }}
              className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                tab === t.key
                  ? "border-on-light bg-on-light text-paper"
                  : "border-black/12 text-on-light-muted hover:border-on-light/40 hover:text-on-light"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Buyers */}
        {tab === "buyers" && (
          <>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {visibleReviews.map((r, i) => (
                <article
                  key={r.id ?? i}
                  className="flex flex-col rounded-2xl border border-black/8 bg-paper-soft p-6"
                >
                  <div className="flex items-center justify-between">
                    <Stars />
                    {r.rating && (
                      <span className="text-xs font-semibold text-on-light-muted">
                        {String(r.rating).includes("/") ? r.rating : `${r.rating}/5`}
                      </span>
                    )}
                  </div>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-on-light/80">
                    {r.text}
                  </p>
                  <div className="mt-5 border-t border-black/8 pt-4">
                    {r.author && (
                      <span className="text-sm font-semibold text-on-light">
                        {r.author}
                      </span>
                    )}
                    {r.product && (
                      <span className="mt-0.5 block text-xs text-on-light-muted">
                        {r.product}
                      </span>
                    )}
                  </div>
                </article>
              ))}
            </div>
            {count < reviews.length && (
              <div className="mt-10 text-center">
                <button
                  onClick={() => setCount((c) => c + PAGE)}
                  className="inline-flex h-12 items-center justify-center rounded-full border border-on-light/20 px-7 text-sm font-semibold text-on-light transition-colors hover:bg-on-light hover:text-paper"
                >
                  Показать ещё
                </button>
              </div>
            )}
          </>
        )}

        {/* Doctors */}
        {tab === "doctors" && (
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {doctors.map((d, i) => (
              <article
                key={d.id ?? i}
                className="flex flex-col rounded-2xl border border-black/8 bg-paper-soft p-6"
              >
                <div className="flex items-center gap-4">
                  <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-on-light/5 text-lg font-semibold text-on-light">
                    {d.photo ? (
                      <Image src={src(d.photo)} alt={d.name ?? ""} fill className="object-cover" sizes="64px" />
                    ) : (
                      initials(d.name)
                    )}
                  </div>
                  <div>
                    {d.specialty && (
                      <span className="text-[11px] font-medium uppercase tracking-wide text-aqua-deep">
                        {d.specialty}
                      </span>
                    )}
                    <h3 className="font-[family-name:var(--font-cormorant)] text-xl text-on-light">
                      {d.name}
                    </h3>
                    {d.position && (
                      <p className="text-xs text-on-light-muted">{d.position}</p>
                    )}
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-on-light/80">
                  {d.text}
                </p>
              </article>
            ))}
          </div>
        )}

        {/* Clinics */}
        {tab === "clinics" && (
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {clinics.map((c, i) => (
              <article
                key={c.id ?? i}
                className="flex flex-col items-center justify-center rounded-2xl border border-black/8 bg-paper-soft p-6 text-center"
              >
                <div className="flex h-16 items-center justify-center">
                  {c.logo ? (
                    <Image
                      src={src(c.logo)}
                      alt={`Логотип ${c.name}`}
                      width={120}
                      height={56}
                      className="max-h-14 w-auto object-contain"
                    />
                  ) : (
                    <span className="font-[family-name:var(--font-cormorant)] text-xl text-on-light">
                      {c.name}
                    </span>
                  )}
                </div>
                <h3 className="mt-3 text-sm font-semibold text-on-light">{c.name}</h3>
                {c.city && <p className="text-xs text-on-light-muted">{c.city}</p>}
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
