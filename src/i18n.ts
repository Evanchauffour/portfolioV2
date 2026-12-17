import {hasLocale} from 'next-intl';
import {getRequestConfig} from 'next-intl/server';
import {locale as getLocaleParam} from 'next/root-params';
import {routing} from './config';

export default getRequestConfig(async ({locale}) => {
  const requested = locale ?? await getLocaleParam();
  const resolved = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;

  return {
    locale: resolved,
    messages: (await import(`../messages/${resolved}.json`)).default
  };
});
