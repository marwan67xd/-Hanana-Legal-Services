'use client';

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { cn } from '@/lib/utils';

const localeLabels: Record<string, string> = {
  en: 'EN',
  ar: 'ع',
  th: 'ไทย',
};

// Language switcher. Switching keeps the visitor on the same page.
export default function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const locale = useLocale();
  const pathname = usePathname(); // locale-less path, e.g. "/services/x"
  const router = useRouter();

  return (
    <div
      className={cn(
        'flex items-center rounded-md overflow-hidden border border-white/40 text-xs font-medium'
      )}
      role="group"
      aria-label="Language"
    >
      {routing.locales.map((l) => (
        <button
          key={l}
          onClick={() => router.replace(pathname, { locale: l })}
          className={cn(
            'px-2 py-1 transition-colors',
            compact && 'px-1.5',
            locale === l ? 'bg-white text-primary' : 'text-white hover:bg-white/10'
          )}
          aria-pressed={locale === l}
        >
          {localeLabels[l] ?? l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
