import { Language, translations } from "@/data/translations";

type HeroSectionProps = {
  language: Language;
};

export function HeroSection({ language }: HeroSectionProps) {
  const content = translations[language].hero;

  return (
    <section id="home" className="section-wash relative py-16 sm:py-24">
      <div className="absolute left-[-6rem] top-12 h-72 w-72 rounded-full bg-white/45 blur-3xl" />
      <div className="absolute right-[-6rem] top-16 h-80 w-80 rounded-full bg-[#dfb88f]/28 blur-3xl" />

      <div className="section-shell">
        <div className="paper-panel relative overflow-hidden p-5 sm:p-7 lg:p-8">
          <div className="absolute left-6 top-6 h-24 w-24 rounded-full border border-white/30 bg-white/25 blur-2xl" />
          <div className="absolute bottom-0 right-0 h-52 w-52 rounded-full bg-[#e4c4a2]/22 blur-3xl" />

          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="relative z-10 rounded-[30px] bg-[linear-gradient(180deg,rgba(255,251,247,0.78),rgba(247,236,223,0.54))] p-7 sm:p-9 lg:p-10">
              <p className="eyebrow">{content.eyebrow}</p>
              <h1 className="mt-5 max-w-2xl font-serif text-6xl leading-[0.9] tracking-[0.01em] text-clay sm:text-7xl lg:text-[5.6rem]">
                {content.title}
              </h1>
              <p className="mt-6 max-w-xl text-[1.12rem] leading-8 text-ink/78 sm:text-[1.28rem] sm:leading-9">
                {content.subtitle}
              </p>

              <div className="mt-8 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
                <a
                  href="#menu"
                  className="rounded-full bg-clay px-7 py-3.5 text-sm font-semibold tracking-[0.08em] text-sand transition hover:bg-cedar"
                >
                  {content.cta}
                </a>
                <p className="max-w-sm text-[0.98rem] leading-8 text-ink/62">
                  {content.note}
                </p>
              </div>

              <div className="mt-8 rounded-[24px] border border-clay/10 bg-white/48 p-5">
                <p className="font-serif text-[1.85rem] leading-[1.08] text-clay">
                  "{content.quote}"
                </p>
              </div>
            </div>

            <div className="relative grid gap-4 sm:grid-cols-[0.92fr_1.08fr] lg:grid-cols-[0.88fr_1.12fr]">
              <div className="flex flex-col gap-4 sm:pt-10">
                <div className="min-h-[160px] rounded-[30px] border border-white/35 bg-[linear-gradient(145deg,rgba(255,255,255,0.62),rgba(122,82,48,0.08))] p-5" />
                <div className="rounded-[28px] border border-clay/10 bg-white/56 p-5">
                  <p className="text-xs uppercase tracking-[0.24em] text-clay/52">
                    SamSa Story
                  </p>
                  <h2 className="mt-3 font-serif text-[2rem] leading-[1.02] text-clay">
                    {content.collageCard.title}
                  </h2>
                  <p className="mt-3 text-[1rem] leading-7 text-ink/70">
                    {content.collageCard.text}
                  </p>
                </div>
              </div>

              <div className="grid gap-4">
                <div className="min-h-[240px] rounded-[34px] border border-white/35 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.68),transparent_26%),linear-gradient(135deg,rgba(255,250,244,0.62),rgba(160,107,69,0.14))] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.42)] sm:min-h-[280px]">
                  <div className="h-full rounded-[28px] border border-white/35 bg-[linear-gradient(180deg,rgba(255,255,255,0.22),rgba(255,255,255,0.08))]" />
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  {content.atmosphereCards.map((card) => (
                    <div
                      key={card.title}
                      className="rounded-[24px] border border-clay/10 bg-[rgba(255,250,244,0.72)] p-4"
                    >
                      <h3 className="font-serif text-[1.4rem] leading-[1.02] text-clay">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-[0.95rem] leading-7 text-ink/68">
                        {card.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
