import { defineRouting } from 'next-intl/routing';

// Supported locales: English (default), Arabic, and Thai.
export const routing = defineRouting({
  locales: ['en', 'ar', 'th'],
  defaultLocale: 'en',
  localePrefix: 'always', // URLs look like /en/..., /ar/..., /th/...
});
