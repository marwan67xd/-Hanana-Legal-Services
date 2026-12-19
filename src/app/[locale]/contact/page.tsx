import { firmData } from '@/lib/data';
import ContactForm from '@/components/ContactForm';
import Section from '@/components/ui/Section';
import Reveal from '@/components/ui/Reveal';
import FadeIn from '@/components/ui/FadeIn';
import { setRequestLocale } from 'next-intl/server';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default async function ContactPage({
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
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl text-primary-light max-w-2xl mx-auto">
            Get in touch for a free consultation
          </p>
        </FadeIn>
      </Section>

      {/* Contact Section */}
      <Section>
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Reveal direction="left">
            <ContactForm />
          </Reveal>

          {/* Contact Info */}
          <Reveal direction="right" className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-primary-dark mb-6">Contact Information</h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-primary-dark">Address</h3>
                    <p className="text-gray-600">{firmData.contact.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-primary-dark">Phone</h3>
                    <a
                      href={`tel:${firmData.contact.phone}`}
                      className="text-primary hover:text-primary-dark transition-colors"
                    >
                      {firmData.contact.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-primary-dark">Email</h3>
                    <a
                      href={`mailto:${firmData.contact.email}`}
                      className="text-primary hover:text-primary-dark transition-colors"
                    >
                      {firmData.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-primary-dark">Office Hours</h3>
                    <p className="text-gray-600">Monday - Friday: 9:00 AM - 5:00 PM</p>
                    <p className="text-gray-600">Saturday - Sunday: By Appointment</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Contact Buttons */}
            <div className="flex flex-wrap gap-4 md:hidden">
              <a
                href={`https://wa.me/${firmData.contact.whatsapp.replace(/\+/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
              >
                WhatsApp
              </a>
              <a
                href={`https://line.me/ti/p/${firmData.contact.line}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition-colors"
              >
                LINE
              </a>
            </div>

            {/* Google Maps embed */}
            <div>
              <h3 className="font-semibold text-primary-dark mb-4">Our Location</h3>
              <div className="rounded-lg overflow-hidden shadow-md">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3875.123456789!2d100.567890!3d13.765432!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x311d61d2c1a24aaf:0xc2b60c85c38e9164!2s9%2C+Soi+Rama9+(26)+(Thongphasit%2C+2+Rama+IX+Rd%2C+Huamark%2C+Bang+Kapi%2C+Bangkok+10240!5e0!3m2!1sen!2sth!4v1234567890"
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Google Maps - Hanana Legal Services, Bangkok"
                />
              </div>
              <a
                href={firmData.contact.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-4 text-primary hover:text-primary-dark font-medium"
              >
                Get Directions on Google Maps →
              </a>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
