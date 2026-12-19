'use client';

import { useState } from 'react';
import { Link } from '@/i18n/navigation';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { BlogPost, PostCategory } from '@/lib/posts';

// Client component: category filter tabs + post cards.
// Posts are passed in as plain data from the Server Component page.
export default function BlogGrid({
  posts,
  categories,
}: {
  posts: BlogPost[];
  categories: readonly PostCategory[];
}) {
  const [active, setActive] = useState<PostCategory | 'All'>('All');

  const filtered = active === 'All' ? posts : posts.filter((p) => p.category === active);

  return (
    <>
      {/* Category filter */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {(['All', ...categories] as const).map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={cn(
              'px-4 py-2 rounded-full text-sm font-medium transition-colors',
              active === cat
                ? 'bg-primary text-white'
                : 'bg-primary-light text-primary-dark hover:bg-secondary hover:text-white'
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Post cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((post) => (
          <article
            key={post.slug}
            className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col hover:shadow-lg transition-shadow"
          >
            <div className="p-6 flex flex-col flex-1">
              <span className="inline-block self-start text-xs font-semibold uppercase tracking-wide text-primary bg-primary-light px-3 py-1 rounded-full mb-3">
                {post.category}
              </span>
              <h2 className="text-xl font-semibold text-primary-dark mb-2">{post.title}</h2>
              <p className="text-gray-600 text-sm mb-4 flex-1">{post.excerpt}</p>
              <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                <time dateTime={post.date}>
                  {new Date(post.date).toLocaleDateString('en-GB', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </time>
                <span>{post.readTime} min read</span>
              </div>
              <Link
                href={`/blog/${post.slug}`}
                className="inline-flex items-center text-primary hover:text-primary-dark font-medium transition-colors"
              >
                Read article
                <ArrowRight className="ml-1 w-4 h-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
