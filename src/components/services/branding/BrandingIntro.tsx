'use client';

import ServiceIntroBase from '@/components/services/shared/ServiceIntroBase';
import { getServicePageContent } from '@/data/services';

export default function BrandingIntro() {
  const content = getServicePageContent('branding');
  return <ServiceIntroBase {...content.intro} />;
}
