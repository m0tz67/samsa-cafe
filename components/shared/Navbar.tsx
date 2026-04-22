"use client";

import { Language, translations } from "@/data/translations";
import { useState } from "react";

type NavbarProps = {
  language: Language;
  onLanguageChange: (language: Language) => void;
};

export function Navbar({ language, onLanguageChange }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const content = translations[language];

  return (
    <header className="sticky top-0 z-50 border-b border-clay/10 bg-[rgba(247,238,228,0.86)] backdrop-blur-xl">
      <div className="section-shell flex h-20 items-center justify-between gap-4">
        <a
          href="#home"
          className="font-serif text-[1.55rem] tracking-[0.05em] text-clay sm:text-[1.8rem]"
        >
          {content.brand}
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          <nav className="flex items-center gap-7">
            {content.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[0.95rem] text-ink/78 transition hover:text-clay"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <LanguageSwitcher
            language={language}
            onLanguageChange={onLanguageChange}
          />
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-clay/15 bg-white/50 text-clay lg:hidden"
          aria-label="Toggle navigation menu"
          onClick={() => setIsOpen((value) => !value)}
        >
          <span className="text-xl">{isOpen ? "×" : "☰"}</span>
        </button>
      </div>

      {isOpen ? (
        <div className="border-t border-clay/10 bg-sand/95 lg:hidden">
          <div className="section-shell flex flex-col gap-5 py-5">
            <nav className="flex flex-col gap-3">
              {content.nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-[0.95rem] text-ink/85"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <LanguageSwitcher
              language={language}
              onLanguageChange={(nextLanguage) => {
                onLanguageChange(nextLanguage);
                setIsOpen(false);
              }}
            />
          </div>
        </div>
      ) : null}
    </header>
  );
}

type LanguageSwitcherProps = {
  language: Language;
  onLanguageChange: (language: Language) => void;
};

function LanguageSwitcher({
  language,
  onLanguageChange
}: LanguageSwitcherProps) {
  return (
    <div className="inline-flex rounded-full border border-clay/15 bg-white/60 p-1 shadow-sm">
      {(["tr", "en"] as Language[]).map((code) => {
        const isActive = language === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => onLanguageChange(code)}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] transition ${
              isActive
                ? "bg-clay text-sand shadow-sm"
                : "text-ink/70 hover:text-clay"
            }`}
          >
            {code}
          </button>
        );
      })}
    </div>
  );
}
