'use client';

import ServiceHeroBase from '@/components/services/shared/ServiceHeroBase';
import { getServicePageContent } from '@/data/services';

export default function BrandingHero() {
  const content = getServicePageContent('branding');
  return <ServiceHeroBase {...content.hero} />;
}
