"use client";

import { Footer } from "@/components/shared/Footer";
import { Navbar } from "@/components/shared/Navbar";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { Language, translations, whatsappLink } from "@/data/translations";
import { useEffect, useState } from "react";

const imageSources = {
  hero: "/hero-cafe.png",
  entrance: "/bottom-storefront.png",
  featured: [
    "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=80",
    "https://commons.wikimedia.org/wiki/Special:FilePath/Menemen%20in%20pan.jpg",
    "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80"
  ]
};

const whyIcons = [
  <svg
    key="warm"
    viewBox="0 0 48 48"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-11 w-11"
  >
    <path d="M17 10c0-2 .6-3.7 1.8-5" />
    <path d="M23.5 10c0-2.8.8-5.2 2.2-7" />
    <path d="M30 10c0-3.3.9-6 2.4-8" />
    <path d="M12 18.5h19.5c4.7 0 8.5 3.8 8.5 8.5v.5c0 4.7-3.8 8.5-8.5 8.5H20c-6.1 0-11-4.9-11-11v-6.5a0 0 0 0 1 0 0h3Z" />
    <path d="M40 23.5h1.5c2.5 0 4.5 2 4.5 4.5v1c0 2.5-2 4.5-4.5 4.5H40" />
  </svg>,
  <svg
    key="homemade"
    viewBox="0 0 48 48"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-11 w-11"
  >
    <path d="M15.5 28.5c-4.3-4.3-4-11.4.7-15.2l6.4-5.1c4.8-3.8 11.7-3.2 15.6 1.4 3.8 4.7 3.2 11.6-1.5 15.4l-6.8 5.4" />
    <path d="M32.5 19.5 24 26.2" />
    <path d="M11.5 33c4.2 4.2 11.1 4 15-.5l5.3-6.1" />
  </svg>,
  <svg
    key="friendly"
    viewBox="0 0 48 48"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-11 w-11"
  >
    <circle cx="18" cy="16" r="5.5" />
    <circle cx="31" cy="14.5" r="5.5" />
    <path d="M8.5 35c0-5.2 4.3-9 9.5-9s9.5 3.8 9.5 9" />
    <path d="M25 34.5c1-3.5 4.4-6 8.4-6 2.7 0 5.2 1.1 6.9 3.1" />
  </svg>,
  <svg
    key="neighborhood"
    viewBox="0 0 48 48"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-11 w-11"
  >
    <path d="M24 38s-13-7.8-13-17.7c0-5.3 4.2-9.3 9.2-9.3 3 0 5.6 1.3 7.8 4 2.2-2.7 4.8-4 7.8-4 5 0 9.2 4 9.2 9.3C45 30.2 32 38 32 38" />
  </svg>
];

export default function HomePage() {
  const [language, setLanguage] = useState<Language>("tr");
  const content = translations[language];

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <main className="min-h-screen">
      <Navbar language={language} onLanguageChange={setLanguage} />

      <section id="home" className="section-shell pb-14 pt-6 sm:pb-16 sm:pt-8 lg:pb-20">
        <div className="relative overflow-hidden rounded-[34px] border border-white/70 bg-[#f3e7d9] shadow-[0_26px_70px_rgba(86,52,27,0.16)]">
          <div className="grid min-h-[560px] items-stretch lg:grid-cols-[0.42fr_0.58fr]">
            <div className="relative z-10 flex items-center">
              <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(248,241,232,0.98)_0%,rgba(248,241,232,0.94)_60%,rgba(248,241,232,0.72)_82%,rgba(248,241,232,0)_100%)]" />
              <div className="relative px-7 py-12 sm:px-10 lg:px-14">
                <div className="inline-flex max-w-[220px] text-[0.8rem] uppercase tracking-[0.3em] text-clay/72 sm:max-w-[260px]">
                  {content.hero.eyebrow}
                </div>

                <h1 className="mt-5 max-w-[360px] font-serif text-[4rem] leading-[0.88] text-clay sm:text-[5rem] lg:text-[5.8rem]">
                  {content.hero.title}
                </h1>

                <p className="mt-5 max-w-[430px] text-[1.02rem] leading-8 text-ink/72 sm:text-[1.08rem]">
                  {content.hero.subtitle}
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href="#featured"
                    className="inline-flex items-center justify-center rounded-[10px] bg-clay px-7 py-3.5 text-sm font-semibold tracking-[0.04em] text-sand transition hover:bg-cedar"
                  >
                    {content.hero.cta}
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center rounded-[10px] border border-clay/20 bg-white/70 px-7 py-3.5 text-sm font-semibold tracking-[0.04em] text-clay transition hover:bg-white"
                  >
                    {content.hero.secondaryCta}
                  </a>
                </div>

                <p className="mt-5 max-w-[460px] text-[0.92rem] leading-7 uppercase tracking-[0.12em] text-clay/62">
                  {content.hero.supportLine}
                </p>
              </div>
            </div>

            <div className="relative min-h-[360px] lg:min-h-[560px]">
              <img
                src={imageSources.hero}
                alt="Samsa cafe interior"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(248,241,232,0.08)_0%,rgba(60,37,22,0.08)_100%)]" />
            </div>
          </div>
        </div>
      </section>

      <section id="why-samsa" className="section-shell py-14 sm:py-18">
        <div className="rounded-[40px] border border-white/60 bg-[linear-gradient(180deg,rgba(255,251,247,0.9),rgba(243,230,215,0.86))] px-6 py-10 shadow-soft sm:px-8 lg:px-12">
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-serif text-[1.1rem] italic text-clay/72">
              {content.atmosphere.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-[2.7rem] leading-none text-clay sm:text-[3.3rem]">
              {content.atmosphere.title}
            </h2>
            <p className="mt-4 text-[1rem] leading-8 text-ink/64">
              {content.atmosphere.subtitle}
            </p>
          </div>

          <div className="mt-10 grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
            {content.atmosphere.cards.map((card, index) => (
              <article
                key={card.title}
                className="px-4 text-center text-clay"
              >
                <div className="mx-auto inline-flex h-14 w-14 items-center justify-center text-[#8a6348]">
                  {whyIcons[index]}
                </div>
                <h3 className="mt-5 font-serif text-[1.8rem] leading-tight text-clay">
                  {card.title}
                </h3>
                <p className="mx-auto mt-3 max-w-[240px] text-[1rem] leading-8 text-ink/66">
                  {card.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="featured" className="section-shell py-14 sm:py-18">
        <div className="mb-8 flex flex-col gap-4 sm:mb-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[0.78rem] uppercase tracking-[0.24em] text-clay/55">
              {content.featured.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-[2.8rem] leading-none text-clay sm:text-[3.4rem]">
              {content.featured.title}
            </h2>
          </div>
          <p className="max-w-xl text-[1rem] leading-8 text-ink/64">
            {content.featured.subtitle}
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {content.featured.items.map((item, index) => (
            <article
              key={item.name}
              className="overflow-hidden rounded-[30px] border border-white/65 bg-[rgba(255,252,248,0.82)] shadow-soft"
            >
              <div className="relative">
                <img
                  src={imageSources.featured[index]}
                  alt={item.imageAlt}
                  className="h-60 w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3a2414]/16 via-transparent to-transparent" />
              </div>
              <div className="p-5">
                <h3 className="font-serif text-[1.95rem] leading-none text-clay">
                  {item.name}
                </h3>
                <p className="mt-3 text-[0.98rem] leading-7 text-ink/66">
                  {item.detail}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="section-shell pb-16 pt-14 sm:pb-20 sm:pt-18">
        <div className="relative rounded-[42px] border border-white/60 bg-[linear-gradient(180deg,rgba(248,240,231,0.88),rgba(239,225,209,0.78))] px-6 py-8 shadow-soft sm:px-8 sm:py-10 lg:px-10 lg:py-12">
          <div className="grid gap-6 lg:grid-cols-[1.05fr_0.7fr_0.9fr] lg:gap-8">
            <div className="overflow-hidden rounded-[32px] border border-white/70 bg-white/60 p-3">
              <div className="relative overflow-hidden rounded-[26px]">
                <img
                  src={imageSources.entrance}
                  alt={content.contact.mapTitle}
                  className="h-[320px] w-full object-cover object-center sm:h-[380px] lg:h-[520px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2f1d11]/18 via-transparent to-white/10" />
              </div>
            </div>

            <div className="rounded-[32px] border border-clay/10 bg-white/78 p-6 sm:p-7">
              <p className="text-[0.78rem] uppercase tracking-[0.24em] text-clay/55">
                Samsa cafe
              </p>
              <h2 className="mt-3 font-serif text-[2.5rem] leading-[1.02] text-clay sm:text-[3rem]">
                {content.contact.title}
              </h2>
              <p className="mt-4 text-[1rem] leading-8 text-ink/66">
                {content.contact.subtitle}
              </p>

              <div className="mt-7 grid gap-3">
                {Object.values(content.contact.cards).map((card) => (
                  <div
                    key={card.label}
                    className="rounded-[22px] border border-clay/10 bg-[#fcf8f3] px-4 py-3.5"
                  >
                    <p className="text-[0.72rem] uppercase tracking-[0.2em] text-clay/55">
                      {card.label}
                    </p>
                    <p className="mt-1.5 text-[0.98rem] leading-7 text-ink/76">
                      {card.value}
                    </p>
                  </div>
                ))}
              </div>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="mt-7 inline-flex rounded-full bg-clay px-7 py-3.5 text-sm font-semibold tracking-[0.08em] text-sand transition hover:bg-cedar"
              >
                {content.contact.whatsapp}
              </a>
            </div>

            <div className="rounded-[32px] border border-clay/10 bg-white/78 p-4 sm:p-5">
              <p className="px-2 text-[0.78rem] uppercase tracking-[0.24em] text-clay/55">
                {content.contact.mapTitle}
              </p>
              <div className="mt-4 overflow-hidden rounded-[24px] border border-clay/10 bg-[#f8f1e8]">
                <iframe
                  title="Samsa cafe map"
                  src="https://www.google.com/maps?q=Rasimpa%C5%9Fa%2C%20Yurtta%C5%9F%20Sk.%20No%3A4%2Fa%2C%2034716%20Kad%C4%B1k%C3%B6y%2F%C4%B0stanbul&z=17&output=embed"
                  className="h-[320px] w-full border-0 sm:h-[420px]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <p className="mt-5 px-2 font-semibold text-[1.08rem] text-clay">
                {content.contact.mapFooter}
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer language={language} />
      <WhatsAppButton language={language} />
    </main>
  );
}
