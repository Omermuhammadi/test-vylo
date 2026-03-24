export type IndustryIcon =
  | 'building-2'
  | 'briefcase-business'
  | 'graduation-cap'
  | 'hotel'
  | 'utensils-crossed'
  | 'store'
  | 'shopping-cart'
  | 'scissors'
  | 'dumbbell'
  | 'sparkles'
  | 'stethoscope'
  | 'hard-hat'
  | 'wrench'
  | 'plug-zap'
  | 'home'
  | 'car'
  | 'scale'
  | 'camera'
  | 'megaphone';

export interface Industry {
  slug: string;
  name: string;
  icon: IndustryIcon;
  href: string;
}

export const industries: Industry[] = [
  { slug: 'professional-services', name: 'Professional Services', icon: 'briefcase-business', href: '/about' },
  { slug: 'b2b-services', name: 'B2B Services', icon: 'building-2', href: '/about' },
  { slug: 'education', name: 'Education and Coaching', icon: 'graduation-cap', href: '/about' },
  { slug: 'hospitality', name: 'Hospitality', icon: 'hotel', href: '/about' },
  { slug: 'restaurants-cafes', name: 'Restaurants and Cafes', icon: 'utensils-crossed', href: '/about' },
  { slug: 'retail-stores', name: 'Retail Stores', icon: 'store', href: '/about' },
  { slug: 'ecommerce', name: 'Ecommerce', icon: 'shopping-cart', href: '/about' },
  { slug: 'beauty-salons', name: 'Beauty and Salons', icon: 'scissors', href: '/about' },
  { slug: 'fitness-gyms', name: 'Fitness and Gyms', icon: 'dumbbell', href: '/about' },
  { slug: 'cleaning-services', name: 'Cleaning Services', icon: 'sparkles', href: '/about' },
  { slug: 'health-wellness', name: 'Health and Wellness', icon: 'stethoscope', href: '/about' },
  { slug: 'dental-clinics', name: 'Dental Clinics', icon: 'stethoscope', href: '/about' },
  { slug: 'construction', name: 'Construction', icon: 'hard-hat', href: '/about' },
  { slug: 'plumbing', name: 'Plumbing Services', icon: 'wrench', href: '/about' },
  { slug: 'electrical-services', name: 'Electrical Services', icon: 'plug-zap', href: '/about' },
  { slug: 'real-estate', name: 'Real Estate', icon: 'home', href: '/about' },
  { slug: 'automotive', name: 'Automotive Services', icon: 'car', href: '/about' },
  { slug: 'legal-firms', name: 'Legal Firms', icon: 'scale', href: '/about' },
  { slug: 'creative-studios', name: 'Creative Studios', icon: 'camera', href: '/about' },
  { slug: 'local-brands', name: 'Local Consumer Brands', icon: 'megaphone', href: '/about' },
  { slug: 'accounting-tax', name: 'Accounting and Tax', icon: 'briefcase-business', href: '/about' },
  { slug: 'insurance-agencies', name: 'Insurance Agencies', icon: 'scale', href: '/about' },
  { slug: 'travel-agencies', name: 'Travel Agencies', icon: 'hotel', href: '/about' },
  { slug: 'pet-services', name: 'Pet Services', icon: 'sparkles', href: '/about' },
  { slug: 'childcare-preschool', name: 'Childcare and Preschool', icon: 'graduation-cap', href: '/about' },
  { slug: 'event-venues', name: 'Event Venues', icon: 'camera', href: '/about' },
  { slug: 'home-improvement', name: 'Home Improvement', icon: 'home', href: '/about' },
  { slug: 'local-medical-clinics', name: 'Local Medical Clinics', icon: 'stethoscope', href: '/about' },
];
