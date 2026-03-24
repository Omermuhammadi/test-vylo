import type { Metadata } from 'next';
import WebDesignHero from '@/components/services/web-design/WebDesignHero';
import WebDesignIntro from '@/components/services/web-design/WebDesignIntro';
import WebDesignWork from '@/components/services/web-design/WebDesignWork';
import WebDesignFocus from '@/components/services/web-design/WebDesignFocus';
import LogoMarquee from '@/components/ui/LogoMarquee';
import { getServiceMeta } from '@/data/services';

export const metadata: Metadata = getServiceMeta('web-design');

export default function WebDesignPage() {
  return (
    <>
      <WebDesignHero />
      <WebDesignIntro />
      <WebDesignWork />
      <LogoMarquee />
      <WebDesignFocus />
    </>
  );
}
