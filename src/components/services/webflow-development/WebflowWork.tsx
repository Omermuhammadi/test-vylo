'use client';

import ServiceAccordionBase from '@/components/services/shared/ServiceAccordionBase';
import { getServicePageContent } from '@/data/services';

export default function WebflowWork() {
  const content = getServicePageContent('webflow-development');
  return <ServiceAccordionBase {...content.work} />;
}
