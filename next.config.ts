import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

// Enables next-intl message loading and locale routing.
const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const nextConfig: NextConfig = {
  images: {
    // Local images are used; remote hostnames can be added here if needed later.
    remotePatterns: [],
  },
  // NOTE: Tailwind is processed via PostCSS (postcss.config.mjs), not the
  // Turbopack loader — the loader's native binary is blocked by Windows
  // Application Control on this machine. If you move to a different PC,
  // you can switch back to the faster `@tailwindcss/turbopack` loader.
};

export default withNextIntl(nextConfig);
