import { blogPosts, postCategories } from '@/lib/posts';
import Section from '@/components/ui/Section';
import FadeIn from '@/components/ui/FadeIn';
import BlogGrid from '@/components/BlogGrid';
import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Legal Insights',
  description:
    'Articles and general information about doing business in Thailand, visas, work permits, and Thai company law.',
};

export default async function BlogPage({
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
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Legal Insights</h1>
          <p className="text-xl text-primary-light max-w-2xl mx-auto">
            Practical articles about doing business and living in Thailand
          </p>
        </FadeIn>
      </Section>

      <Section>
        <BlogGrid posts={blogPosts} categories={postCategories} />
        <p className="text-center text-sm text-gray-500 mt-10 italic">
          * Articles are general information only and do not constitute legal advice.
        </p>
      </Section>
    </>
  );
}
