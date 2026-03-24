export interface ProjectData {
  slug: string;
  title: string;
  tags: string[];
  tagline: string;
  gradient: string;
  thumbnailImage: string;
  heroImage: string;
  galleryImages: [string, string, string];
  overview: string;
  challenge: string;
  approach: string;
  results: string;
}

export const projects: ProjectData[] = [
  {
    slug: "bloom-and-grow",
    title: "Bloom & Grow",
    tags: ["strategy", "web design", "seo", "analytics"],
    tagline: "Helping a local farm grow steady online demand",
    gradient: "linear-gradient(135deg, #1A1A2E 0%, #2A2A4A 40%, #3B4BF9 100%)",
    thumbnailImage: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1400&q=80",
    heroImage: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=2000&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1459666644539-a9755287d6b0?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1492496913980-501348b61469?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1495107334309-fcf20504a5ab?auto=format&fit=crop&w=1400&q=80",
    ],
    overview:
      "Bloom & Grow is a heritage organic farm that had been serving the local community for decades. They needed to reach urban customers who were willing to pay a premium for sustainable, farm-fresh produce — but their digital presence was nonexistent.",
    challenge:
      "No online presence, zero brand recognition beyond a 30-mile radius, and a customer base that was aging out. They needed to go from roadside stand to nationwide delivery without losing their authentic, small-farm identity.",
    approach:
      "We built a brand identity that honored their heritage while speaking to the modern wellness-conscious consumer. A Shopify storefront with subscription boxes, SEO-optimized content about sustainable farming, and targeted Meta ads reaching health-focused demographics in major metros.",
    results:
      "Revenue grew 38% over 9 months, with online orders becoming a reliable weekly channel. Email subscribers increased by 1,450 through seasonal campaigns and product drops. They reached page-one visibility for several local-intent search terms in their target service areas.",
  },
  {
    slug: "neuracraft",
    title: "NeuraCraft",
    tags: ["ai solutions", "automation", "web development", "3d"],
    tagline: "Making AI services easier for small teams to adopt",
    gradient: "linear-gradient(135deg, #1A1A2E 0%, #1A2A3E 50%, #6C7AFF 100%)",
    thumbnailImage: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=80",
    heroImage: "https://images.unsplash.com/photo-1516387938699-a93567ec168e?auto=format&fit=crop&w=2000&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1400&q=80",
    ],
    overview:
      "NeuraCraft had built powerful AI tools for small businesses but struggled to communicate their value. Their tech was solid — their marketing was invisible. They needed a launch that matched their innovation.",
    challenge:
      "Highly technical product with no consumer-friendly messaging. A founding team of engineers who could build anything but couldn't explain why a bakery owner should care about predictive analytics.",
    approach:
      "We translated complex AI capabilities into clear business outcomes. An immersive 3D product showcase website, automated demo booking pipeline, and a content strategy that positioned NeuraCraft as the 'AI for the rest of us.'",
    results:
      "They averaged 42 qualified demo requests per month within the first quarter. Demo-to-client conversion stabilized around 19%, with stronger close rates in retail and professional services. Their new messaging shortened the sales cycle by helping owners understand value faster.",
  },
  {
    slug: "the-daily-grind",
    title: "The Daily Grind",
    tags: ["branding", "paid ads", "social", "web design"],
    tagline: "Turning a neighborhood cafe into a scalable local brand",
    gradient: "linear-gradient(135deg, #2A2A3A 0%, #3A2A2A 50%, #1A1A2E 100%)",
    thumbnailImage: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1400&q=80",
    heroImage: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=2000&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1481833761820-0509d3217039?auto=format&fit=crop&w=1400&q=80",
    ],
    overview:
      "The Daily Grind was a beloved single-location coffee shop with a loyal following. The owner had dreams of expansion but no playbook for scaling a local favorite into a multi-location brand without losing soul.",
    challenge:
      "One location, strong local love, but zero brand infrastructure. No loyalty program, no delivery, no social presence beyond an Instagram with 800 followers. Five competitors had opened within a mile.",
    approach:
      "We built the brand architecture for scale: unified visual identity, a mobile-first website with online ordering, a loyalty program that drove repeat visits, and hyper-local paid ads that targeted commuters within 5 minutes of each new location.",
    results:
      "Monthly online orders increased 46% and helped smooth slower weekday periods. Average order value improved by 11% through better menu structure and add-on flows. Their loyalty base grew to over 1,200 active members, supporting repeat visits across locations.",
  },
  {
    slug: "precisionfit",
    title: "PrecisionFit",
    tags: ["web", "ecommerce", "analytics", "paid ads"],
    tagline: "Building a stronger direct channel for a fitness business",
    gradient: "linear-gradient(135deg, #1A1A2E 0%, #2E1A2E 50%, #3B4BF9 100%)",
    thumbnailImage: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1400&q=80",
    heroImage: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=2000&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1400&q=80",
    ],
    overview:
      "PrecisionFit is a premium fitness equipment brand that was selling exclusively through retail partnerships. They wanted to own their customer relationship through direct-to-consumer ecommerce.",
    challenge:
      "Zero DTC infrastructure, no first-party data, and retail partners who would view a direct channel as competition. They needed to launch ecommerce without cannibalizing existing wholesale relationships.",
    approach:
      "We built a Shopify Plus storefront with exclusive DTC-only products, a data analytics dashboard tracking the full customer journey, and a paid media strategy focused on audiences their retail partners weren't reaching.",
    results:
      "Their direct channel generated consistent monthly sales and reached a healthy contribution within year one. Customer acquisition cost improved by 18% after creative and landing-page refinements. Retail partnerships remained stable while the business gained better first-party customer insight.",
  },
  {
    slug: "spark-and-steel",
    title: "Spark & Steel",
    tags: ["web design", "seo", "local marketing", "3d"],
    tagline: "Helping a local auto shop compete online with confidence",
    gradient: "linear-gradient(135deg, #1A2A2E 0%, #2A3A3A 50%, #C0C0C8 100%)",
    thumbnailImage: "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=1400&q=80",
    heroImage: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=2000&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1400&q=80",
    ],
    overview:
      "Spark & Steel is a family-owned auto repair shop that had relied on word-of-mouth for 20 years. When a corporate chain opened across the street, they needed to fight back — digitally.",
    challenge:
      "No website, no Google Business Profile optimization, and a reputation built entirely on handshakes. The corporate competitor was spending $10K/month on local ads. Spark & Steel's budget was a fraction of that.",
    approach:
      "We built a trust-first digital presence: a 3D-enhanced website showcasing their shop, aggressive local SEO targeting 'mechanic near me' keywords, a review generation system, and Google Ads focused on high-intent searches.",
    results:
      "They moved into top local map results for key service searches in their area. Review volume grew by 67 new 5-star reviews over 6 months. Website and listing improvements increased qualified phone calls by 41% compared with the prior period.",
  },
  {
    slug: "velvet-touch",
    title: "Velvet Touch",
    tags: ["branding", "web", "social media", "photography"],
    tagline: "Refreshing a salon brand to attract higher-value bookings",
    gradient: "linear-gradient(135deg, #2A1A2E 0%, #3A2A4A 50%, #6C7AFF 100%)",
    thumbnailImage: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1400&q=80",
    heroImage: "https://images.unsplash.com/photo-1487412912498-0447578fcca8?auto=format&fit=crop&w=2000&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=1400&q=80",
    ],
    overview:
      "Velvet Touch was an established salon with skilled stylists but a dated brand. They were losing clients to newer, Instagram-savvy competitors who looked premium even when the actual service quality was lower.",
    challenge:
      "Great service, terrible perception. Their branding screamed '2010 strip mall' while competitors projected luxury. They needed a complete rebrand without disrupting their existing loyal client base.",
    approach:
      "Full brand overhaul: new visual identity, professional photography of every service, a booking-integrated website, and a social media strategy built around before/after transformations and stylist spotlights.",
    results:
      "Average booking value increased 17% after service packaging and visual repositioning. Client retention remained strong through the rebrand, with repeat bookings holding above baseline. Social channels became a dependable inquiry source with steady month-over-month growth.",
  },
  {
    slug: "pageturner",
    title: "PageTurner",
    tags: ["ecommerce", "seo", "content", "web development"],
    tagline: "Helping an indie bookstore grow beyond foot traffic",
    gradient: "linear-gradient(135deg, #1A1A2E 0%, #2A2A3A 60%, #3B4BF9 100%)",
    thumbnailImage: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1400&q=80",
    heroImage: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=2000&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1400&q=80",
    ],
    overview:
      "PageTurner is an independent bookstore known for its curated selections and community events. When foot traffic declined, they needed to bring their unique curation experience online without becoming just another Amazon alternative.",
    challenge:
      "Competing with Amazon on price was impossible. They needed to compete on curation, community, and experience. Their existing Wix site had zero ecommerce capability and was invisible to search engines.",
    approach:
      "We built a custom-feeling Shopify store organized by mood and occasion rather than genre. SEO content strategy around 'best books for...' queries. A subscription book box. An email newsletter that became their highest-converting channel.",
    results:
      "Online sales became a meaningful second channel, accounting for roughly a quarter of monthly revenue by month ten. Their newsletter grew to 1,900 engaged subscribers with strong repeat click activity. SEO-driven category and editorial pages began bringing in qualified, intent-led traffic.",
  },
  {
    slug: "dr-forward",
    title: "Dr. Forward",
    tags: ["web", "local seo", "reputation", "automation"],
    tagline: "Improving local visibility for a small dental practice",
    gradient: "linear-gradient(135deg, #1A2A3E 0%, #1A1A2E 50%, #C0C0C8 100%)",
    thumbnailImage: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=1400&q=80",
    heroImage: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=2000&q=80",
    galleryImages: [
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1588776814546-daab30f310ce?auto=format&fit=crop&w=1400&q=80",
      "https://images.unsplash.com/photo-1588774069410-84ae30757c8e?auto=format&fit=crop&w=1400&q=80",
    ],
    overview:
      "Dr. Forward is a dental practice that was invisible online despite 15 years of excellent patient care. New patients were choosing competitors who simply showed up first on Google.",
    challenge:
      "No online reputation despite hundreds of happy patients. A website that hadn't been updated since 2018. Zero presence in Google's local pack. New patient acquisition had plateaued for three years.",
    approach:
      "We rebuilt their web presence from the ground up: modern website with online booking, automated review request sequences that turned satisfied patients into online advocates, and local SEO that targeted every relevant dental search in their area.",
    results:
      "New patient inquiries increased 52% over 6 months after local SEO and conversion updates. Review volume grew from a limited base to over 70 recent, high-quality reviews. Automation reduced repetitive front-desk follow-up work and gave staff more time for patient care.",
  },
];

export function getProjectBySlug(slug: string): ProjectData | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getNextProject(slug: string): ProjectData {
  const idx = projects.findIndex((p) => p.slug === slug);
  return projects[(idx + 1) % projects.length];
}
