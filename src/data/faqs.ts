import type { FAQ, Tip, Project } from '@/types';

export const homeFaqs: FAQ[] = [
  {
    question: 'How quickly can you respond to a plumbing emergency?',
    answer:
      'Our emergency plumbing team is available 24/7, and we guarantee arrival within 30–60 minutes anywhere in the Dallas-Fort Worth metro area. Most emergency calls are responded to in under 30 minutes.',
  },
  {
    question: 'Are your plumbers licensed and insured?',
    answer:
      'Yes, every BlueFlow plumber holds a valid Texas plumbing license and is fully insured. We carry $2 million in general liability insurance and full workers\' compensation coverage for your complete peace of mind.',
  },
  {
    question: 'Do you offer free estimates?',
    answer:
      'Yes! We provide free, no-obligation estimates for all plumbing services. For most repairs, we\'ll give you an exact price before we start working. There are never hidden fees or surprise charges.',
  },
  {
    question: 'What areas do you serve?',
    answer:
      'We serve the entire Dallas-Fort Worth Metroplex including Dallas, Fort Worth, Arlington, Plano, Irving, Garland, McKinney, Frisco, Grand Prairie, Mesquite, Carrollton, Richardson, Lewisville, Allen, Denton, and Flower Mound.',
  },
  {
    question: 'Do you offer financing for larger plumbing projects?',
    answer:
      'Yes, we offer flexible financing options through our financing partners. Qualifying customers can enjoy 0% interest for 12 months on approved credit. Ask about our financing options during your free estimate.',
  },
  {
    question: 'What warranty do you offer on your work?',
    answer:
      'We stand behind our work with a comprehensive warranty. All repairs come with a 1-year labor warranty. New installations include a 2-year labor warranty plus the manufacturer\'s warranty on parts and equipment.',
  },
  {
    question: 'How do I prevent my drains from getting clogged?',
    answer:
      'Use drain screens to catch hair and food particles, avoid pouring grease down the kitchen sink, run hot water after each use, and schedule professional drain cleaning every 12–18 months. These simple steps can prevent most clogs.',
  },
  {
    question: 'Can you work with my home warranty company?',
    answer:
      'Yes, we are an approved service provider for most major home warranty companies. We can handle the paperwork and coordinate directly with your warranty company to make the process seamless for you.',
  },
];

export const tips: Tip[] = [
  {
    id: 1,
    title: '5 Signs You Need to Replace Your Water Heater',
    excerpt:
      'Is your water heater on its last legs? Learn the telltale signs that it\'s time for a replacement before you\'re left in the cold.',
    image: 'https://images.unsplash.com/photo-1620653713380-7a34b773fef8?w=600&q=80',
    date: 'March 15, 2024',
    readTime: '4 min read',
    slug: '#',
  },
  {
    id: 2,
    title: 'How to Prevent Frozen Pipes This Winter',
    excerpt:
      'Dallas winters can be unpredictable. Protect your home from costly pipe bursts with these proven prevention tips from our experts.',
    image: 'https://images.unsplash.com/photo-1767455529565-2f5f816e18d7?w=600&q=80',
    date: 'February 28, 2024',
    readTime: '3 min read',
    slug: '#',
  },
  {
    id: 3,
    title: 'The Ultimate Guide to Choosing a Kitchen Faucet',
    excerpt:
      'With so many options on the market, picking the right kitchen faucet can be overwhelming. Here\'s what to look for.',
    image: 'https://images.unsplash.com/photo-1646592491489-ebdf758b9d11?w=600&q=80',
    date: 'January 20, 2024',
    readTime: '5 min read',
    slug: '#',
  },
];

export const projects: Project[] = [
  {
    id: 1,
    title: 'Complete Kitchen Remodel Plumbing',
    category: 'Kitchen Plumbing',
    beforeImage: 'https://images.unsplash.com/photo-1661045327753-3f2a047d00a4?w=600&q=80',
    afterImage: 'https://images.unsplash.com/photo-1768321910936-7b127ebbd5e4?w=600&q=80',
    description: 'Full kitchen plumbing overhaul including new copper piping, garbage disposal, and dishwasher installation for a Highland Park home.',
  },
  {
    id: 2,
    title: 'Tankless Water Heater Upgrade',
    category: 'Water Heater',
    beforeImage: 'https://images.unsplash.com/photo-1620653713380-7a34b773fef8?w=600&q=80',
    afterImage: 'https://images.unsplash.com/photo-1575299737366-39c143459bc5?w=600&q=80',
    description: 'Replaced a 15-year-old tank water heater with a Rinnai tankless system, saving the homeowner 35% on energy costs.',
  },
  {
    id: 3,
    title: 'Emergency Sewer Line Repair',
    category: 'Emergency Plumbing',
    beforeImage: 'https://images.unsplash.com/photo-1569215736395-c72875f5679e?w=600&q=80',
    afterImage: 'https://images.unsplash.com/photo-1620301015743-73bcc87c89e8?w=600&q=80',
    description: 'Trenchless sewer line replacement for a Plano home, completed in under 8 hours with minimal yard disruption.',
  },
  {
    id: 4,
    title: 'Luxury Bathroom Plumbing',
    category: 'Bathroom Plumbing',
    beforeImage: 'https://images.unsplash.com/photo-1566446896748-6075a87760c1?w=600&q=80',
    afterImage: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?w=600&q=80',
    description: 'Complete master bathroom plumbing for a luxury remodel including rainfall shower, freestanding tub, and dual vanity.',
  },
];
