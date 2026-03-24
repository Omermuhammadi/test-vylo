'use client';

import ServiceFocusBase from '@/components/services/shared/ServiceFocusBase';
import { getServicePageContent } from '@/data/services';

export default function WebDesignFocus() {
  const content = getServicePageContent('web-design');
  return <ServiceFocusBase {...content.focus} />;
}
