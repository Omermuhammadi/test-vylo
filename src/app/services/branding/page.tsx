import type { Metadata } from 'next';
import BrandingHero from '@/components/services/branding/BrandingHero';
import BrandingIntro from '@/components/services/branding/BrandingIntro';
import StrategicWork from '@/components/services/branding/StrategicWork';
import BrandingFocus from '@/components/services/branding/BrandingFocus';
import LogoMarquee from '@/components/ui/LogoMarquee';
import { getServiceMeta } from '@/data/services';

export const metadata: Metadata = getServiceMeta('branding');

export default function BrandingPage() {
  return (
    <>
      <BrandingHero />
      <BrandingIntro />
      <StrategicWork />
      <LogoMarquee />
      <BrandingFocus />
    </>
  );
}
