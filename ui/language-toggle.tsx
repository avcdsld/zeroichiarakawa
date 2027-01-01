'use client';

import { LANGUAGES } from '#/lib/i18n';
import { setLanguage } from '#/lib/language';

// Which one reads as active is decided by CSS from the root attribute, not by
// React state — the toggle is correct on the very first paint, and pressing it
// changes nothing about the layout.
export function LanguageToggle() {
  return (
    <div className="absolute right-3 top-3 z-50 flex text-sm md:right-9 md:top-9 xl:fixed">
      {LANGUAGES.map((lang, index) => (
        <div key={lang} className="flex items-center">
          {index > 0 && <span className="text-gray-400">/</span>}
          <button
            onClick={() => setLanguage(lang)}
            data-lang-button={lang}
            className="p-3 text-gray-400 transition-opacity hover:opacity-70"
          >
            {lang.toUpperCase()}
          </button>
        </div>
      ))}
    </div>
  );
}
