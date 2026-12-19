'use client';

import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

// PDPA-friendly cookie notice with accept/decline, stored in localStorage.
export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);
  const t = useTranslations('cookie');

  useEffect(() => {
    // Only show if the visitor hasn't chosen before.
    // Deferred to a frame callback to avoid synchronous setState in the effect.
    const id = requestAnimationFrame(() => {
      if (!localStorage.getItem('cookieConsent')) setIsVisible(true);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookieConsent', 'accepted');
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('cookieConsent', 'declined');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-primary-dark text-white p-4 z-50 shadow-lg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex-1">
            <p className="text-sm">
              <strong>Cookie Notice:</strong> {t('notice')}{' '}
              <Link href="/privacy" className="underline hover:text-primary-light">
                {t('seePolicy')}
              </Link>{' '}
              {t('forMoreInfo')}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleDecline}
              className="px-4 py-2 text-sm border border-white rounded hover:bg-white/10 transition-colors"
            >
              {t('decline')}
            </button>
            <button
              onClick={handleAccept}
              className="px-4 py-2 text-sm bg-white text-primary-dark rounded hover:bg-gray-100 transition-colors"
            >
              {t('accept')}
            </button>
            <button
              onClick={() => setIsVisible(false)}
              className="text-white hover:text-primary-light transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
