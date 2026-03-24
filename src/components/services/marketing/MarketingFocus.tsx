'use client';

import ServiceFocusBase from '@/components/services/shared/ServiceFocusBase';
import { getServicePageContent } from '@/data/services';

export default function MarketingFocus() {
  const content = getServicePageContent('marketing');
  return <ServiceFocusBase {...content.focus} />;
}
