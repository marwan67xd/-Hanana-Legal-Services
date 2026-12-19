// Locale helpers — keep in sync with src/i18n/routing.ts
export const locales = ['en', 'ar', 'th'] as const;
export const defaultLocale = 'en' as const;
export const rtlLocales = ['ar'] as const;

export type Locale = (typeof locales)[number];

export function isRtlLocale(locale: string): boolean {
  return (rtlLocales as readonly string[]).includes(locale);
}
