import { firmData } from '@/lib/data';
import Hero from '@/components/Hero';
import ServiceCard from '@/components/ServiceCard';
import FAQ from '@/components/FAQ';
import Section from '@/components/ui/Section';
import Reveal from '@/components/ui/Reveal';
import FadeIn from '@/components/ui/FadeIn';
import AnimatedCounter from '@/components/AnimatedCounter';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import {
  Scale,
  Building2,
  ArrowRight,
  ShieldCheck,
  Globe,
  Languages,
  Clock,
  Phone,
} from 'lucide-react';
import * as Icons from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import Button from '@/components/ui/Button';

// Resolve a lucide icon by name from the data file (same pattern as ServiceCard)
function DataIcon({ name, className }: { name: string; className?: string }) {
  const Icon = (Icons as unknown as Record<string, LucideIcon>)[name] ?? Icons.Circle;
  return <Icon className={className} aria-hidden="true" />;
}

// Trust badges shown under the About section — generic, verifiable claims only
const trustBadges = [
  { icon: ShieldCheck, label: 'Experienced Thai Lawyers' },
  { icon: Globe, label: 'Foreign Client Specialists' },
  { icon: Languages, label: 'Arabic, English & Thai' },
  { icon: Clock, label: 'Bangkok Office' },
];

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('common');

  return (
    <>
      <Hero />

      {/* About Section */}
      <Section id="about" className="scroll-mt-24">
        <div className="grid md:grid-cols-2 gap-10 md:gap-12 items-center">
          <Reveal direction="left">
            <Image
              src="/images/about-brand.jpg"
              alt="Hanana Legal Services"
              width={768}
              height={765}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="w-full h-auto"
              priority
            />
          </Reveal>
          <Reveal direction="right">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-dark mb-6">
              Bangkok Attorney at Law
            </h2>
            <p className="text-lg text-foreground/80 mb-6">
              In Thailand, we provide you with professional services on complex legal and business issues
              through our expert lawyers in Bangkok.
            </p>
            <p className="text-muted mb-8">
              Whether you are a foreign investor looking to establish a business in Thailand, or an
              individual facing legal challenges, our Arabic- and English-speaking team is here to guide
              you through the complexities of Thai law.
            </p>
            <Button variant="outline" asChild>
              <Link href="/about">
                {t('learnMoreAboutUs')}
                <ArrowRight className="ms-2 w-4 h-4 rtl:rotate-180" />
              </Link>
            </Button>
          </Reveal>
        </div>

        {/* Trust badges */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-14">
          {trustBadges.map((badge, i) => (
            <Reveal key={badge.label} direction="none" delay={i * 0.08}>
              <div className="flex items-center gap-3 border-t-2 border-primary/30 bg-white/70 p-4 h-full">
                <badge.icon className="w-7 h-7 text-primary flex-shrink-0" aria-hidden="true" />
                <span className="text-sm font-medium text-foreground/80">{badge.label}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Featured Service - BOI & Company Registration (main service for foreign clients) */}
      <Section id="featured-service" className="bg-primary-light scroll-mt-24">
        <div className="max-w-4xl mx-auto text-center">
          <Reveal>
            <Building2 className="w-16 h-16 text-primary mx-auto mb-4" />
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-dark mb-6">
              Thailand BOI & Company Registration
            </h2>
            <p className="text-lg text-gray-700 mb-8">
              {firmData.services.find((s) => s.id === 'company-registration')?.description}
            </p>
            <Button size="lg" asChild>
              <Link href="/services/company-registration">
                {t('learnMore')}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </Reveal>
        </div>
      </Section>

      {/* Services Section */}
      <Section id="services" className="scroll-mt-24">
        <Reveal className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-dark mb-4">Our Services</h2>
          <p className="text-muted max-w-2xl mx-auto">
            Comprehensive legal solutions for individuals and businesses in Thailand
          </p>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {firmData.services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
        <div className="text-center mt-8">
          <Button variant="outline" asChild>
            <Link href="/services">
              {t('viewAllServices')}
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </div>
      </Section>

      {/* Business Setup Steps — "How to start a business in Thailand" */}
      <Section id="business-steps" className="bg-white scroll-mt-24">
        <Reveal className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-dark mb-4">
            How to Start a Business in Thailand
          </h2>
          <p className="text-muted max-w-2xl mx-auto">
            A step-by-step guide for foreign entrepreneurs
          </p>
        </Reveal>
        <div className="max-w-4xl mx-auto">
          {firmData.businessSteps.map((step, index) => (
            <Reveal
              key={step.step}
              direction={index % 2 === 0 ? 'left' : 'right'}
              delay={index * 0.1}
              className="flex gap-4 sm:gap-6 mb-6 sm:mb-8 last:mb-0"
            >
              {/* Step number + icon */}
              <div className="flex-shrink-0 w-11 h-11 sm:w-12 sm:h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-base sm:text-lg">
                {step.step}
              </div>
              <div className="flex-1 bg-primary-light rounded-lg p-4 sm:p-6 flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center flex-shrink-0">
                  <DataIcon name={step.icon} className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-primary-dark mb-1">{step.title}</h3>
                  <p className="text-sm sm:text-base text-gray-700">{step.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Full Services List */}
      <Section className="scroll-mt-24">
        <Reveal className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-dark mb-4">
            Full Legal Services
          </h2>
          <p className="text-muted">Starting from company registration to ongoing compliance</p>
        </Reveal>
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {firmData.fullServices.map((service, index) => (
              <Reveal
                key={index}
                direction="none"
                delay={index * 0.05}
                duration={0.3}
                className="flex items-center gap-3 bg-white p-4 rounded-lg shadow-sm"
              >
                <span className="w-9 h-9 rounded-lg bg-primary-light flex items-center justify-center flex-shrink-0">
                  <DataIcon name={service.icon} className="w-5 h-5 text-primary" />
                </span>
                <span className="text-gray-700 text-sm sm:text-base">{service.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Statistics — placeholder numbers, edit in src/lib/data.ts */}
      <Section className="bg-primary scroll-mt-24">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          <AnimatedCounter
            value={firmData.stats.yearsExperience}
            label="Years Experience"
            iconName="Clock"
          />
          <AnimatedCounter
            value={firmData.stats.clientsServed}
            label="Clients Served"
            iconName="Star"
          />
          <AnimatedCounter
            value={firmData.stats.casesWon}
            label="Cases Won %"
            suffix="%"
            iconName="CheckCircle2"
          />
          <AnimatedCounter
            value={firmData.stats.companiesRegistered}
            label="Companies Registered"
            iconName="Building2"
          />
        </div>
      </Section>

      {/* FAQ Section */}
      <Section id="faq" className="bg-white scroll-mt-24">
        <FAQ />
      </Section>

      {/* CTA Section */}
      <Section className="bg-primary-dark text-white text-center scroll-mt-24">
        <FadeIn>
          <Scale className="w-14 h-14 mx-auto mb-4 text-primary-light" />
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-lg text-white/75 mb-8 max-w-2xl mx-auto">
            Contact us today for a free consultation about your legal needs in Thailand
          </p>
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {[
              { icon: Phone, label: 'Free initial consultation' },
              { icon: ShieldCheck, label: 'Confidential advice' },
              { icon: Languages, label: 'Arabic & English-speaking team' },
            ].map((item) => (
              <span
                key={item.label}
                className="inline-flex items-center gap-2 px-4 py-2 border border-white/15 text-sm text-white/85"
              >
                <item.icon className="w-4 h-4 text-primary-light" aria-hidden="true" />
                {item.label}
              </span>
            ))}
          </div>
          <Button size="lg" className="bg-white text-primary hover:bg-gray-100" asChild>
            <Link href="/contact">
              {t('bookFreeConsultation')}
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </FadeIn>
      </Section>
    </>
  );
}
