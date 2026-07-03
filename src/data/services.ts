import type { Service } from '@/types';

export const services: Service[] = [
  {
    slug: 'drain-cleaning',
    title: 'Drain Cleaning',
    shortDescription:
      'Professional drain cleaning to restore full flow and prevent future backups in your home or business.',
    description:
      'Clogged drains can bring your daily routine to a grinding halt. At BlueFlow Plumbing, we use advanced hydro-jetting and motorized drain snake technology to clear even the toughest blockages. Whether it\'s a slow kitchen sink, a backed-up shower drain, or a main sewer line clog, our licensed plumbers diagnose the problem fast and restore full flow — guaranteed.',
    icon: 'Waves',
    image: 'https://images.unsplash.com/photo-1749532125405-70950966b0e5?w=800&q=80',
    benefits: [
      'Eliminates stubborn clogs and slow drains',
      'Prevents costly water damage from backups',
      'Extends the lifespan of your plumbing system',
      'Removes buildup of grease, hair, and debris',
      'Improves overall drainage performance',
      'Reduces foul odors from drain buildup',
    ],
    features: [
      'Hydro-jetting technology',
      'Video camera inspection',
      'Motorized drain snakes',
      'Root removal service',
      'Preventative maintenance plans',
      'Same-day service available',
    ],
    process: [
      { step: 1, title: 'Inspection', description: 'We inspect the drain with a camera to identify the exact location and cause of the clog.' },
      { step: 2, title: 'Diagnosis', description: 'Our technician explains the problem and provides a clear, upfront estimate before any work begins.' },
      { step: 3, title: 'Clearing', description: 'Using the appropriate method — hydro-jetting, snaking, or rooter service — we clear the blockage completely.' },
      { step: 4, title: 'Verification', description: 'A follow-up camera inspection confirms the drain is fully clear and flowing properly.' },
    ],
    faqs: [
      { question: 'How often should I have my drains professionally cleaned?', answer: 'We recommend professional drain cleaning every 12–18 months to prevent buildup and avoid emergency clogs. Homes with large families or older plumbing may benefit from more frequent service.' },
      { question: 'Can I use chemical drain cleaners instead?', answer: 'We strongly advise against chemical drain cleaners. They can corrode your pipes over time and often don\'t fully remove the clog. Professional cleaning is safer and more effective.' },
      { question: 'How long does drain cleaning take?', answer: 'Most drain cleaning services are completed within 1–2 hours. Complex main line clogs may take longer, but we\'ll always give you a time estimate upfront.' },
    ],
    estimatedTime: '1–2 hours',
    emergencyAvailable: true,
    pricingNote: 'Drain cleaning starts at $149. We provide a free estimate before starting any work. No hidden fees — the price we quote is the price you pay.',
  },
  {
    slug: 'water-heater-installation',
    title: 'Water Heater Installation',
    shortDescription:
      'Expert water heater installation and replacement for tank and tankless systems.',
    description:
      'Whether you\'re upgrading to a high-efficiency tankless water heater or replacing an aging tank unit, BlueFlow Plumbing delivers expert installation with a focus on energy savings and long-term reliability. We carry top brands including Rheem, Bradford White, and Rinnai, and our installations include a comprehensive warranty and post-install inspection.',
    icon: 'Flame',
    image: 'https://images.unsplash.com/photo-1620653713380-7a34b773fef8?w=800&q=80',
    benefits: [
      'Lower energy bills with efficient models',
      'Endless hot water with tankless options',
      'Professional installation with warranty',
      'Proper disposal of old units',
      'Code-compliant installation',
      'Extended manufacturer warranties',
    ],
    features: [
      'Tank and tankless options',
      'Top brand partnerships',
      'Energy efficiency analysis',
      'Same-day installation available',
      'Old unit removal included',
      'Warranty on parts and labor',
    ],
    process: [
      { step: 1, title: 'Consultation', description: 'We assess your hot water needs, home size, and budget to recommend the best water heater option.' },
      { step: 2, title: 'Selection', description: 'Choose from our curated selection of top-rated tank and tankless water heaters with our expert guidance.' },
      { step: 3, title: 'Installation', description: 'Our licensed plumber installs your new water heater to code, including all connections and safety checks.' },
      { step: 4, title: 'Testing', description: 'We test the system thoroughly, check for leaks, verify temperature settings, and walk you through operation.' },
    ],
    faqs: [
      { question: 'Should I switch from a tank to a tankless water heater?', answer: 'Tankless water heaters offer endless hot water, smaller footprint, and energy savings of up to 30%. They cost more upfront but pay for themselves over time. We\'ll help you decide what\'s right for your home.' },
      { question: 'How long does water heater installation take?', answer: 'A standard tank water heater replacement takes 2–4 hours. Tankless installations may take 4–6 hours depending on whether gas line or electrical modifications are needed.' },
      { question: 'What\'s the lifespan of a water heater?', answer: 'Tank water heaters typically last 8–12 years. Tankless models can last 20+ years with proper maintenance. Regular flushing extends the life of both types.' },
    ],
    estimatedTime: '2–6 hours',
    emergencyAvailable: true,
    pricingNote: 'Water heater installation starts at $899 including the unit. We offer free in-home estimates and financing options for larger installations.',
  },
  {
    slug: 'leak-detection',
    title: 'Leak Detection',
    shortDescription:
      'Advanced leak detection using thermal imaging and acoustic technology to find hidden leaks.',
    description:
      'Hidden leaks can cause thousands of dollars in damage before you even notice them. BlueFlow Plumbing uses cutting-edge thermal imaging cameras, acoustic listening devices, and pressure testing equipment to pinpoint leaks behind walls, under slabs, and in underground pipes — without destructive excavation. Early detection saves you money and protects your home.',
    icon: 'Search',
    image: 'https://images.unsplash.com/photo-1542013936693-884638332954?w=800&q=80',
    benefits: [
      'Non-invasive detection technology',
      'Prevents costly water damage',
      'Identifies hidden leaks behind walls',
      'Locates slab leaks without excavation',
      'Reduces water waste and utility bills',
      'Protects your home\'s foundation',
    ],
    features: [
      'Thermal imaging cameras',
      'Acoustic leak detection',
      'Pressure testing',
      'Slab leak detection',
      'Underground pipe locating',
      'Detailed diagnostic report',
    ],
    process: [
      { step: 1, title: 'Assessment', description: 'We review your water usage patterns, check for visible signs of leaks, and identify areas of concern.' },
      { step: 2, title: 'Detection', description: 'Using thermal imaging and acoustic technology, we systematically scan your property to locate all leaks.' },
      { step: 3, title: 'Report', description: 'You receive a detailed report with the exact location, severity, and recommended repair for each leak found.' },
      { step: 4, title: 'Repair', description: 'With your approval, we repair the leaks using minimally invasive techniques to protect your property.' },
    ],
    faqs: [
      { question: 'How do I know if I have a hidden leak?', answer: 'Common signs include unexplained increases in your water bill, the sound of running water when nothing is on, damp spots on walls or floors, musty odors, and cracks in your foundation.' },
      { question: 'Will leak detection damage my property?', answer: 'No. Our advanced equipment detects leaks without cutting into walls or digging up floors. We use non-invasive methods that pinpoint leaks with precision.' },
      { question: 'How much can a hidden leak cost me?', answer: 'Even a small leak can waste 10,000+ gallons of water per year and lead to mold, foundation damage, and structural issues costing $5,000–$20,000+ in repairs if left undetected.' },
    ],
    estimatedTime: '1–3 hours',
    emergencyAvailable: true,
    pricingNote: 'Leak detection service starts at $199. Includes a comprehensive inspection report. Repair costs are provided separately with a free estimate.',
  },
  {
    slug: 'pipe-repair',
    title: 'Pipe Repair',
    shortDescription:
      'Expert pipe repair and replacement for burst, corroded, or damaged pipes.',
    description:
      'From pinhole leaks to burst pipes, BlueFlow Plumbing handles all types of pipe repair with speed and precision. We work with copper, PVC, PEX, galvanized, and cast iron pipes, using trenchless repair technology when possible to minimize disruption to your home. Our pipe repairs come with a comprehensive warranty and are performed to exceed local building codes.',
    icon: 'Wrench',
    image: 'https://images.unsplash.com/photo-1676210133055-eab6ef033ce3?w=800&q=80',
    benefits: [
      'Fast response to prevent water damage',
      'Trenchless repair options available',
      'All pipe materials serviced',
      'Code-compliant workmanship',
      'Comprehensive repair warranty',
      'Minimally invasive techniques',
    ],
    features: [
      'Trenchless pipe repair',
      'Pipe relining technology',
      'Copper & PEX repiping',
      'Emergency pipe repair',
      'Frozen pipe thawing',
      'Video pipe inspection',
    ],
    process: [
      { step: 1, title: 'Emergency Response', description: 'For burst pipes, we guide you through shutting off water immediately and dispatch a plumber right away.' },
      { step: 2, title: 'Inspection', description: 'We inspect the damage, assess the pipe condition, and determine the best repair method.' },
      { step: 3, title: 'Repair', description: 'Using the most appropriate technique — spot repair, relining, or replacement — we fix the problem permanently.' },
      { step: 4, title: 'Testing', description: 'We pressure test the repaired section and inspect surrounding pipes to ensure everything is in good condition.' },
    ],
    faqs: [
      { question: 'How do I know if my pipes need repair?', answer: 'Signs include discolored water, low water pressure, wet spots on walls or ceilings, visible corrosion, frequent leaks, and pipes that are over 50 years old.' },
      { question: 'What is trenchless pipe repair?', answer: 'Trenchless repair allows us to fix underground pipes without digging up your yard. We insert a resin-coated liner that hardens inside the existing pipe, creating a pipe within a pipe.' },
      { question: 'Should I repair or replace my pipes?', answer: 'If you\'re experiencing frequent repairs, have galvanized or polybutylene pipes, or your pipes are over 40–50 years old, full replacement is often more cost-effective in the long run.' },
    ],
    estimatedTime: '2–8 hours',
    emergencyAvailable: true,
    pricingNote: 'Pipe repair starts at $249. Complex repairs and repiping projects receive a free detailed estimate. Financing available for larger projects.',
  },
  {
    slug: 'emergency-plumbing',
    title: 'Emergency Plumbing',
    shortDescription:
      '24/7 emergency plumbing services with a guaranteed 30-minute response time.',
    description:
      'Plumbing emergencies don\'t wait for business hours, and neither do we. BlueFlow Plumbing\'s emergency team is available 24 hours a day, 7 days a week, 365 days a year. With a guaranteed 30-minute response time in the Dallas area, we\'ll have a licensed plumber at your door fast to stop the damage and make permanent repairs — not temporary fixes.',
    icon: 'Siren',
    image: 'https://images.unsplash.com/photo-1569215736395-c72875f5679e?w=800&q=80',
    benefits: [
      'Available 24/7, including holidays',
      '30-minute guaranteed response time',
      'No overtime or holiday surcharges',
      'Licensed emergency plumbers',
      'Permanent repairs, not temporary fixes',
      'Insurance claim assistance',
    ],
    features: [
      '24/7 dispatch center',
      'GPS-tracked service vehicles',
      'Fully stocked trucks',
      'Water damage mitigation',
      'Gas leak detection',
      'Sewage backup cleanup',
    ],
    process: [
      { step: 1, title: 'Call Us', description: 'Call our 24/7 emergency line. Our dispatcher will assess the situation and guide you through immediate steps.' },
      { step: 2, title: 'Rapid Response', description: 'A licensed plumber is dispatched immediately. Average arrival time is under 30 minutes in the Dallas area.' },
      { step: 3, title: 'Stop the Damage', description: 'We contain the emergency, stop active leaks or flooding, and prevent further damage to your property.' },
      { step: 4, title: 'Permanent Repair', description: 'We make a permanent repair — not a temporary patch. You get a full warranty on all emergency work.' },
    ],
    faqs: [
      { question: 'What counts as a plumbing emergency?', answer: 'Burst pipes, major leaks, sewage backups, gas leaks, no hot water in freezing temperatures, and overflowing toilets are all emergencies that require immediate attention.' },
      { question: 'Do you charge extra for nights and weekends?', answer: 'No. BlueFlow Plumbing charges the same fair rates 24/7. We believe emergency service shouldn\'t come with premium pricing.' },
      { question: 'How fast can you get to my home?', answer: 'Our average response time in the Dallas metro area is under 30 minutes. We guarantee arrival within 60 minutes or the dispatch fee is waived.' },
    ],
    estimatedTime: '1–4 hours',
    emergencyAvailable: true,
    pricingNote: 'Emergency service call starts at $99. No extra charges for nights, weekends, or holidays. Full repair estimate provided on-site.',
  },
  {
    slug: 'toilet-repair',
    title: 'Toilet Repair',
    shortDescription:
      'Complete toilet repair and installation services for residential and commercial properties.',
    description:
      'A malfunctioning toilet is more than an inconvenience — it can waste hundreds of gallons of water and create unhygienic conditions. BlueFlow Plumbing handles every toilet issue from running toilets and weak flushes to complete replacements. We carry a wide selection of high-efficiency toilets from top brands and ensure every installation is leak-free and code-compliant.',
    icon: 'Bath',
    image: 'https://images.unsplash.com/photo-1676210134050-6f12c6898395?w=800&q=80',
    benefits: [
      'Fix running, leaking, or clogged toilets',
      'High-efficiency toilet upgrades',
      'Reduce water waste and lower bills',
      'Same-day repair service',
      'Complete toilet installation',
      'All brands serviced',
    ],
    features: [
      'Wax ring replacement',
      'Flapper & valve repair',
      'Toilet installation',
      'Low-flow toilet upgrades',
      'Toilet flange repair',
      'Clog removal',
    ],
    process: [
      { step: 1, title: 'Diagnosis', description: 'We inspect the toilet to identify the issue — whether it\'s internal components, the wax ring, the flange, or the supply line.' },
      { step: 2, title: 'Options', description: 'We explain the repair options and costs. If replacement is more cost-effective, we\'ll show you our selection of high-efficiency models.' },
      { step: 3, title: 'Repair/Install', description: 'Our plumber performs the repair or installation with precision, ensuring a watertight seal and proper function.' },
      { step: 4, title: 'Quality Check', description: 'We test multiple flushes, check for leaks, and verify proper water level and fill rate before finishing up.' },
    ],
    faqs: [
      { question: 'Why is my toilet constantly running?', answer: 'A running toilet is usually caused by a worn flapper valve, faulty fill valve, or improper float adjustment. These are quick, affordable repairs that can save you up to $200/year in water costs.' },
      { question: 'When should I replace vs. repair my toilet?', answer: 'If your toilet is over 15 years old, requires frequent repairs, or uses more than 1.6 gallons per flush, upgrading to a modern high-efficiency toilet is usually the smarter investment.' },
      { question: 'Do you install bidets and smart toilets?', answer: 'Yes! We install all types of toilets including bidet seats, smart toilets, wall-mounted toilets, and ADA-compliant models.' },
    ],
    estimatedTime: '1–3 hours',
    emergencyAvailable: true,
    pricingNote: 'Toilet repair starts at $129. New toilet installation starts at $349 including the fixture. Free estimates on all toilet services.',
  },
  {
    slug: 'kitchen-plumbing',
    title: 'Kitchen Plumbing',
    shortDescription:
      'Complete kitchen plumbing services including sink, faucet, garbage disposal, and dishwasher installation.',
    description:
      'Your kitchen is the heart of your home, and its plumbing needs to work flawlessly. BlueFlow Plumbing provides comprehensive kitchen plumbing services including faucet installation, sink replacement, garbage disposal repair, dishwasher hookup, and gas line connections for stoves. We specialize in kitchen remodel plumbing, ensuring every fixture is installed perfectly and functions reliably.',
    icon: 'ChefHat',
    image: 'https://images.unsplash.com/photo-1661045327753-3f2a047d00a4?w=800&q=80',
    benefits: [
      'Complete kitchen plumbing solutions',
      'Faucet and sink installation',
      'Garbage disposal services',
      'Dishwasher hookup and repair',
      'Kitchen remodel plumbing',
      'Gas line connections for stoves',
    ],
    features: [
      'Faucet installation & repair',
      'Sink replacement',
      'Garbage disposal services',
      'Dishwasher installation',
      'Under-sink leak repair',
      'Water filtration systems',
    ],
    process: [
      { step: 1, title: 'Consultation', description: 'We discuss your kitchen plumbing needs, whether it\'s a simple repair, fixture upgrade, or full remodel plumbing.' },
      { step: 2, title: 'Planning', description: 'For larger projects, we create a detailed plan with fixture placement, pipe routing, and material selections.' },
      { step: 3, title: 'Installation', description: 'Our plumber completes the work with attention to detail, ensuring proper connections and optimal water pressure.' },
      { step: 4, title: 'Final Check', description: 'We test all fixtures, check for leaks, verify proper drainage, and clean up the workspace completely.' },
    ],
    faqs: [
      { question: 'Can you help with kitchen remodel plumbing?', answer: 'Absolutely. We handle all plumbing aspects of kitchen remodels including moving water and drain lines, installing new fixtures, and connecting appliances. We work with your contractor or directly with you.' },
      { question: 'How much does a new kitchen faucet installation cost?', answer: 'Kitchen faucet installation typically costs $150–$350 for labor, depending on complexity. If you supply the faucet, we charge for installation only. We also carry a selection of high-quality faucets.' },
      { question: 'Do you install water filtration systems?', answer: 'Yes, we install under-sink reverse osmosis systems, whole-house water filters, and point-of-use filtration systems. Clean water is important to us too.' },
    ],
    estimatedTime: '1–6 hours',
    emergencyAvailable: false,
    pricingNote: 'Kitchen plumbing services start at $149. Remodel plumbing is quoted per project with a free in-home estimate.',
  },
  {
    slug: 'bathroom-plumbing',
    title: 'Bathroom Plumbing',
    shortDescription:
      'Full bathroom plumbing services from faucet repairs to complete bathroom remodel plumbing.',
    description:
      'Transform your bathroom with BlueFlow Plumbing\'s expert bathroom plumbing services. From leaky faucets and running toilets to complete bathroom remodel plumbing, shower valve replacements, and bathtub installations, our team handles it all. We work with all fixture brands and specialize in creating beautiful, functional bathrooms that add value to your home.',
    icon: 'ShowerHead',
    image: 'https://images.unsplash.com/photo-1566446896748-6075a87760c1?w=800&q=80',
    benefits: [
      'Complete bathroom plumbing services',
      'Shower and bathtub installation',
      'Faucet and fixture upgrades',
      'Bathroom remodel plumbing',
      'Water pressure optimization',
      'Accessibility modifications',
    ],
    features: [
      'Shower valve replacement',
      'Bathtub installation',
      'Vanity & sink installation',
      'Bathroom remodel plumbing',
      'Water pressure solutions',
      'ADA-compliant modifications',
    ],
    process: [
      { step: 1, title: 'Assessment', description: 'We evaluate your bathroom plumbing needs and discuss your goals — whether it\'s a quick repair or a full renovation.' },
      { step: 2, title: 'Design Support', description: 'For remodels, we help plan fixture placement, pipe routing, and recommend fixtures that fit your style and budget.' },
      { step: 3, title: 'Expert Installation', description: 'Our licensed plumbers install all fixtures with precision, ensuring watertight connections and proper drainage.' },
      { step: 4, title: 'Inspection', description: 'Every installation is thoroughly tested and inspected. We verify function, check for leaks, and ensure your satisfaction.' },
    ],
    faqs: [
      { question: 'How long does a bathroom plumbing remodel take?', answer: 'A basic bathroom plumbing remodel (replacing fixtures in existing locations) takes 1–2 days. Moving drain or water lines adds 2–3 days. We\'ll provide a detailed timeline before starting.' },
      { question: 'Can you improve my shower water pressure?', answer: 'Yes! Low water pressure can be caused by mineral buildup, a faulty pressure regulator, or undersized pipes. We diagnose the cause and implement the right solution for strong, consistent pressure.' },
      { question: 'Do you handle ADA-compliant bathroom modifications?', answer: 'Yes, we specialize in accessibility modifications including walk-in tubs, grab bar installation, raised toilets, and barrier-free shower conversions for aging-in-place or ADA compliance.' },
    ],
    estimatedTime: '1–8 hours',
    emergencyAvailable: false,
    pricingNote: 'Bathroom plumbing repairs start at $149. Remodel plumbing is quoted per project. Schedule a free in-home consultation.',
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getAllServiceSlugs(): string[] {
  return services.map((s) => s.slug);
}
