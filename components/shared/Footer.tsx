import { Language, translations } from "@/data/translations";

type FooterProps = {
  language: Language;
};

export function Footer({ language }: FooterProps) {
  const content = translations[language];

  return (
    <footer className="border-t border-clay/10 bg-[#ead8c6]/45 py-10">
      <div className="section-shell flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-serif text-[1.9rem] tracking-[0.04em] text-clay">
            {content.brand}
          </p>
          <p className="mt-2 text-[0.98rem] text-ink/63">
            {content.footer.closing}
          </p>
        </div>

        <nav className="flex flex-wrap gap-5 text-[0.95rem] text-ink/70 sm:justify-end">
          {content.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition hover:text-clay"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
