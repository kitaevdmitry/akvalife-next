type Adv = { icon: React.ReactNode; title: string; text: string };

const I = (d: string) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-6 w-6"
    aria-hidden="true"
  >
    <path d={d} />
  </svg>
);

const ITEMS: Adv[] = [
  {
    icon: I("M4 20V8l5 3V8l5 3V6h6v14M8 16h2M14 16h2"),
    title: "Собственное производство",
    text: "Разработка и производство ключевых компонентов силами собственного конструкторского бюро. Не перепродажа импортных устройств — создание с нуля. Контроль качества на каждом этапе.",
  },
  {
    icon: I("M12 8v4l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"),
    title: "15+ лет экспертизы",
    text: "За эти годы мы глубоко изучили рынок и знаем об ионизаторах всё, что нужно для вашего здоровья. Каждое поколение устройства — результат реального пользовательского опыта.",
  },
  {
    icon: I("M5 20V9l7-4 7 4v11M9 20v-5h6v5M12 8.5v3M10.5 10h3"),
    title: "Работа с врачами",
    text: "100+ клиник, врачи и нутрициологи в партнёрской сети. Доверие, выстроенное через профессиональное сообщество, а не рекламные обещания.",
  },
  {
    icon: I("M12 12m-2 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0M12 4a8 4 0 0 1 0 16M12 4a8 4 0 0 0 0 16"),
    title: "Экосистемный подход",
    text: "Не отдельный прибор, а система продуктов для воды, воздуха и здоровья. Клиент входит в экосистему и остаётся в ней надолго.",
  },
  {
    icon: I("M5 7a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v5a3 3 0 0 1-3 3h-4l-4 3v-3a3 3 0 0 1-3-3V7M9 9h6M9 11.5h4"),
    title: "Обучение и сопровождение",
    text: "Обучаем партнёров и клиентов правильному использованию. Консультации, FAQ, дорожные карты применения и поддержка после покупки.",
  },
  {
    icon: I("M12 3 19 6v5c0 4.5-2.7 8.4-7 10-4.3-1.6-7-5.5-7-10V6l7-3ZM9 12l2 2 4-5"),
    title: "Сервис и гарантия",
    text: "Собственный колл-центр и гарантийное обслуживание. Персональный менеджер для ключевых клиентов. Гарантия 3 года на прибор, 7 лет на электроды.",
  },
];

export default function Advantages() {
  return (
    <section
      id="why"
      className="relative overflow-hidden bg-ink-2 py-20 sm:py-28"
      aria-labelledby="why-title"
    >
      {/* glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-aqua/10 blur-[120px]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-aqua">
            Почему AkvaLife
          </span>
          <h2
            id="why-title"
            className="mt-4 font-[family-name:var(--font-cormorant)] text-[clamp(2rem,5vw,3.5rem)] font-medium leading-tight text-on-dark"
          >
            Доверие, <em className="text-metal italic">выстроенное годами</em>
          </h2>
          <p className="mt-4 text-on-dark-muted">
            AkvaLife создаёт экосистему для вашего здоровья: качественные
            ионизаторы, сервисная поддержка и помощь экспертов на каждом этапе.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map((a) => (
            <article
              key={a.title}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[0.06]"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-silver-hi transition-colors group-hover:text-aqua">
                {a.icon}
              </span>
              <h3 className="mt-5 font-[family-name:var(--font-cormorant)] text-2xl text-on-dark">
                {a.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-on-dark-muted">
                {a.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
