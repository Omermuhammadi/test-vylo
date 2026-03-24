'use client';

import ServiceHeroBase from '@/components/services/shared/ServiceHeroBase';
import { getServicePageContent } from '@/data/services';

export default function MarketingHero() {
  const content = getServicePageContent('marketing');
  return <ServiceHeroBase {...content.hero} />;
}
