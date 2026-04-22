import { Language, translations, whatsappLink } from "@/data/translations";

type ContactSectionProps = {
  language: Language;
};

export function ContactSection({ language }: ContactSectionProps) {
  const content = translations[language].contact;
  const contactCards = Object.values(content.cards);

  return (
    <section id="contact" className="section-wash pb-20 pt-16 sm:pb-24 sm:pt-24">
      <div className="section-shell">
        <div className="paper-panel overflow-hidden">
          <div className="grid gap-0 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="bg-[linear-gradient(180deg,rgba(239,225,209,0.78),rgba(255,248,241,0.62))] p-8 sm:p-10">
              <p className="eyebrow">SamSa Yeldegirmeni</p>
              <h2 className="section-title mt-4">{content.title}</h2>
              <p className="section-copy mt-4">{content.subtitle}</p>
              <p className="mt-4 max-w-md text-[1rem] leading-8 text-ink/65">
                {content.visitNote}
              </p>

              <div className="mt-8 space-y-4">
                {contactCards.map((card) => (
                  <div
                    key={card.label}
                    className="rounded-[24px] border border-clay/10 bg-white/68 p-5"
                  >
                    <p className="text-xs uppercase tracking-[0.2em] text-clay/55">
                      {card.label}
                    </p>
                    <p className="mt-2 text-base leading-7 text-ink/82">
                      {card.value}
                    </p>
                  </div>
                ))}
              </div>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex rounded-full bg-clay px-7 py-3.5 text-sm font-semibold tracking-[0.08em] text-sand transition hover:bg-cedar"
              >
                {content.whatsapp}
              </a>
            </div>

            <div className="p-8 sm:p-10">
              <div className="flex h-full min-h-[460px] flex-col rounded-[32px] border border-clay/10 bg-[linear-gradient(160deg,rgba(255,255,255,0.68),rgba(239,225,209,0.6))] p-6">
                <div>
                  <p className="eyebrow">{content.mapTitle}</p>
                  <h3 className="mt-3 font-serif text-[2.4rem] leading-none text-clay">
                    Yeldeğirmeni / Kadıköy
                  </h3>
                </div>
                <div className="mt-6 grid flex-1 gap-4 sm:grid-rows-[1.25fr_0.75fr]">
                  <div className="relative overflow-hidden rounded-[28px] border border-white/35 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.7),transparent_26%),linear-gradient(145deg,rgba(246,235,221,0.8),rgba(160,107,69,0.12))] p-5">
                    <div className="absolute inset-5 rounded-[22px] border border-white/40 bg-white/18" />
                    <div className="absolute bottom-8 left-8 h-16 w-16 rounded-full border border-clay/15 bg-white/45" />
                    <div className="absolute right-10 top-10 h-20 w-20 rounded-full border border-clay/10 bg-parchment/55" />
                  </div>
                  <div className="rounded-[24px] border border-clay/10 bg-white/55 p-6">
                    <p className="max-w-md text-base leading-8 text-ink/68">
                      {content.mapPlaceholder}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
