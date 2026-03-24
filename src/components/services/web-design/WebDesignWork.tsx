'use client';

import ServiceAccordionBase from '@/components/services/shared/ServiceAccordionBase';
import { getServicePageContent } from '@/data/services';

export default function WebDesignWork() {
  const content = getServicePageContent('web-design');
  return <ServiceAccordionBase {...content.work} />;
}
