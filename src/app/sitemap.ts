import { MetadataRoute } from 'next';
import { firmData } from '@/lib/data';
import { blogPosts } from '@/lib/posts';
import { routing } from '@/i18n/routing';

// Sitemap includes every locale prefix (e.g. /en/services, /th/services).
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = `https://${firmData.contact.website}`;

  const paths = [
    { path: '', priority: 1, changeFrequency: 'weekly' as const },
    { path: '/about', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/services', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/blog', priority: 0.7, changeFrequency: 'weekly' as const },
    { path: '/contact', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/privacy', priority: 0.3, changeFrequency: 'yearly' as const },
    // Dynamic service detail pages
    ...firmData.services.map((s) => ({
      path: `/services/${s.id}`,
      priority: 0.7,
      changeFrequency: 'monthly' as const,
    })),
    // Blog posts
    ...blogPosts.map((p) => ({
      path: `/blog/${p.slug}`,
      priority: 0.6,
      changeFrequency: 'monthly' as const,
    })),
  ];

  const entries: MetadataRoute.Sitemap = [];
  for (const locale of routing.locales) {
    for (const route of paths) {
      entries.push({
        url: `${baseUrl}/${locale}${route.path}`,
        lastModified: new Date(),
        changeFrequency: route.changeFrequency,
        priority: route.priority,
        alternates: {
          languages: Object.fromEntries(
            routing.locales.map((l) => [l, `${baseUrl}/${l}${route.path}`])
          ),
        },
      });
    }
  }
  return entries;
}
