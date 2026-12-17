import {useTranslations} from 'next-intl';

const gradient = 'bg-gradient-to-r from-darkPrimary to-darkAccent bg-clip-text text-transparent theme2:from-theme2-primary theme2:to-theme2-accent theme3:from-theme3-primary theme3:to-theme3-accent';

export default function Footer() {
  const t = useTranslations('footer');
  const ink = 'light:text-lightText darkTheme:text-darkText';

  return (
    <footer className={`mt-8 w-full border-t light:border-lightText/15 darkTheme:border-darkText/20`}>
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-6 py-10 md:flex-row md:items-end md:justify-between">
        <div>
          <p className={`text-3xl font-semibold md:text-4xl ${gradient}`}>
            Evan Chauffour
          </p>
          <p className={`mt-2 text-sm font-medium ${ink}`}>
            {t('job')}
          </p>
        </div>
        <div className={`flex flex-col gap-6 sm:flex-row sm:gap-12 ${ink}`}>
          <ul className="flex gap-5 text-sm font-medium">
            <li>
              <a href="https://github.com/Evanchauffour" target="_blank" rel="noopener noreferrer" className="underline">
                GitHub
              </a>
            </li>
            <li>
              <a href="https://www.linkedin.com/in/evan-chauffour/" target="_blank" rel="noopener noreferrer" className="underline">
                LinkedIn
              </a>
            </li>
          </ul>
          <ul className="flex flex-col gap-3 text-sm">
            <li className="flex flex-col gap-1">
              <span className="text-xs opacity-60">{t('email')}</span>
              <a href="mailto:evanchauffour@gmail.com" className="underline">
                evanchauffour@gmail.com
              </a>
            </li>
            <li className="flex flex-col gap-1">
              <span className="text-xs opacity-60">{t('phone')}</span>
              <a href="tel:0633471017" className="underline">
                06 33 47 10 17
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
