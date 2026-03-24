'use client';

import ServiceIntroBase from '@/components/services/shared/ServiceIntroBase';
import { getServicePageContent } from '@/data/services';

export default function MarketingIntro() {
  const content = getServicePageContent('marketing');
  return <ServiceIntroBase {...content.intro} />;
}
