'use client';

import ServiceIntroBase from '@/components/services/shared/ServiceIntroBase';
import { getServicePageContent } from '@/data/services';

export default function WebflowIntro() {
  const content = getServicePageContent('webflow-development');
  return <ServiceIntroBase {...content.intro} />;
}
