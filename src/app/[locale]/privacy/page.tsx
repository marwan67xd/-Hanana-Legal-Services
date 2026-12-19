import Section from '@/components/ui/Section';
import Reveal from '@/components/ui/Reveal';
import FadeIn from '@/components/ui/FadeIn';
import { setRequestLocale } from 'next-intl/server';
import { firmData } from '@/lib/data';

export default async function PrivacyPage({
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
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-xl text-primary-light max-w-2xl mx-auto">
            Your privacy is important to us
          </p>
        </FadeIn>
      </Section>

      {/* Privacy Content */}
      <Section>
        <div className="max-w-3xl mx-auto">
          <Reveal className="prose prose-lg max-w-none">
            <p className="text-sm text-gray-500 mb-8">Last updated: {new Date().toLocaleDateString()}</p>

            <h2 className="text-2xl font-bold text-primary-dark mb-4">1. Introduction</h2>
            <p className="text-gray-700 mb-6">
              {firmData.name} (&apos;we&apos;, &apos;our&apos;, or &apos;us&apos;) is committed to protecting your personal data and
              privacy. This Privacy Policy explains how we collect, use, and protect your personal
              information in accordance with Thailand&apos;s Personal Data Protection Act (PDPA) B.E. 2562 (2019).
            </p>

            <h2 className="text-2xl font-bold text-primary-dark mb-4">2. Information We Collect</h2>
            <p className="text-gray-700 mb-4">We may collect the following types of personal information:</p>
            <ul className="list-disc pl-6 text-gray-700 mb-6 space-y-2">
              <li>Contact information: name, email address, phone number</li>
              <li>Communication preferences: WhatsApp, LINE, email</li>
              <li>Service inquiries: type of legal service needed</li>
              <li>Message content: details of your legal matter</li>
            </ul>

            <h2 className="text-2xl font-bold text-primary-dark mb-4">3. How We Use Your Information</h2>
            <p className="text-gray-700 mb-4">We use your personal information for the following purposes:</p>
            <ul className="list-disc pl-6 text-gray-700 mb-6 space-y-2">
              <li>To respond to your inquiries and provide legal consultation</li>
              <li>To schedule appointments and communicate about our services</li>
              <li>To improve our website and services</li>
              <li>To comply with legal obligations</li>
            </ul>

            <h2 className="text-2xl font-bold text-primary-dark mb-4">4. Data Sharing</h2>
            <p className="text-gray-700 mb-6">
              We do not sell, trade, or rent your personal information to third parties. We may only share
              your information with:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-6 space-y-2">
              <li>Service providers who assist in operating our website (e.g., email services)</li>
              <li>Legal authorities when required by law</li>
              <li>With your explicit consent</li>
            </ul>

            <h2 className="text-2xl font-bold text-primary-dark mb-4">5. Data Security</h2>
            <p className="text-gray-700 mb-6">
              We implement appropriate technical and organizational measures to protect your personal data
              against unauthorized access, alteration, disclosure, or destruction. However, no method of
              transmission over the internet is 100% secure.
            </p>

            <h2 className="text-2xl font-bold text-primary-dark mb-4">6. Your Rights Under PDPA</h2>
            <p className="text-gray-700 mb-4">Under Thailand&apos;s PDPA, you have the right to:</p>
            <ul className="list-disc pl-6 text-gray-700 mb-6 space-y-2">
              <li>Access your personal data</li>
              <li>Request correction of inaccurate data</li>
              <li>Request deletion of your data</li>
              <li>Object to or restrict processing of your data</li>
              <li>Withdraw consent at any time</li>
            </ul>
            <p className="text-gray-700 mb-6">
              To exercise these rights, please contact us at {firmData.contact.email}
            </p>

            <h2 className="text-2xl font-bold text-primary-dark mb-4">7. Cookies</h2>
            <p className="text-gray-700 mb-6">
              We use cookies to improve your browsing experience and analyze website traffic. You can
              configure your browser to refuse cookies, but this may affect website functionality.
            </p>

            <h2 className="text-2xl font-bold text-primary-dark mb-4">8. Contact Us</h2>
            <p className="text-gray-700 mb-6">
              If you have questions about this Privacy Policy or our data practices, please contact us:
            </p>
            <div className="bg-primary-light p-6 rounded-lg">
              <p className="text-gray-700">
                <strong>Email:</strong> {firmData.contact.email}
              </p>
              <p className="text-gray-700">
                <strong>Phone:</strong> {firmData.contact.phoneDisplay}
              </p>
              <p className="text-gray-700">
                <strong>Address:</strong> {firmData.contact.address}
              </p>
            </div>

            <h2 className="text-2xl font-bold text-primary-dark mb-4 mt-8">9. Changes to This Policy</h2>
            <p className="text-gray-700 mb-6">
              We may update this Privacy Policy from time to time. We will notify you of any changes by
              posting the new policy on this page.
            </p>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
