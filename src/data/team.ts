import type { TeamMember } from '@/types';

export const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: 'Mike Johnson',
    role: 'Founder & Master Plumber',
    bio: 'Mike founded BlueFlow Plumbing in 2009 with a vision to bring honest, high-quality plumbing to the Dallas community. With over 25 years of hands-on experience and a Texas Master Plumber license, he personally oversees every major project and trains every team member to uphold BlueFlow\'s standards.',
    image: 'https://images.unsplash.com/photo-1461938337379-4b537cd2db74?w=400&q=80',
    certifications: ['Texas Master Plumber License', 'OSHA Certified', 'Green Plumber Certified'],
    experience: '25+ years',
  },
  {
    id: 2,
    name: 'Carlos Rivera',
    role: 'Lead Service Technician',
    bio: 'Carlos has been with BlueFlow since 2012 and leads our residential service team. Known for his meticulous attention to detail and ability to diagnose complex plumbing issues, Carlos has completed over 3,000 service calls with a 99% customer satisfaction rate.',
    image: 'https://images.unsplash.com/photo-1677938438599-a55528c41b2c?w=400&q=80',
    certifications: ['Texas Journeyman Plumber', 'Backflow Prevention Certified', 'Water Heater Specialist'],
    experience: '18+ years',
  },
  {
    id: 3,
    name: 'David Kim',
    role: 'Emergency Services Manager',
    bio: 'David manages BlueFlow\'s 24/7 emergency response team. A former firefighter turned plumber, David brings calm leadership and rapid problem-solving to every emergency call. Under his leadership, our emergency response time has improved to an average of 22 minutes.',
    image: 'https://images.unsplash.com/photo-1646227655685-a530813759b3?w=400&q=80',
    certifications: ['Texas Journeyman Plumber', 'Emergency Response Certified', 'Gas Line Certified'],
    experience: '15+ years',
  },
  {
    id: 4,
    name: 'Jennifer Adams',
    role: 'Customer Relations Manager',
    bio: 'Jennifer ensures every BlueFlow customer receives a premium experience from first call to final follow-up. She manages our scheduling, customer communications, and quality assurance program. Jennifer\'s dedication has helped BlueFlow maintain a 4.9-star Google rating for three consecutive years.',
    image: 'https://images.unsplash.com/photo-1581091224003-01e7c2e69f6f?w=400&q=80',
    certifications: ['Customer Service Excellence', 'Project Management Professional', 'HVAC Fundamentals'],
    experience: '12+ years',
  },
  {
    id: 5,
    name: 'Marcus Williams',
    role: 'Commercial Plumbing Specialist',
    bio: 'Marcus heads our commercial plumbing division, handling projects for restaurants, office buildings, and retail spaces across Dallas. His expertise in commercial plumbing codes and large-scale installations makes him invaluable to our business clients.',
    image: 'https://images.unsplash.com/photo-1732395805034-e0bf859665e5?w=400&q=80',
    certifications: ['Texas Master Plumber License', 'Commercial Plumbing Specialist', 'Medical Gas Installer'],
    experience: '20+ years',
  },
];
