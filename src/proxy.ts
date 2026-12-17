import createMiddleware from 'next-intl/middleware';
import {routing} from './config';

export default createMiddleware(routing);

export const config = {
  matcher: [
    '/',
    '/(fr|en)/:path*',
    '/((?!_next|_vercel|.*\\..*).*)'
  ]
};
