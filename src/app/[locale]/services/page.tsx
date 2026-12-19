import { firmData } from '@/lib/data';
import ServiceCard from '@/components/ServiceCard';
import Section from '@/components/ui/Section';
import Reveal from '@/components/ui/Reveal';
import FadeIn from '@/components/ui/FadeIn';
import { setRequestLocale } from 'next-intl/server';
import * as Icons from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

// Resolve a lucide icon by name from the data file
function DataIcon({ name, className }: { name: string; className?: string }) {
  const Icon = (Icons as unknown as Record<string, LucideIcon>)[name] ?? Icons.Circle;
  return <Icon className={className} aria-hidden="true" />;
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      {/* Page Header */}
      <Section className="bg-primary text-white pt-32 pb-16">
        <FadeIn className="text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h1>
          <p className="text-xl text-primary-light max-w-2xl mx-auto">
            Comprehensive legal solutions for individuals and businesses in Thailand
          </p>
        </FadeIn>
      </Section>

      {/* Services Grid */}
      <Section>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {firmData.services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </Section>

      {/* Full Services List */}
      <Section className="bg-white">
        <Reveal className="text-center mb-12">
          <h2 className="text-3xl font-bold text-primary-dark mb-4">
            Complete Legal Services
          </h2>
          <p className="text-gray-600">From company registration to ongoing compliance</p>
        </Reveal>
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {firmData.fullServices.map((service, index) => (
              <Reveal
                key={index}
                direction="none"
                delay={index * 0.05}
                duration={0.3}
                className="flex items-center gap-3 bg-primary-light p-4 rounded-lg"
              >
                <span className="w-9 h-9 rounded-lg bg-white flex items-center justify-center flex-shrink-0">
                  <DataIcon name={service.icon} className="w-5 h-5 text-primary" />
                </span>
                <span className="text-gray-700 text-sm sm:text-base">{service.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
