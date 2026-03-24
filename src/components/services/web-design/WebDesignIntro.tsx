'use client';

import ServiceIntroBase from '@/components/services/shared/ServiceIntroBase';
import { getServicePageContent } from '@/data/services';

export default function WebDesignIntro() {
  const content = getServicePageContent('web-design');
  return <ServiceIntroBase {...content.intro} />;
}
