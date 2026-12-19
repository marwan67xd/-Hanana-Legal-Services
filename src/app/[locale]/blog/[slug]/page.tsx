import { blogPosts } from '@/lib/posts';
import { firmData } from '@/lib/data';
import Section from '@/components/ui/Section';
import Reveal from '@/components/ui/Reveal';
import FadeIn from '@/components/ui/FadeIn';
import { setRequestLocale } from 'next-intl/server';
import { ArrowLeft } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <>
      <Section className="bg-primary text-white pt-32 pb-16">
        <FadeIn className="max-w-3xl mx-auto">
          <Link
            href="/blog"
            className="inline-flex items-center text-primary-light hover:text-white mb-4 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Legal Insights
          </Link>
          <span className="inline-block text-xs font-semibold uppercase tracking-wide text-primary-light bg-white/10 px-3 py-1 rounded-full mb-4">
            {post.category}
          </span>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">{post.title}</h1>
          <p className="text-primary-light">
            {new Date(post.date).toLocaleDateString('en-GB', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}{' '}
            · {post.readTime} min read
          </p>
        </FadeIn>
      </Section>

      <Section>
        <Reveal className="max-w-3xl mx-auto">
          <div className="prose prose-lg max-w-none">
            {post.content.map((paragraph, i) => (
              <p key={i} className="text-gray-700 mb-6">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-12 bg-primary-light rounded-lg p-6 text-center">
            <h2 className="text-xl font-semibold text-primary-dark mb-2">
              Need legal advice on your situation?
            </h2>
            <p className="text-gray-600 mb-4">
              Contact {firmData.name} for a confidential consultation.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center px-6 py-3 bg-primary text-white rounded-md hover:bg-primary-dark transition-colors font-medium"
            >
              Book a Consultation
            </Link>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
