"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const PRODUCT_OPTIONS = [
  "Ионизатор воды AkvaLife Premium",
  "Ионизатор воды AkvaLife Mini",
  "Ионизатор воды AkvaLife Mini Serebro",
  "Генератор водородной воды AkvaLife Premium",
  "Генератор водородной воды AkvaLife Lite",
  "Увлажнитель воздуха AkvaLife",
  "Пищевые добавки AkvaLife",
  "Нейростимуляторы",
  "Нужна консультация",
];

const SOCIAL = [
  { name: "Telegram", sub: "t.me/akvalifewater", href: "https://t.me/akvalifewater", icon: "/assets/images/icon/tg.webp" },
  { name: "MAX", sub: "max.ru/id5040143861_biz", href: "https://max.ru/id5040143861_biz", icon: "/assets/images/icon/max.webp" },
  { name: "Дзен", sub: "dzen.ru/akvalifewater", href: "https://dzen.ru/akvalifewater", icon: "/assets/images/icon/dzen.webp" },
  { name: "VK", sub: "vk.com/akvalifeclub", href: "https://vk.com/akvalifeclub", icon: "/assets/images/icon/vk.webp" },
  { name: "YouTube", sub: "@akvalife_club", href: "https://youtube.com/@akvalife_club", icon: "/assets/images/icon/youtube.webp" },
  { name: "Rutube", sub: "rutube.ru/channel/39482054", href: "https://rutube.ru/channel/39482054/", icon: "/assets/images/icon/rutube.webp" },
];

function Backdrop({ onClose }: { onClose: () => void }) {
  return (
    <div
      className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
      aria-hidden="true"
    />
  );
}

export default function Modals() {
  const [order, setOrder] = useState(false);
  const [social, setSocial] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const openOrder = () => setOrder(true);
    const openSocial = () => setSocial(true);
    window.addEventListener("akva:quick-order", openOrder);
    window.addEventListener("akva:social", openSocial);
    return () => {
      window.removeEventListener("akva:quick-order", openOrder);
      window.removeEventListener("akva:social", openSocial);
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOrder(false);
        setSocial(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = order || social ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [order, social]);

  return (
    <>
      {/* FAB */}
      <button
        type="button"
        onClick={() => setOrder(true)}
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-silver-hi to-silver px-5 py-3 text-sm font-semibold text-ink shadow-lg transition-transform hover:-translate-y-0.5"
        aria-label="Открыть форму быстрого заказа"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5" aria-hidden="true">
          <path d="M7.5 4.5h9a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2Z" />
          <path d="M9 8.5h6M9 12h6M9 15.5h3.5" />
        </svg>
        Быстрый заказ
      </button>

      {/* Quick order modal */}
      {order && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="qo-title">
          <Backdrop onClose={() => setOrder(false)} />
          <div className="relative w-full max-w-md rounded-3xl border border-white/10 bg-ink-2 p-7 shadow-2xl">
            <button
              type="button"
              onClick={() => setOrder(false)}
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-on-dark-muted transition-colors hover:bg-white/10 hover:text-on-dark"
              aria-label="Закрыть"
            >
              ✕
            </button>
            <h3 id="qo-title" className="font-[family-name:var(--font-cormorant)] text-3xl text-on-dark">
              Быстрый заказ
            </h3>
            {!sent ? (
              <>
                <p className="mt-2 text-sm text-on-dark-muted">
                  Оставьте контакт — специалист AkvaLife поможет подобрать
                  продукт и ответит на вопросы.
                </p>
                <form
                  className="mt-5 space-y-4"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSent(true);
                  }}
                >
                  <label className="block text-sm font-medium text-on-dark">
                    Имя
                    <input
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      className="mt-1.5 h-11 w-full rounded-xl border border-white/15 bg-white/5 px-4 text-on-dark outline-none transition-colors focus:border-aqua"
                    />
                  </label>
                  <label className="block text-sm font-medium text-on-dark">
                    Телефон
                    <input
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      className="mt-1.5 h-11 w-full rounded-xl border border-white/15 bg-white/5 px-4 text-on-dark outline-none transition-colors focus:border-aqua"
                    />
                  </label>
                  <label className="block text-sm font-medium text-on-dark">
                    Интересующий продукт
                    <select
                      name="product"
                      required
                      className="mt-1.5 h-11 w-full rounded-xl border border-white/15 bg-white/5 px-4 text-on-dark outline-none transition-colors focus:border-aqua"
                    >
                      {PRODUCT_OPTIONS.map((o) => (
                        <option key={o} value={o} className="bg-ink-2">
                          {o}
                        </option>
                      ))}
                    </select>
                  </label>
                  <button
                    type="submit"
                    className="inline-flex h-12 w-full items-center justify-center rounded-full bg-gradient-to-b from-silver-hi to-silver text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
                  >
                    Отправить заявку
                  </button>
                  <p className="text-center text-[11px] text-silver-lo">
                    Нажимая кнопку, вы соглашаетесь на обработку персональных
                    данных.
                  </p>
                </form>
              </>
            ) : (
              <div className="mt-5 rounded-2xl border border-aqua/30 bg-aqua/10 p-6 text-center">
                <p className="font-semibold text-on-dark">Заявка подготовлена.</p>
                <p className="mt-1 text-sm text-on-dark-muted">
                  Подключите обработчик формы в Bitrix или CRM.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setOrder(false);
                  }}
                  className="mt-4 text-sm font-semibold text-aqua hover:underline"
                >
                  Закрыть
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Social modal */}
      {social && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="soc-title">
          <Backdrop onClose={() => setSocial(false)} />
          <div className="relative w-full max-w-lg rounded-3xl border border-white/10 bg-ink-2 p-7 shadow-2xl">
            <button
              type="button"
              onClick={() => setSocial(false)}
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-on-dark-muted transition-colors hover:bg-white/10 hover:text-on-dark"
              aria-label="Закрыть"
            >
              ✕
            </button>
            <p className="text-xs font-semibold uppercase tracking-wide text-aqua">
              AkvaLife online
            </p>
            <h3 id="soc-title" className="mt-1 font-[family-name:var(--font-cormorant)] text-3xl text-on-dark">
              Соцсети и каналы
            </h3>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {SOCIAL.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-white/25 hover:bg-white/[0.06]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white/10">
                    <Image src={s.icon} alt="" width={28} height={28} className="h-7 w-7 object-contain" />
                  </span>
                  <span className="min-w-0">
                    <strong className="block text-sm font-semibold text-on-dark">
                      {s.name}
                    </strong>
                    <small className="block truncate text-xs text-on-dark-muted">
                      {s.sub}
                    </small>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
