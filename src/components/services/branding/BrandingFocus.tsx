'use client';

import ServiceFocusBase from '@/components/services/shared/ServiceFocusBase';
import { getServicePageContent } from '@/data/services';

export default function BrandingFocus() {
  const content = getServicePageContent('branding');
  return <ServiceFocusBase {...content.focus} />;
}
