'use client';

import ServiceHeroBase from '@/components/services/shared/ServiceHeroBase';
import { getServicePageContent } from '@/data/services';

export default function WebflowHero() {
  const content = getServicePageContent('webflow-development');
  return <ServiceHeroBase {...content.hero} />;
}
