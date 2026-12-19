import { firmData } from '@/lib/data';
import Section from '@/components/ui/Section';
import Reveal from '@/components/ui/Reveal';
import FadeIn from '@/components/ui/FadeIn';
import { setRequestLocale } from 'next-intl/server';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

// Pre-generate a page for each service (per locale, handled by the parent segment).
export function generateStaticParams() {
  return firmData.services.map((service) => ({ slug: service.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = firmData.services.find((s) => s.id === slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.description.slice(0, 160),
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const service = firmData.services.find((s) => s.id === slug);
  if (!service) notFound();

  return (
    <>
      {/* Page Header */}
      <Section className="bg-primary text-white pt-32 pb-16">
        <FadeIn className="text-center">
          <Link
            href="/services"
            className="inline-flex items-center text-primary-light hover:text-white mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Services
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{service.title}</h1>
        </FadeIn>
      </Section>

      {/* Service Content */}
      <Section>
        <div className="max-w-3xl mx-auto">
          <Reveal>
            <p className="text-lg text-gray-700 mb-8">{service.description}</p>

            {service.featured && (
              <div className="bg-primary-light rounded-lg p-6 mb-8">
                <h3 className="text-xl font-semibold text-primary-dark mb-4">
                  Why Choose This Service?
                </h3>
                <ul className="space-y-3">
                  {[
                    'Expert guidance on Foreign Business Law compliance',
                    'BOI promotion application support',
                    'Complete company registration process',
                    'Visa and work permit assistance for foreign staff',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="bg-white rounded-lg p-6 shadow-md">
              <h3 className="text-xl font-semibold text-primary-dark mb-4">
                Need Assistance?
              </h3>
              <p className="text-gray-600 mb-6">
                Contact us for a free consultation about this service
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center px-6 py-3 bg-primary text-white rounded-md hover:bg-primary-dark transition-colors font-medium"
              >
                Request Consultation
              </Link>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
