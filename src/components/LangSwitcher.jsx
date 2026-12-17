'use client'

import { useParams } from 'next/navigation';
import { useRouter, usePathname } from '../navigation';
import { useLocale } from 'next-intl';

const LOCALES = [
  { code: 'fr', label: 'FR' },
  { code: 'en', label: 'EN' },
]

const THEME_COLOR = [
  { theme: 'theme1' },
  { theme: 'theme2' },
  { theme: 'theme3' },
]

export default function LocaleSwitcherSelect() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();
  const locale = useLocale();

  function applyStoredTheme() {
    const storedThemeColor = localStorage.getItem('themeColor');
    const index = Number(storedThemeColor)
    const theme = THEME_COLOR[index]?.theme ?? THEME_COLOR[0].theme
    document.documentElement.classList.remove('theme1', 'theme2', 'theme3');
    document.documentElement.classList.add(theme);
  }

  function switchLocale(nextLocale) {
    if (nextLocale === locale) return
    router.replace(
      { pathname, params },
      { locale: nextLocale }
    );
    applyStoredTheme()
    setTimeout(applyStoredTheme, 300);
  }

  return (
    <div
      role="group"
      aria-label="Langue"
      className="relative z-20 flex h-10 items-center rounded-full border p-1 light:border-lightText/15 light:bg-lightBackground darkTheme:border-darkText/25 darkTheme:bg-darkBackground"
    >
      <span
        aria-hidden
        className={`absolute left-1 top-1 h-8 w-9 rounded-full transition-transform duration-300 ease-out theme1:bg-darkPrimary theme2:bg-theme2-accent theme3:bg-theme3-primary ${locale === 'en' ? 'translate-x-9' : 'translate-x-0'}`}
      />
      {LOCALES.map(({ code, label }) => {
        const selected = locale === code
        return (
          <button
            key={code}
            type="button"
            onClick={() => switchLocale(code)}
            aria-pressed={selected}
            aria-label={code === 'fr' ? 'Français' : 'English'}
            className={`relative z-10 h-8 w-9 rounded-full text-xs font-medium tracking-wide transition-colors duration-300 ${selected ? 'text-white' : 'light:text-lightText/70 darkTheme:text-darkText/70'}`}
          >
            {label}
          </button>
        )
      })}
    </div>
  );
}
