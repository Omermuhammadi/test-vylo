'use client';

import ServiceAccordionBase from '@/components/services/shared/ServiceAccordionBase';
import { getServicePageContent } from '@/data/services';

export default function MarketingWork() {
  const content = getServicePageContent('marketing');
  return <ServiceAccordionBase {...content.work} />;
}
