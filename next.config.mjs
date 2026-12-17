import createNextIntlPlugin from 'next-intl/plugin';
const withNextIntl = createNextIntlPlugin('./src/i18n.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [
          {
            protocol: 'https',
            hostname: 'img.icons8.com',
          },
          {
            protocol: 'https',
            hostname: 'images.pexels.com',
          },
        ],
      },
};

export default withNextIntl(nextConfig);
