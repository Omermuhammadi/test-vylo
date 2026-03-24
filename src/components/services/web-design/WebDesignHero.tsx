'use client';

import ServiceHeroBase from '@/components/services/shared/ServiceHeroBase';
import { getServicePageContent } from '@/data/services';

export default function WebDesignHero() {
  const content = getServicePageContent('web-design');
  return <ServiceHeroBase {...content.hero} />;
}
