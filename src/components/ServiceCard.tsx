'use client';

import { motion } from 'framer-motion';
import { Link } from '@/i18n/navigation';
import { ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';
import * as Icons from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface ServiceCardProps {
  service: {
    id: string;
    title: string;
    description: string;
    icon: string;
    featured?: boolean;
  };
  index: number;
}

export default function ServiceCard({ service, index }: ServiceCardProps) {
  const t = useTranslations('common');
  // Dynamically get the icon component
  const Icon = (Icons as unknown as Record<string, LucideIcon>)[service.icon] ?? Icons.Scale;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className={cn(
        'bg-white/80 border border-primary/10 overflow-hidden transition-all duration-300 hover:border-primary/30',
        service.featured && 'border-primary/40 bg-white'
      )}
    >
      <div className="p-6">
        <div
          className={cn(
            'w-11 h-11 flex items-center justify-center mb-4',
            service.featured ? 'bg-primary' : 'bg-surface'
          )}
        >
          <Icon className={cn('w-5 h-5', service.featured ? 'text-white' : 'text-primary')} />
        </div>
        <h3 className="font-display text-xl font-semibold text-primary-dark mb-2">{service.title}</h3>
        <p className="text-muted mb-4 line-clamp-3">{service.description}</p>
        <Link
          href={`/services/${service.id}`}
          className="inline-flex items-center text-primary hover:text-primary-dark font-medium transition-colors"
        >
          {t('learnMore')}
          <ArrowRight className="ms-1 w-4 h-4 rtl:rotate-180" />
        </Link>
      </div>
    </motion.div>
  );
}
