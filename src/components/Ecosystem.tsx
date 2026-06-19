"use client";

import Image from "next/image";
import { useState } from "react";

type TabKey = "water" | "air" | "supplements" | "neuro";

const TABS: { key: TabKey; label: string }[] = [
  { key: "water", label: "Вода" },
  { key: "air", label: "Воздух" },
  { key: "supplements", label: "БАД" },
  { key: "neuro", label: "Нейростимуляторы" },
];

const WATER_MODES = [
  {
    badge: "для ежедневного питья",
    title: "Щелочная вода",
    spec: "pH 8.0–11.2 · ОВП до −900 мВ",
    text: "Антиоксидантная поддержка. Помогает нейтрализовать избыток свободных радикалов. Для ежедневного питьевого режима (рН 8.0–9.4) и кулинарии.",
  },
  {
    badge: "для ухода за кожей",
    title: "Кислотная вода",
    spec: "pH 2.5–6.0 · ОВП до +1000 мВ",
    text: "Антибактериальные и антисептические свойства. Активна против стафилококков, стрептококков, E. coli. Для кожи, ухода и быта.",
  },
  {
    badge: "для восстановления",
    title: "Водородная вода",
    spec: "H₂ до 300 ppb · ОВП ≈ −200 мВ",
    text: "Молекулярный водород — селективный антиоксидант. Поддерживает восстановление после нагрузок и энергетический тонус.",
  },
  {
    badge: "для дезинфекции",
    title: "Серебряная вода",
    spec: "Ag⁺ 0,01–20 мг/л",
    text: "Антибактериальное, противовирусное и противогрибковое действие. Для наружного применения, гигиены и дезинфекции.",
  },
];

const AIR_CARDS = [
  {
    title: "Комфортная влажность",
    text: "Поддерживает мягкий и здоровый микроклимат в спальне, детской, кабинете и гостиной. Помогает снизить ощущение сухости воздуха в отопительный сезон и в помещениях с кондиционированием.",
  },
  {
    title: "Ультразвуковая технология",
    text: "Преобразует воду в мелкодисперсный холодный пар без нагрева воздуха. Увлажнение происходит деликатно, равномерно и комфортно для ежедневного использования.",
  },
  {
    title: "Тихий формат",
    text: "Работает спокойно и ненавязчиво, без резкого шума и бульканья, поэтому подходит для вечернего использования, спальни и детской комнаты.",
  },
  {
    title: "Стильный дизайн",
    text: "Минималистичный корпус AkvaLife легко вписывается в современный интерьер. Увлажнитель выглядит аккуратно, эстетично и уместно как дома, так и в рабочем пространстве.",
  },
];

const SUPPLEMENTS = [
  {
    badge: "сон · стресс · мышцы",
    title: "Магний цитрат · мандарин и горная мята",
    text: "120 стиков на 4 месяца приёма. Поддержка нервной системы, мышц, сердца и восстановление после нагрузок.",
  },
  {
    badge: "энергия · метаболизм",
    title: "Цикл Кребса плюс",
    text: "Витаминно-энергетический комплекс с натуральными экстрактами для поддержки клеточной энергии, обмена веществ и поддержание тонуса.",
  },
  {
    badge: "иммунитет · восстановление",
    title: "Клеточный сок байкальской пихты",
    text: "Натуральный концентрат хвои для поддержки иммунитета, восстановления и антиоксидантной защиты.",
  },
];

const NEURO_CARDS = [
  {
    title: "Импульсы низкой частоты",
    text: "Аппараты воздействуют на выбранную зону импульсами электрического тока низкой частоты. Для домашней физиотерапии и профилактики.",
  },
  {
    title: "Аксон — компактный формат",
    text: "Портативный противоболевой прибор для локального воздействия на область боли и зоны дискомфорта. Подходит для домашнего применения.",
  },
  {
    title: "ПКМ — расширенные программы",
    text: "Универсальный аппарат с режимами и программами для динамической электронейростимуляции. Подходит для более широких сценариев применения.",
  },
];

function Visual({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative aspect-square w-full overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/5 to-transparent">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, 40vw"
        className="object-contain p-4"
      />
    </div>
  );
}

export default function Ecosystem() {
  const [tab, setTab] = useState<TabKey>("water");

  return (
    <section id="ecosystem" className="relative bg-ink py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Head */}
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-aqua">
            Экосистема AkvaLife
          </span>
          <h2 className="mt-4 font-[family-name:var(--font-cormorant)] text-[clamp(2rem,5vw,3.5rem)] font-medium leading-tight text-on-dark">
            Один бренд — <em className="text-metal italic">пять направлений</em>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-on-dark-muted">
            Вода, воздух, питание, восстановление и нейростимуляция — всё в
            рамках одной экосистемы.
          </p>
        </div>

        {/* Tabs */}
        <div
          className="mx-auto mt-10 flex w-fit max-w-full flex-wrap items-center justify-center gap-1 rounded-3xl border border-white/10 bg-white/5 p-1.5 backdrop-blur-md sm:rounded-full"
          role="tablist"
          aria-label="Разделы экосистемы"
        >
          {TABS.map((t) => (
            <button
              key={t.key}
              role="tab"
              aria-selected={tab === t.key}
              onClick={() => setTab(t.key)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                tab === t.key
                  ? "bg-gradient-to-b from-silver-hi to-silver text-ink shadow-lg"
                  : "text-on-dark-muted hover:text-on-dark"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Panels */}
        <div className="mt-12">
          {tab === "water" && (
            <div className="grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <Visual
                  src="/assets/images/products/ionizer_akvalife.webp"
                  alt="Ионизатор воды AkvaLife"
                />
                <h3 className="mt-6 font-[family-name:var(--font-cormorant)] text-3xl text-on-dark">
                  AkvaLife Premium
                </h3>
                <p className="mt-2 text-on-dark-muted">
                  Флагман. Один прибор готовит 4 типа воды — выберите режим и
                  получите нужный тип воды.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {WATER_MODES.map((m) => (
                  <article
                    key={m.title}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-white/25 hover:bg-white/[0.06]"
                  >
                    <span className="inline-flex rounded-full bg-aqua/15 px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-aqua">
                      {m.badge}
                    </span>
                    <h4 className="mt-3 font-[family-name:var(--font-cormorant)] text-2xl text-on-dark">
                      {m.title}
                    </h4>
                    <p className="mt-1 text-xs font-medium text-silver-lo">
                      {m.spec}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-on-dark-muted">
                      {m.text}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          )}

          {tab === "air" && (
            <div className="grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <Visual
                  src="/assets/images/products/air_ecosystem_block.png"
                  alt="Увлажнитель воздуха AkvaLife"
                />
                <h3 className="mt-6 font-[family-name:var(--font-cormorant)] text-3xl text-on-dark">
                  Увлажнитель воздуха AkvaLife
                </h3>
                <p className="mt-2 text-on-dark-muted">
                  Мягкое ультразвуковое увлажнение для комфортного микроклимата
                  дома.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {AIR_CARDS.map((c) => (
                  <article
                    key={c.title}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-white/25 hover:bg-white/[0.06]"
                  >
                    <h4 className="font-[family-name:var(--font-cormorant)] text-2xl text-on-dark">
                      {c.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-on-dark-muted">
                      {c.text}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          )}

          {tab === "supplements" && (
            <div className="grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <Visual
                  src="/assets/images/products/mg_ecosystem_block.png"
                  alt="Пищевые добавки AkvaLife"
                />
                <h3 className="mt-6 font-[family-name:var(--font-cormorant)] text-3xl text-on-dark">
                  Пищевые добавки AkvaLife
                </h3>
                <p className="mt-2 text-on-dark-muted">
                  Ежедневная wellness-поддержка для энергии, восстановления и
                  внутреннего баланса.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {SUPPLEMENTS.map((s) => (
                  <article
                    key={s.title}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-white/25 hover:bg-white/[0.06]"
                  >
                    <span className="inline-flex rounded-full bg-aqua/15 px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-aqua">
                      {s.badge}
                    </span>
                    <h4 className="mt-3 font-[family-name:var(--font-cormorant)] text-2xl text-on-dark">
                      {s.title}
                    </h4>
                    <p className="mt-3 text-sm leading-relaxed text-on-dark-muted">
                      {s.text}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          )}

          {tab === "neuro" && (
            <div className="grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <Visual
                  src="/assets/images/products/neyrodens_ecosystem_block.png"
                  alt="Нейродэнс Аксон и ПКМ"
                />
                <h3 className="mt-6 font-[family-name:var(--font-cormorant)] text-3xl text-on-dark">
                  Нейродэнс Аксон и ПКМ
                </h3>
                <p className="mt-2 text-on-dark-muted">
                  Чрескожная динамическая электронейростимуляция для домашнего и
                  профессионального применения.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {NEURO_CARDS.map((c) => (
                  <article
                    key={c.title}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-white/25 hover:bg-white/[0.06]"
                  >
                    <h4 className="font-[family-name:var(--font-cormorant)] text-2xl text-on-dark">
                      {c.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-on-dark-muted">
                      {c.text}
                    </p>
                  </article>
                ))}
                <p className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 text-xs leading-relaxed text-silver-lo sm:col-span-2">
                  Использовать согласно инструкции. При наличии противопоказаний,
                  кардиостимулятора, беременности, острых состояний или
                  хронических заболеваний требуется консультация специалиста.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
