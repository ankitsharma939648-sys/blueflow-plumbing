import type { CompanyInfo, NavLink, TimelineEvent, CoreValue } from '@/types';

export const company: CompanyInfo = {
  name: 'BlueFlow Plumbing',
  tagline: 'Fast • Reliable • Affordable Plumbing Services',
  phone: '(214) 555-0198',
  email: 'info@blueflowplumbing.com',
  address: '4521 Oak Lawn Avenue',
  city: 'Dallas',
  state: 'Texas',
  zip: '75219',
  hours: {
    weekday: '7:00 AM – 8:00 PM',
    saturday: '7:00 AM – 8:00 PM',
    sunday: 'Emergency Only',
  },
  emergency: '24/7 Emergency Plumbing',
  socialLinks: {
    facebook: 'https://facebook.com/blueflowplumbing',
    instagram: 'https://instagram.com/blueflowplumbing',
    twitter: 'https://twitter.com/blueflowplumb',
    youtube: 'https://youtube.com/@blueflowplumbing',
    yelp: 'https://yelp.com/biz/blueflow-plumbing-dallas',
    google: 'https://g.page/blueflowplumbing',
  },
  serviceAreas: [
    'Dallas',
    'Fort Worth',
    'Arlington',
    'Plano',
    'Irving',
    'Garland',
    'McKinney',
    'Frisco',
    'Grand Prairie',
    'Mesquite',
    'Carrollton',
    'Richardson',
    'Lewisville',
    'Allen',
    'Denton',
    'Flower Mound',
  ],
  stats: {
    yearsExperience: 15,
    projectsCompleted: 12500,
    happyCustomers: 8700,
    googleRating: 4.9,
    teamMembers: 35,
    emergencyResponseTime: '30 min',
  },
};

export const navLinks: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Contact', href: '/contact' },
];

export const timeline: TimelineEvent[] = [
  {
    year: '2009',
    title: 'Founded in Dallas',
    description:
      'BlueFlow Plumbing was founded by Mike Johnson with a single truck and a commitment to honest, reliable plumbing services for Dallas homeowners.',
  },
  {
    year: '2012',
    title: 'Expanded Our Team',
    description:
      'Grew to a team of 10 licensed plumbers and opened our first office on Oak Lawn Avenue to serve the growing demand across the DFW Metroplex.',
  },
  {
    year: '2015',
    title: '5,000 Jobs Completed',
    description:
      'Reached a major milestone with over 5,000 successful plumbing jobs and earned our first "Best Plumber in Dallas" award from D Magazine.',
  },
  {
    year: '2018',
    title: '24/7 Emergency Services',
    description:
      'Launched our round-the-clock emergency plumbing service, ensuring Dallas residents never have to wait for critical plumbing repairs.',
  },
  {
    year: '2021',
    title: 'Advanced Technology',
    description:
      'Invested in state-of-the-art leak detection and video inspection equipment, allowing us to diagnose problems faster and more accurately.',
  },
  {
    year: '2024',
    title: '35+ Team Members',
    description:
      'Now with over 35 skilled professionals and 12,500+ completed projects, BlueFlow Plumbing is the most trusted name in DFW plumbing.',
  },
];

export const coreValues: CoreValue[] = [
  {
    icon: 'Shield',
    title: 'Integrity First',
    description:
      'We provide honest assessments and transparent pricing. No hidden fees, no unnecessary repairs — just straightforward service you can trust.',
  },
  {
    icon: 'Clock',
    title: 'Reliability',
    description:
      'When we say we\'ll be there, we mean it. Our plumbers arrive on time, every time, with the right tools and expertise to get the job done.',
  },
  {
    icon: 'Award',
    title: 'Excellence',
    description:
      'Every job meets our high standards. We use premium materials and proven techniques to ensure lasting results that exceed expectations.',
  },
  {
    icon: 'Heart',
    title: 'Customer Care',
    description:
      'Your satisfaction is our priority. We treat your home with respect, clean up after every job, and follow up to make sure you\'re happy.',
  },
];

export const siteConfig = {
  url: 'https://www.blueflowplumbing.com',
  title: 'BlueFlow Plumbing | Trusted Plumber in Dallas, TX',
  description:
    'Dallas\'s most trusted plumbing company. Fast, reliable, and affordable plumbing services including drain cleaning, water heater installation, leak detection, and 24/7 emergency repairs. Call (214) 555-0198.',
};
