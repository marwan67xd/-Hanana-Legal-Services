'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { ArrowRight, Phone } from 'lucide-react';
import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import { firmData } from '@/lib/data';
import Button from './ui/Button';
import { useState, useEffect } from 'react';

const slides = [
  { src: '/images/hero-1.jpg', alt: 'Legal consultation at Hanana Legal Services' },
  { src: '/images/hero-2.jpg', alt: 'Professional legal advice in Bangkok' },
] as const;

export default function Hero() {
  const t = useTranslations('common');
  const th = useTranslations('hero');
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-[92svh] md:min-h-screen flex items-end md:items-center overflow-hidden">
      {/* Full-bleed slideshow */}
      <div className="absolute inset-0">
        {slides.map((slide, idx) => (
          <motion.div
            key={slide.src}
            initial={false}
            animate={{ opacity: idx === currentSlide ? 1 : 0 }}
            transition={{ duration: 1.1, ease: 'easeInOut' }}
            className="absolute inset-0"
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={idx === 0}
              sizes="100vw"
              className="object-cover object-center scale-105"
            />
          </motion.div>
        ))}
        {/* Readable gradient — keeps text legible over bright desk photos */}
        <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/92 via-primary-dark/55 to-primary-dark/25" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-dark/50 via-transparent to-primary-dark/20" />
      </div>

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 pb-28 pt-32 md:py-32">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: 'easeOut' }}
          >
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-white mb-5 leading-[1.1] tracking-tight">
              {firmData.name}
            </h1>
            <p className="text-xl md:text-2xl text-primary-light font-medium mb-3">
              {th('headline')}
            </p>
            <p className="text-base md:text-lg text-white/85 mb-10 max-w-xl leading-relaxed">
              {th('subheadline')}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4"
          >
            <Button size="lg" className="shadow-lg shadow-black/20" asChild>
              <Link href="/contact">
                {t('bookConsultation')}
                <ArrowRight className="ms-2 w-5 h-5 rtl:rotate-180" />
              </Link>
            </Button>
            <a
              href={`tel:${firmData.contact.phone}`}
              className="inline-flex items-center justify-center px-6 py-3 border border-white/50 text-white rounded-md hover:bg-white/10 transition-colors font-medium w-full sm:w-auto backdrop-blur-[2px]"
            >
              <Phone className="me-2 w-5 h-5" />
              {firmData.contact.phoneDisplay}
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-8 flex flex-wrap gap-3 md:hidden"
          >
            <a
              href={`https://wa.me/${firmData.contact.whatsapp.replace(/\+/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-4 py-2 bg-[#25D366] text-white rounded-md hover:opacity-90 transition-opacity font-medium"
            >
              {t('whatsapp')}
            </a>
            <a
              href={`https://line.me/ti/p/${firmData.contact.line}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-4 py-2 bg-[#06C755] text-white rounded-md hover:opacity-90 transition-opacity font-medium"
            >
              {t('line')}
            </a>
          </motion.div>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-8 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 flex gap-2.5 z-10">
        {slides.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => setCurrentSlide(idx)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              idx === currentSlide ? 'w-8 bg-white' : 'w-1.5 bg-white/45 hover:bg-white/70'
            }`}
            aria-label={`Slide ${idx + 1}`}
            aria-current={idx === currentSlide}
          />
        ))}
      </div>
    </section>
  );
}
