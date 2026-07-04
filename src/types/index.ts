export interface Service {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  icon: string;
  image: string;
  benefits: string[];
  features: string[];
  process: ProcessStep[];
  faqs: FAQ[];
  estimatedTime: string;
  emergencyAvailable: boolean;
  pricingNote: string;
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface Testimonial {
  id: number;
  name: string;
  rating: number;
  date: string;
  text: string;
  service: string;
  location: string;
  avatar: string;
}

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  bio: string;
  image: string;
  certifications: string[];
  experience: string;
}

export interface CompanyInfo {
  name: string;
  tagline: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  hours: BusinessHours;
  emergency: string;
  socialLinks: SocialLinks;
  serviceAreas: string[];
  stats: CompanyStats;
}

export interface BusinessHours {
  weekday: string;
  saturday: string;
  sunday: string;
}

export interface SocialLinks {
  facebook: string;
  instagram: string;
  twitter: string;
  youtube: string;
  yelp: string;
  google: string;
}

export interface CompanyStats {
  yearsExperience: number;
  projectsCompleted: number;
  happyCustomers: number;
  googleRating: number;
  teamMembers: number;
  emergencyResponseTime: string;
}

export interface Project {
  id: number;
  title: string;
  category: string;
  beforeImage: string;
  afterImage: string;
  description: string;
}

export interface BlogSection {
  heading?: string;
  paragraphs: string[];
  listTitle?: string;
  list?: string[];
  type?: 'default' | 'warning' | 'tip';
}

export interface Tip {
  id: number;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  readTime: string;
  slug: string;
  category: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  content: BlogSection[];
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

export interface CoreValue {
  icon: string;
  title: string;
  description: string;
}

export interface NavLink {
  label: string;
  href: string;
}
