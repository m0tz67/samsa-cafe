import { Language, translations } from "@/data/translations";

type MenuSectionProps = {
  language: Language;
};

export function MenuSection({ language }: MenuSectionProps) {
  const content = translations[language];

  return (
    <section id="menu" className="section-wash py-20 sm:py-28">
      <div className="section-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="paper-panel p-7 sm:p-9">
          <p className="eyebrow">SamSa Kitchen</p>
          <h2 className="section-title mt-4">{content.menu.title}</h2>
          <p className="section-copy mt-5">{content.menu.subtitle}</p>

          <div className="mt-8 grid gap-4">
            {content.featured.items.map((item, index) => (
              <div
                key={item.name}
                className="rounded-[24px] border border-clay/10 bg-white/52 p-5"
              >
                <span className="text-xs uppercase tracking-[0.24em] text-clay/45">
                  0{index + 1}
                </span>
                <h3 className="mt-3 font-serif text-[2rem] leading-none text-clay">
                  {item.name}
                </h3>
                <p className="mt-3 text-[1rem] leading-7 text-ink/70">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="paper-panel p-6 sm:p-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">{content.featured.title}</p>
            <p className="mt-4 text-[1rem] leading-7 text-ink/68 sm:text-[1.05rem]">
              {content.featured.subtitle}
            </p>
          </div>

          <div className="mt-10 grid gap-7 lg:grid-cols-2">
            {content.menu.categories.map((category) => (
              <article
                key={category.title}
                className="relative overflow-hidden rounded-[34px] border border-clay/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.82),rgba(248,239,229,0.92))] p-6 sm:p-8"
              >
                <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-clay/25 to-transparent" />
                <div className="mb-8 flex items-center justify-between gap-4">
                  <h3 className="font-serif text-[2.2rem] leading-none text-clay">
                    {category.title}
                  </h3>
                  <span className="rounded-full border border-clay/10 bg-white/70 px-3 py-1 text-xs uppercase tracking-[0.22em] text-clay/60">
                    SamSa
                  </span>
                </div>

                <div className="space-y-1">
                  {category.items.map((item) => (
                    <div
                      key={`${category.title}-${item.name}`}
                      className="group flex items-end gap-3 rounded-[20px] px-2 py-4 transition hover:bg-white/55"
                    >
                      <p className="text-[1rem] leading-7 text-ink/84 sm:text-[1.05rem]">
                        {item.name}
                      </p>
                      <span className="mb-2 flex-1 border-b border-dashed border-clay/15 transition group-hover:border-clay/25" />
                      <p className="rounded-full bg-parchment/70 px-3 py-1 text-sm font-semibold tracking-[0.04em] text-clay sm:text-base">
                        {item.price}
                      </p>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
