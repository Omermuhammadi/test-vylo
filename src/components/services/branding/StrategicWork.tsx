'use client';

import ServiceAccordionBase from '@/components/services/shared/ServiceAccordionBase';
import { getServicePageContent } from '@/data/services';

export default function StrategicWork() {
  const content = getServicePageContent('branding');
  return <ServiceAccordionBase {...content.work} />;
}
