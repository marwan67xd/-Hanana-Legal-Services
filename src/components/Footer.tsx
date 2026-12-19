import { getTranslations } from 'next-intl/server';
import Image from 'next/image';
import { Mail, Phone, MapPin } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { firmData } from '@/lib/data';

export default async function Footer() {
  const t = await getTranslations('footer');
  const tn = await getTranslations('nav');
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { href: '/', label: tn('home') },
    { href: '/about', label: tn('about') },
    { href: '/services', label: tn('services') },
    { href: '/blog', label: tn('blog') },
    { href: '/contact', label: tn('contact') },
    { href: '/privacy', label: tn('privacy') },
  ];

  return (
    <footer className="bg-primary-dark text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <Image
              src="/images/logo.png"
              alt={firmData.name}
              width={0}
              height={0}
              sizes="80px"
              className="h-12 w-auto mb-4"
            />
            <p className="text-primary-light mb-4">{firmData.tagline}</p>
            <p className="text-sm text-gray-300">
              Professional legal services in Bangkok, Thailand
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{t('quickLinks')}</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-primary-light hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{t('contactUs')}</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 mt-1 flex-shrink-0 text-primary-light" />
                <span className="text-sm">{firmData.contact.address}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 flex-shrink-0 text-primary-light" />
                <a
                  href={`tel:${firmData.contact.phone}`}
                  className="text-sm hover:text-primary-light transition-colors"
                >
                  {firmData.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 flex-shrink-0 text-primary-light" />
                <a
                  href={`mailto:${firmData.contact.email}`}
                  className="text-sm hover:text-primary-light transition-colors"
                >
                  {firmData.contact.email}
                </a>
              </li>
            </ul>

            {/* Social Media (brand icons inlined — lucide-react dropped them) */}
            <div className="flex space-x-4 mt-4">
              <a
                href={`https://facebook.com/${firmData.contact.facebook}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-light hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z" />
                </svg>
              </a>
              <a
                href={`https://instagram.com/${firmData.contact.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-light hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16ZM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95C23.73 2.7 21.31.27 16.95.07 15.67.01 15.26 0 12 0Zm0 5.84A6.16 6.16 0 1 0 18.16 12 6.16 6.16 0 0 0 12 5.84Zm0 10.15A4 4 0 1 1 16 12a4 4 0 0 1-4 4Zm6.41-11.85a1.44 1.44 0 1 0 1.44 1.44 1.44 1.44 0 0 0-1.44-1.44Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Legal Disclaimer — required for Thai lawyer advertising compliance */}
        <div className="border-t border-primary-light mt-8 pt-8">
          <p className="text-xs text-gray-400 mb-4">{t('disclaimer')}</p>
          <p className="text-sm text-gray-400">
            &copy; {currentYear} {firmData.name}. {t('rightsReserved')}
          </p>
        </div>
      </div>
    </footer>
  );
}
