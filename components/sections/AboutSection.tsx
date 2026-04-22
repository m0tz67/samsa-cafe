import { Language, translations } from "@/data/translations";

type AboutSectionProps = {
  language: Language;
};

export function AboutSection({ language }: AboutSectionProps) {
  const content = translations[language].about;

  return (
    <section id="about" className="section-wash py-20 sm:py-28">
      <div className="section-shell grid gap-8 lg:grid-cols-[0.98fr_1.02fr]">
        <div className="paper-panel p-8 sm:p-12">
          <p className="eyebrow">Neighborhood Spirit</p>
          <h2 className="section-title mt-4">{content.title}</h2>
          <div className="mt-7 space-y-6">
            {content.body.map((paragraph) => (
              <p key={paragraph} className="section-copy">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-8 rounded-[26px] border border-clay/10 bg-white/52 p-6">
            <p className="font-serif text-[2rem] leading-[1.06] text-clay">
              "{content.quote}"
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
          {content.details.map((detail, index) => (
            <div
              key={detail}
              className="paper-panel flex min-h-[170px] flex-col justify-between rounded-[28px] p-6 sm:p-7"
            >
              <span className="text-sm uppercase tracking-[0.26em] text-clay/45">
                0{index + 1}
              </span>
              <p className="font-serif text-[1.95rem] leading-9 text-clay">
                {detail}
              </p>
            </div>
          ))}

          <div className="paper-panel min-h-[220px] overflow-hidden p-5">
            <div className="h-full rounded-[26px] border border-white/35 bg-[linear-gradient(145deg,rgba(255,255,255,0.5),rgba(122,82,48,0.1))] p-4">
              <div className="grid h-full gap-4 sm:grid-cols-[1.2fr_0.8fr] lg:grid-cols-1">
                <div className="rounded-[22px] border border-white/35 bg-white/28" />
                <div className="rounded-[22px] border border-clay/10 bg-parchment/58" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
