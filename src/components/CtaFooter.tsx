"use client";

const FOOTER_NAV = [
  { href: "#hero", label: "Начало" },
  { href: "#ecosystem", label: "Экосистема" },
  { href: "#catalog", label: "Каталог" },
  { href: "#why", label: "Почему AkvaLife" },
  { href: "#reviews", label: "Отзывы" },
];

export default function CtaFooter() {
  const openSocial = () =>
    window.dispatchEvent(new CustomEvent("akva:social"));
  return (
    <>
      {/* CTA */}
      <section id="cta" className="relative overflow-hidden bg-ink py-20 sm:py-28">
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-aqua/10 blur-[140px]"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid items-center gap-10 rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-md sm:p-12 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-aqua">
                Бесплатная консультация
              </span>
              <h2 className="mt-4 font-[family-name:var(--font-cormorant)] text-[clamp(2rem,5vw,3.5rem)] font-medium leading-tight text-on-dark">
                Не знаете, <em className="text-metal italic">с чего начать?</em>
              </h2>
              <p className="mt-4 max-w-lg text-on-dark-muted">
                Специалисты AkvaLife помогут подобрать ионизатор или другой
                продукт экосистемы под ваши задачи, образ жизни и бюджет.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href="tel:88005050855"
                  className="inline-flex h-12 items-center justify-center rounded-full bg-gradient-to-b from-silver-hi to-silver px-7 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
                >
                  Позвонить нам
                </a>
                <a
                  href="#catalog"
                  className="inline-flex h-12 items-center justify-center rounded-full border border-white/20 bg-white/5 px-7 text-sm font-semibold text-on-dark transition-colors hover:bg-white/10"
                >
                  Перейти в каталог
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-ink-2/60 p-6">
              <span className="text-xs font-semibold uppercase tracking-wide text-on-dark-muted">
                Колл-центр
              </span>
              <a
                href="tel:88005050855"
                className="mt-2 block font-[family-name:var(--font-cormorant)] text-3xl text-metal"
              >
                8-800-505-08-55
              </a>
              <a
                href="tel:+74952480808"
                className="mt-1 block text-sm font-semibold text-on-dark"
              >
                +7 (495) 248-08-08
              </a>
              <p className="mt-2 text-xs text-on-dark-muted">
                Каждый день, 9:00–19:00 по МСК
              </p>
              <button
                type="button"
                onClick={openSocial}
                className="mt-5 inline-flex h-11 w-full items-center justify-center rounded-full border border-white/15 bg-white/5 text-sm font-semibold text-on-dark transition-colors hover:bg-white/10"
              >
                Наши соцсети и каналы
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-ink py-14">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 sm:px-8 md:grid-cols-3">
          <div>
            <span className="font-[family-name:var(--font-cormorant)] text-3xl font-semibold text-metal">
              AkvaLife
            </span>
            <p className="mt-2 text-sm text-on-dark-muted">
              Пейте правильную воду!
            </p>
          </div>
          <nav
            className="flex flex-wrap gap-x-6 gap-y-2 md:justify-center"
            aria-label="Навигация в подвале"
          >
            {FOOTER_NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="text-sm text-on-dark-muted transition-colors hover:text-on-dark"
              >
                {n.label}
              </a>
            ))}
          </nav>
          <p className="text-xs leading-relaxed text-silver-lo md:text-right">
            Информация на странице носит справочный характер и не заменяет
            консультацию врача. Перед применением проконсультируйтесь со
            специалистом.
          </p>
        </div>
      </footer>
    </>
  );
}
