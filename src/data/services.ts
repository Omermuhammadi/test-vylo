export type ServiceSlug = 'branding' | 'web-design' | 'webflow-development' | 'marketing';

export interface ServiceCard {
  slug: ServiceSlug;
  title: string;
  description: string;
  href: `/services/${ServiceSlug}`;
  image: string;
}

export interface ServiceAccordionItem {
  title: string;
  desc: string;
}

export interface ServiceFocusItem {
  title: string;
  desc: string;
}

export interface ServiceMeta {
  title: string;
  description: string;
}

export interface ServicePageContent {
  slug: ServiceSlug;
  meta: ServiceMeta;
  hero: {
    titleLines: string[];
    titleClamp?: string;
    description: string;
    eyebrow: string;
    introText: string;
    videoSrc: string;
    sideImageSrc: string;
    sideImageAlt: string;
  };
  intro: {
    headline: string;
    introText: string;
    leftBody: string;
    rightBody: string;
    imageSrc: string;
    imageAlt: string;
  };
  work: {
    sectionTitleLines: string[];
    items: ServiceAccordionItem[];
  };
  focus: {
    sectionTitleLines: string[];
    items: ServiceFocusItem[];
    imageSrc: string;
    imageAlt: string;
  };
}

export const serviceCards: ServiceCard[] = [
  {
    slug: 'branding',
    title: 'Brand Strategy',
    description:
      'Vylo builds brands with purpose and clarity combining branding strategy, visual identity, and storytelling to create real emotional connection, the highest source of engagement. Our process aligns your vision with your audience, delivering a brand that inspires, differentiates, and converts across every touchpoint.',
    href: '/services/branding',
    image: '/assets/images/6867e5af4ce59d080b9ebf42_branding-big.webp',
  },
  {
    slug: 'web-design',
    title: 'Web Design',
    description:
      "At Vylo, web design is where creativity meets functionality. We craft visually striking and emotionally engaging websites that capture your brand's essence. Our designs blend beauty with seamless navigation, enhanced by micro-interactions and animations. Every detail, from concept to pixel, aligns with your vision and business goals.",
    href: '/services/web-design',
    image: '/assets/images/66c3bb125095523f5ce87a2a_9.webp',
  },
  {
    slug: 'webflow-development',
    title: 'Web\nDevelopment',
    description:
      'Web development is at the heart of what we do. Using modern frameworks and cutting-edge tools, we create fully functional, customizable, responsive websites quickly, repurposing saved time to enhance user experiences. Our expertise includes API integrations and custom builds, delivering robust, scalable, and easy-to-manage sites.',
    href: '/services/webflow-development',
    image: '/assets/images/66c3bb13c9d1cdce681e0e73_10.webp',
  },
  {
    slug: 'marketing',
    title: 'Performance\nMarketing',
    description:
      'Vylo drives exponential growth through data-driven performance marketing. We dominate the algorithm across Instagram, Meta, TikTok, Google, and YouTube, architecting omni-channel campaigns that violently convert. Our methodology pairs scroll-stopping creative with surgical media buying to maximize your ROAS and capture total market share.',
    href: '/services/marketing',
    image: '/assets/images/66c3bb122fb3c4a2a89a21ed_1.webp',
  },
];

const servicePageContent: Record<ServiceSlug, ServicePageContent> = {
  branding: {
    slug: 'branding',
    meta: {
      title: 'Branding | Vylo Studio',
      description: 'Emotional-Driven Branding Strategy built for real engagement.',
    },
    hero: {
      titleLines: ['Branding'],
      description:
        'Vylo Studio builds brands with purpose and clarity, combining strategic positioning and striking visual identity to create a real emotional connection between your business and your audience.',
      eyebrow: 'Vylo Brand Strategy & Design /',
      introText:
        'At Vylo Studio, we forge digital identities that resonate. We build highly scalable brands that connect on a deeper level, drive real momentum, and make an impact that lasts.',
      videoSrc: '/assets/branding/dodge-video.webm',
      sideImageSrc: '/assets/services/branding/branding-hero.jpg',
      sideImageAlt: 'Brand strategy documents and identity planning on desk',
    },
    intro: {
      headline: 'Emotional-Driven Branding Strategy built for absolute engagement',
      introText:
        "We focus heavily on the relationship between your brand and your audience because that's where real momentum starts.",
      leftBody:
        'Our Vylo process dives into what makes your brand genuinely unique: your story, your values, your technical edge.',
      rightBody:
        'The real magic happens when we define the strategic connection between design and emotion, shaping exactly how your brand should show up, speak, and interact across every digital touchpoint.',
      imageSrc: '/assets/services/branding/branding-intro.jpg',
      imageAlt: 'Laptop showing brand personality and visual identity notes',
    },
    work: {
      sectionTitleLines: ['Strategic', 'Work'],
      items: [
        { title: 'Strategic Brand Profile', desc: "We create a living document capturing your brand's emotional DNA." },
        { title: 'Vision Alignment', desc: 'Aligning your internal vision with external market desires.' },
        { title: 'Teamwide Synchronization', desc: 'Ensuring every stakeholder marches to the same drumbeat.' },
        { title: 'Emotional Roadmap', desc: 'Mapping core emotional triggers across the customer lifecycle.' },
        { title: 'Storytelling Foundation', desc: 'Establishing core narratives to dominate your market presence.' },
        { title: 'Scalable Direction', desc: 'Creating flexible systems so your brand can dynamically grow.' },
      ],
    },
    focus: {
      sectionTitleLines: ['Branding', 'Focus'],
      items: [
        { title: 'Logo Design', desc: 'Logos built for versatility and instant recognition across any channel.' },
        { title: 'Art Direction', desc: 'Cohesive photography and illustration styles tailored to your message.' },
        { title: 'Identity Systems', desc: 'Complete design frameworks covering typography, spacing, and strict principles.' },
        { title: 'Brand Guidelines', desc: 'Everything your team needs to keep the brand relentlessly on point.' },
      ],
      imageSrc: '/assets/services/branding/branding-focus.jpg',
      imageAlt: 'Minimal branding worksheet and stationery set on clipboard',
    },
  },
  'web-design': {
    slug: 'web-design',
    meta: {
      title: 'Web Design | Vylo Studio',
      description: 'Visually stunning and high-performing websites built for maximum impact.',
    },
    hero: {
      titleLines: ['Web Design'],
      description:
        'We craft visually stunning, highly converting website designs engineered to elevate your brand presence and captivate your extreme target demographic.',
      eyebrow: 'Vylo UI/UX Design /',
      introText:
        'Websites that engage users build business. We architect digital platforms that connect deeply, drive monumental engagement, and convert visitors rapidly.',
      videoSrc: '/assets/branding/dodge-video.webm',
      sideImageSrc: '/assets/services/web-design/web-design-hero.jpg',
      sideImageAlt: 'Design studio desk with dual monitors and web layout tools',
    },
    intro: {
      headline: 'Performant UI/UX Architecture engineered for conversion',
      introText:
        "We focus on the frictionless journey between your brand and your user because that's where loyalty starts.",
      leftBody:
        'Our Vylo design process dives into user psychology: how they think, what they click, and where they convert.',
      rightBody:
        'We seamlessly translate strategy into stunning interfaces, shaping exactly how your platform should navigate, respond, and interact with every single pixel.',
      imageSrc: '/assets/services/web-design/web-design-intro.jpg',
      imageAlt: 'Hand-drawn UX wireframe and user flow planning on paper',
    },
    work: {
      sectionTitleLines: ['Design', 'Process'],
      items: [
        { title: 'UI/UX Research', desc: 'Deep diving into competitor analysis and core user personas.' },
        { title: 'Wireframing & Flow', desc: 'Mapping the absolute fastest route to user conversion.' },
        { title: 'Interactive Prototyping', desc: 'Building high-fidelity clickable models to test the digital waters.' },
        { title: 'Responsive Architecture', desc: 'Guaranteeing flawless execution on massive monitors down to mobile.' },
        { title: 'Usability Testing', desc: 'Refining every interaction based on raw empirical testing data.' },
        { title: 'Developer Handoff', desc: 'Providing clean, organized design files ready for engineering.' },
      ],
    },
    focus: {
      sectionTitleLines: ['Design', 'Focus'],
      items: [
        { title: 'User Interfaces', desc: 'Breathtaking layouts leveraging modern graphical techniques.' },
        { title: 'Experience Architecture', desc: 'Logical flow structuring to maximize the time spent on site.' },
        { title: 'Micro-Interactions', desc: 'Subtle animations that delight users and reward interactions.' },
        { title: 'Design Systems', desc: 'Reusable component libraries for rapid future scaling.' },
      ],
      imageSrc: '/assets/services/web-design/web-design-focus.jpg',
      imageAlt: 'Multi-screen web interface setup with desktop and mobile views',
    },
  },
  'webflow-development': {
    slug: 'webflow-development',
    meta: {
      title: 'Webflow Development | Vylo Studio',
      description: 'Enterprise-grade Webflow solutions engineered for scale and speed.',
    },
    hero: {
      titleLines: ['Webflow', 'Development'],
      description:
        'Enterprise-grade Webflow development engineered for flawless performance, extreme scalability, and absolutely unmatched CMS power.',
      eyebrow: 'Vylo Webflow Engineering /',
      introText:
        'Bringing world-class designs to life with pixel-perfect Webflow engineering. We develop platforms that are incredibly fast, ridiculously easy to manage, and fully optimized for explosive SEO growth.',
      videoSrc: '/assets/branding/dodge-video.webm',
      sideImageSrc: '/assets/services/webflow-development/webflow-development-hero.jpg',
      sideImageAlt: 'Laptop with source code on screen for web development',
    },
    intro: {
      headline: 'High-Performance Webflow Engineering built for scale',
      introText:
        "We focus on pushing the absolute limits of the Webflow platform because that's what separates good from elite.",
      leftBody:
        'Our Vylo engineering process locks standard Webflow structures into highly advanced, custom-coded architectures.',
      rightBody:
        'The real magic happens when we inject custom JavaScript, GSAP animations, and robust API integrations directly into Webflow, creating a hybrid powerhouse platform.',
      imageSrc: '/assets/services/webflow-development/webflow-development-intro.jpg',
      imageAlt: 'Developer working at dual-monitor setup on website codebase',
    },
    work: {
      sectionTitleLines: ['Webflow', 'Systems'],
      items: [
        { title: 'CMS Architecture', desc: 'Building impossibly scalable backend data structures.' },
        { title: 'Custom Code Integration', desc: "Injecting specialized JS/CSS to break Webflow's native limits." },
        { title: 'GSAP & WebGL Animations', desc: 'Implementing buttery-smooth scroll triggers and 3D interactions.' },
        { title: 'API Integrations', desc: 'Connecting Webflow to your critical external enterprise tools.' },
        { title: 'E-commerce Solutions', desc: 'Building completely custom, high-converting digital storefronts.' },
        { title: 'Performance Budgeting', desc: 'Auditing every asset to guarantee 99+ Lighthouse scores.' },
      ],
    },
    focus: {
      sectionTitleLines: ['Webflow', 'Focus'],
      items: [
        { title: 'Enterprise Builds', desc: 'Massive scale capabilities for heavily trafficked corporate sites.' },
        { title: 'Complex Animations', desc: 'Award-winning motion design seamlessly integrated.' },
        { title: 'Headless CMS', desc: 'Decoupling the frontend to unlock severe content flexibility.' },
        { title: 'Platform Migration', desc: 'Flawlessly porting legacy WordPress sites into modern Webflow.' },
      ],
      imageSrc: '/assets/services/webflow-development/webflow-development-focus.jpg',
      imageAlt: 'Engineering team collaborating around large software dashboards',
    },
  },
  marketing: {
    slug: 'marketing',
    meta: {
      title: 'Performance Marketing | Vylo Studio',
      description: 'Data-driven performance marketing strategies across Meta, Google, TikTok, and YouTube.',
    },
    hero: {
      titleLines: ['Performance', 'Marketing'],
      titleClamp: 'clamp(4rem,8vw,12rem)',
      description:
        'Data-driven campaigns across Meta, Google, TikTok, and YouTube designed to maximize ROAS and scale your market share.',
      eyebrow: 'Vylo Performance Marketing /',
      introText:
        'Marketing is a science of scale. We architect high-converting advertising campaigns using surgical data targeting, aggressive creative testing, and relentless optimization.',
      videoSrc: '/assets/branding/dodge-video.webm',
      sideImageSrc: '/assets/services/marketing/marketing-hero.jpg',
      sideImageAlt: 'Team reviewing campaign charts and digital marketing reports',
    },
    intro: {
      headline: 'Dominating the Algorithm built for aggressive scale',
      introText:
        "We focus on defying the standard rules of media buying because that's where true exponential momentum begins.",
      leftBody:
        'Our Vylo performance methodology explores the extreme edge of consumer psychology: pattern-interrupt tracking, rapid split-testing, and dynamic scaling.',
      rightBody:
        'We transform standard ad accounts into aggressive growth engines, bending the algorithm with data science to capture total market share and secure maximum ROAS.',
      imageSrc: '/assets/services/marketing/marketing-intro.jpg',
      imageAlt: 'Analyst reviewing chart performance on laptop dashboard',
    },
    work: {
      sectionTitleLines: ['Growth', 'Strategies'],
      items: [
        { title: 'Meta & Facebook Ads', desc: 'Dominating the feed with aggressive direct-response creatives to capture high-intent buyers.' },
        { title: 'Google PPC & Shopping', desc: 'Surgical search-intent capture, converting active searchers into immediate revenue.' },
        { title: 'TikTok & UGC Scaling', desc: 'Engineering native, hyper-viral creator content that sells without feeling like an ad.' },
        { title: 'YouTube Pre-Roll', desc: 'Building highly targeted video funnels that interrupt viewing patterns and force clicks.' },
        { title: 'Dynamic Retargeting', desc: 'Relentlessly stalking your highest-intent abandoned carts until they purchase.' },
        { title: 'Data Science & Tracking', desc: 'Implementing server-side CAPI architectures to guarantee pinpoint attribution.' },
      ],
    },
    focus: {
      sectionTitleLines: ['Channel', 'Focus'],
      items: [
        { title: 'A/B Creative Testing', desc: 'Methodical split-testing of hooks, copy, and visuals to mathematically isolate top-performers.' },
        { title: 'Lead Funnel Architecture', desc: 'Mapping seamless user journeys from cold click to high-LTV customer without friction.' },
        { title: 'Omni-Channel Sync', desc: 'Deploying identical brand-narratives simultaneously across Meta, Google, and TikTok.' },
        { title: 'Attribution Modeling', desc: 'Tracing exact ROI on every ad dollar spent through rigorous data science pipelines.' },
      ],
      imageSrc: '/assets/services/marketing/marketing-focus.jpg',
      imageAlt: 'Digital marketing team collaborating with laptops and analytics sheets',
    },
  },
};

export function getServicePageContent(slug: ServiceSlug): ServicePageContent {
  return servicePageContent[slug];
}

export function getServiceMeta(slug: ServiceSlug): ServiceMeta {
  return servicePageContent[slug].meta;
}
