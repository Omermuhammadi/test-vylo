'use client';

import ServiceFocusBase from '@/components/services/shared/ServiceFocusBase';
import { getServicePageContent } from '@/data/services';

export default function WebflowFocus() {
  const content = getServicePageContent('webflow-development');
  return <ServiceFocusBase {...content.focus} />;
}
