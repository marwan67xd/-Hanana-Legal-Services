import { firmData } from '@/lib/data';
import Section from '@/components/ui/Section';
import Reveal from '@/components/ui/Reveal';
import FadeIn from '@/components/ui/FadeIn';
import { setRequestLocale } from 'next-intl/server';
import { Shield, Users, Globe, Scale } from 'lucide-react';
import Image from 'next/image';

export default async function AboutPage({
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
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Us</h1>
          <p className="text-xl text-primary-light max-w-2xl mx-auto">
            Trusted legal expertise in Bangkok, Thailand
          </p>
        </FadeIn>
      </Section>

      {/* About Content */}
      <Section>
        <div className="grid md:grid-cols-2 gap-10 md:gap-12 items-center">
          <Reveal direction="left">
            {/* Mobile: single large image. Desktop: two images side-by-side */}
            <div className="hidden md:grid grid-cols-2 gap-4">
              <Image
                src="/images/main-1.jpg"
                alt="Hanana Legal Services - Bangkok office"
                width={0}
                height={0}
                sizes="50vw"
                className="rounded-lg shadow-xl w-full h-auto"
              />
              <Image
                src="/images/main-2.jpg"
                alt="Hanana Legal Services - legal consultation"
                width={0}
                height={0}
                sizes="50vw"
                className="rounded-lg shadow-xl w-full h-auto"
              />
            </div>
            <Image
              src="/images/about-image.png"
              alt="Hanana Legal Services Team"
              width={0}
              height={0}
              sizes="100vw"
              className="md:hidden rounded-lg shadow-xl w-full h-auto"
            />
          </Reveal>
          <Reveal direction="right">
            <h2 className="text-3xl font-bold text-primary-dark mb-6">
              Bangkok Attorney at Law
            </h2>
            <p className="text-lg text-gray-700 mb-6">
              In Thailand, we provide you with professional services on complex legal and business issues
              through our expert lawyers in Bangkok.
            </p>
            <p className="text-gray-600 mb-6">
              Our firm specializes in assisting foreign clients and business owners who want to establish or
              operate businesses in Thailand. We understand the unique challenges faced by international
              clients and provide tailored solutions to navigate Thai legal requirements.
            </p>
            <h3 className="text-xl font-semibold text-primary-dark mb-4">Why Choose Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Shield className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <span>Experienced legal professionals with deep knowledge of Thai law</span>
              </li>
              <li className="flex items-start gap-3">
                <Users className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <span>Arabic, English &amp; Thai-speaking team for clear communication</span>
              </li>
              <li className="flex items-start gap-3">
                <Globe className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <span>Specialized expertise in foreign business and immigration matters</span>
              </li>
              <li className="flex items-start gap-3">
                <Scale className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                <span>Client-centered approach with transparent pricing</span>
              </li>
            </ul>
          </Reveal>
        </div>
      </Section>

      {/* Team Section - Placeholder: edit names/photos in src/lib/data.ts */}
      <Section className="bg-white">
        <Reveal className="text-center mb-12">
          <h2 className="text-3xl font-bold text-primary-dark mb-4">Our Team</h2>
          <p className="text-gray-600">Meet our experienced legal professionals</p>
        </Reveal>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {firmData.team.map((member) => (
            <Reveal key={member.id} className="bg-primary-light rounded-lg p-6 text-center">
              <Image
                src={member.image}
                alt={member.name}
                width={128}
                height={128}
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover bg-white"
              />
              <h3 className="text-xl font-semibold text-primary-dark mb-1">{member.name}</h3>
              <p className="text-primary mb-2">{member.role}</p>
              <p className="text-sm text-gray-600">{member.specialization}</p>
              <p className="text-sm text-gray-500 mt-2">{member.experience}</p>
            </Reveal>
          ))}
        </div>
        <p className="text-center text-sm text-gray-500 mt-8 italic">
          * Team member information - please update with real profiles
        </p>
      </Section>

      {/* Testimonials - Placeholder: edit in src/lib/data.ts */}
      <Section>
        <Reveal className="text-center mb-12">
          <h2 className="text-3xl font-bold text-primary-dark mb-4">What Our Clients Say</h2>
          <p className="text-gray-600">Trusted by businesses and individuals across Thailand</p>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-8">
          {firmData.testimonials.map((testimonial) => (
            <Reveal key={testimonial.id} className="bg-white rounded-lg p-6 shadow-md">
              <p className="text-gray-700 mb-4 italic">&quot;{testimonial.text}&quot;</p>
              <div>
                <p className="font-semibold text-primary-dark">{testimonial.name}</p>
                <p className="text-sm text-gray-600">{testimonial.company}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="text-center text-sm text-gray-500 mt-8 italic">
          * Testimonials - please update with real client reviews
        </p>
      </Section>
    </>
  );
}
