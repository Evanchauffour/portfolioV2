import {defineRouting} from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'fr'],
  defaultLocale: 'fr',
  pathnames: {
    '/': '/',
    '/about': '/about',
    '/projects': '/projects',
    '/projects/[slug]': '/projects/[slug]',
  }
});

export type AppPathnames = keyof typeof routing.pathnames;
