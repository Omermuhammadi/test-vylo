import type { Metadata } from 'next';
import MarketingHero from '@/components/services/marketing/MarketingHero';
import MarketingIntro from '@/components/services/marketing/MarketingIntro';
import MarketingWork from '@/components/services/marketing/MarketingWork';
import MarketingFocus from '@/components/services/marketing/MarketingFocus';
import LogoMarquee from '@/components/ui/LogoMarquee';
import { getServiceMeta } from '@/data/services';

export const metadata: Metadata = getServiceMeta('marketing');

export default function MarketingPage() {
  return (
    <>
      <MarketingHero />
      <MarketingIntro />
      <MarketingWork />
      <LogoMarquee />
      <MarketingFocus />
    </>
  );
}
