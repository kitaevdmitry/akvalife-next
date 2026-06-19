import Link from "next/link";

const STATS = [
  { value: "300 000+", label: "семей" },
  { value: "500+", label: "партнёров" },
  { value: "100+", label: "клиник" },
  { value: "15+", label: "продуктов" },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden"
    >
      {/* Background video */}
      <div className="absolute inset-0 -z-10">
        <video
          className="h-full w-full object-cover opacity-70"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/assets/images/products/gen8.png"
          aria-hidden="true"
        >
          <source src="/assets/video/AkvaLand.webm" type="video/webm" />
        </video>
        {/* Cinematic overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-ink/85 via-ink/60 to-ink" />
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_0%,transparent_30%,rgba(10,12,16,0.7)_100%)]" />
        {/* Subtle silver grid */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.6) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.6) 1px,transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage:
              "radial-gradient(120% 80% at 50% 30%, black, transparent 75%)",
          }}
          aria-hidden="true"
        />
      </div>

      {/* Content */}
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 pb-10 pt-32 sm:px-8">
        {/* Badge */}
        <div className="inline-flex w-fit items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 backdrop-blur-md">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-aqua/70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-aqua" />
          </span>
          <span className="text-xs font-medium tracking-wide text-on-dark-muted">
            Экосистема здоровья для дома
          </span>
        </div>

        {/* Headline */}
        <h1 className="mt-7 max-w-4xl font-[family-name:var(--font-cormorant)] text-[clamp(2rem,6.5vw,5.5rem)] font-medium leading-[1.05] tracking-tight text-on-dark [overflow-wrap:break-word]">
          Здоровье начинается с правильной{" "}
          <em className="text-metal italic">ионизированной воды</em>
        </h1>

        {/* Subtitle */}
        <p className="mt-6 max-w-xl text-base leading-relaxed text-on-dark-muted sm:text-lg">
          AkvaLife создаёт экосистему продуктов для качества жизни: ионизаторы
          воды, генераторы водородной воды, увлажнители воздуха, пищевые добавки
          и нейростимуляторы.
        </p>

        {/* CTAs */}
        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link
            href="#catalog"
            className="group inline-flex h-12 items-center justify-center rounded-full bg-gradient-to-b from-silver-hi to-silver px-7 text-sm font-semibold text-ink shadow-lg transition-transform duration-200 ease-out hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
          >
            Подобрать ионизатор
          </Link>
          <Link
            href="#ecosystem"
            className="inline-flex h-12 items-center justify-center rounded-full border border-white/20 bg-white/5 px-7 text-sm font-semibold text-on-dark backdrop-blur-md transition-colors duration-200 hover:border-white/40 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
          >
            Смотреть экосистему
          </Link>
        </div>
      </div>

      {/* Stats strip */}
      <div className="relative border-t border-white/10 bg-white/[0.03] backdrop-blur-md">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-y-2 px-5 sm:px-8 lg:grid-cols-4 lg:divide-x lg:divide-white/10">
          {STATS.map((s) => (
            <div
              key={s.label}
              className="flex min-w-0 flex-col items-center gap-1 py-6 lg:items-start lg:pl-6 lg:first:pl-0"
            >
              <dt className="sr-only">{s.label}</dt>
              <dd className="whitespace-nowrap font-[family-name:var(--font-cormorant)] text-2xl font-semibold text-metal tabular-nums sm:text-4xl">
                {s.value}
              </dd>
              <span className="text-xs uppercase tracking-widest text-on-dark-muted">
                {s.label}
              </span>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
