'use client';

import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { Link, usePathname } from '@/i18n/navigation';
import { firmData } from '@/lib/data';
import Button from './ui/Button';
import LanguageSwitcher from './LanguageSwitcher';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  // Locale-aware pathname (no locale prefix) for active-link highlighting.
  const pathname = usePathname();
  const t = useTranslations('nav');
  const tc = useTranslations('common');

  // Shrink/add shadow once the user scrolls.
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/', label: t('home') },
    { href: '/about', label: t('about') },
    { href: '/services', label: t('services') },
    { href: '/blog', label: t('blog') },
    { href: '/contact', label: t('contact') },
  ];

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-primary-dark/95 shadow-lg shadow-black/10 backdrop-blur-md'
          : 'bg-primary-dark/80 backdrop-blur-sm'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Image
              src="/images/logo.png"
              alt={firmData.name}
              width={0}
              height={0}
              sizes="80px"
              className="h-10 md:h-12 w-auto"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-white hover:text-primary-light transition-colors font-medium ${
                  pathname === link.href ? 'text-primary-light' : ''
                }`}
              >
                {link.label}
              </Link>
            ))}
            <LanguageSwitcher />
            <Button size="sm" asChild>
              <Link href="/contact">{tc('freeConsultation')}</Link>
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-3">
            <LanguageSwitcher compact />
            <a
              href={`tel:${firmData.contact.phone}`}
              className="text-white hover:text-primary-light transition-colors"
              aria-label={tc('callUs')}
            >
              <Phone className="w-6 h-6" />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-primary-light transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`block text-white hover:text-primary-light transition-colors font-medium ${
                  pathname === link.href ? 'text-primary-light' : ''
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Button className="w-full" asChild>
              <Link href="/contact" onClick={() => setIsOpen(false)}>
                {tc('freeConsultation')}
              </Link>
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
}
