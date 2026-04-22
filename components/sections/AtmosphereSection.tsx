import { Language, translations } from "@/data/translations";

type AtmosphereSectionProps = {
  language: Language;
};

export function AtmosphereSection({ language }: AtmosphereSectionProps) {
  const content = translations[language];

  return (
    <section className="section-wash py-10 sm:py-16">
      <div className="section-shell grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="paper-panel p-7 sm:p-9">
          <p className="eyebrow">SamSa Mood</p>
          <h2 className="section-title mt-4">{content.atmosphere.title}</h2>
          <p className="section-copy mt-5 max-w-2xl">
            {content.atmosphere.subtitle}
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {content.atmosphere.cards.map((card, index) => (
              <article
                key={card.title}
                className="rounded-[26px] border border-clay/10 bg-white/55 p-5"
              >
                <span className="text-xs uppercase tracking-[0.24em] text-clay/45">
                  0{index + 1}
                </span>
                <h3 className="mt-4 font-serif text-[1.9rem] leading-[1.02] text-clay">
                  {card.title}
                </h3>
                <p className="mt-3 text-[1rem] leading-7 text-ink/70">
                  {card.text}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div className="paper-panel relative flex min-h-[320px] flex-col justify-between overflow-hidden p-7 sm:p-9">
          <div className="absolute right-[-3rem] top-[-2rem] h-40 w-40 rounded-full bg-[#dcb999]/30 blur-3xl" />
          <div className="absolute bottom-[-2rem] left-[-2rem] h-36 w-36 rounded-full bg-white/50 blur-3xl" />
          <div className="relative grid gap-4 sm:grid-cols-[1.15fr_0.85fr]">
            <div className="min-h-[160px] rounded-[28px] border border-white/35 bg-[linear-gradient(140deg,rgba(255,255,255,0.56),rgba(122,82,48,0.08))] p-5" />
            <div className="flex min-h-[160px] flex-col gap-4">
              <div className="flex-1 rounded-[24px] border border-clay/10 bg-white/48" />
              <div className="flex-1 rounded-[24px] border border-clay/10 bg-parchment/55" />
            </div>
          </div>

          <blockquote className="relative mt-7 max-w-md font-serif text-[2rem] leading-[1.08] text-clay sm:text-[2.3rem]">
            "{content.hero.quote}"
          </blockquote>
        </div>
      </div>
    </section>
  );
}
