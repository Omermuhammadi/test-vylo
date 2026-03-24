import type { Metadata } from 'next';
import WebflowHero from '@/components/services/webflow-development/WebflowHero';
import WebflowIntro from '@/components/services/webflow-development/WebflowIntro';
import WebflowWork from '@/components/services/webflow-development/WebflowWork';
import WebflowFocus from '@/components/services/webflow-development/WebflowFocus';
import LogoMarquee from '@/components/ui/LogoMarquee';
import { getServiceMeta } from '@/data/services';

export const metadata: Metadata = getServiceMeta('webflow-development');

export default function WebflowPage() {
  return (
    <>
      <WebflowHero />
      <WebflowIntro />
      <WebflowWork />
      <LogoMarquee />
      <WebflowFocus />
    </>
  );
}
