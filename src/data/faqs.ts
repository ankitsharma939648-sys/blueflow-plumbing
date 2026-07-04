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
    category: 'Water Heaters',
    author: {
      name: 'Mike Johnson',
      role: 'Master Plumber & Founder',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&q=80',
    },
    content: [
      {
        paragraphs: [
          'Your water heater is easily one of the most hardworking appliances in your home, silently providing hot water for showers, laundry, and dishes day in and day out. Because it is usually tucked away in a garage, closet, or attic, it is easy to forget about it — until it stops working. Standard tank water heaters have a typical lifespan of 8 to 12 years. If your unit is approaching or has exceeded this age range, it is critical to recognize the warning signs of impending failure. Ignoring these signs can lead to sudden loss of hot water, or worse, a catastrophic tank leak that floods your home.',
        ],
      },
      {
        heading: '1. The Age of the Unit',
        paragraphs: [
          'Most standard water heaters come with a manufacturer warranty that spans 6 to 10 years, and their actual operating life rarely exceeds 12 years. If your water heater is more than a decade old, you are essentially living on borrowed time. Even if the unit appears to be working fine, its heating elements are likely degraded, and the internal tank is under constant thermal stress.',
          'To check the age of your unit, look for the manufacturer\'s label. The serial number contains a code representing the manufacture date (often a letter representing the month, followed by the year). For example, a serial number starting with \'A24\' usually indicates a manufacture date of January 2024. If you cannot decipher the code, write down the brand and serial number and search for it on the manufacturer\'s website.',
        ],
      },
      {
        heading: '2. Rusty or Muddy Water',
        paragraphs: [
          'Hot water should always run clear. If you turn on a faucet and notice a reddish, rusty, or brown tint, this is a major red flag indicating that the inside of your water heater tank is corroding. Rust weakens the steel tank, eventually leading to small cracks and pressurized leaks.',
          'Keep in mind that rust can also originate from corroded galvanized iron pipes. To determine if the rust is coming from your heater or your pipes, run cold water first. If the cold water is clear and the hot water is rusty, the source is definitely your water heater tank. In this case, immediate replacement is highly recommended before the tank ruptures.',
        ],
      },
      {
        heading: '3. Inadequate Hot Water and Temperature Fluctuations',
        paragraphs: [
          'Over time, hard water minerals (like calcium and magnesium) settle at the bottom of the water heater tank. This sediment buildup forms a thick layer of insulation between the heating source and the water. As a result, the water heater has to work much harder to heat the water, leading to inefficient heating, high energy bills, and a diminished supply of hot water.',
          'If you find that your hot showers are getting shorter or the water temperature fluctuates between boiling hot and lukewarm, your tank is likely choked with sediment. While flushing the tank can sometimes help, a thick sediment layer that has baked onto the bottom of the tank for years usually requires a full unit replacement.',
        ],
      },
      {
        heading: '4. Strange Noises (Rumbling or Popping)',
        paragraphs: [
          'As sediment builds up and hardens at the bottom of the tank, you will begin to hear strange noises coming from your water heater. These sounds — often described as rumbling, popping, banging, or crackling — are caused by water boiling beneath the hardened sediment layer. The trapped water turns into steam, pocketing and bursting through the sediment crust.',
          'These noises are not just annoying; they are a sign of severe structural stress. The constant boiling and expansion inside the sediment layer cause the metal tank to overheat, degrade, and crack. If your water heater sounds like a washing machine full of rocks, it is time to call a professional.',
        ],
      },
      {
        heading: '5. Active Leaks and Moisture Around the Base',
        paragraphs: [
          'Perhaps the most critical warning sign is visible water pooling or moisture around the base of the water heater. As the metal tank heats and cools, it expands and contracts. Over time, these structural changes can cause tiny fractures in the inner lining. Once a leak starts, the high pressure inside the tank will expand it rapidly.',
          'If you see water leaking from the tank, turn off the water supply and gas/electricity immediately. A leaking tank cannot be repaired and must be replaced right away to prevent major water damage to your home.',
        ],
      },
      {
        heading: 'Practical Plumbing Advice: Annual Tank Flushing',
        paragraphs: [
          'To prevent premature tank failure and extend the life of a new water heater, our experts recommend performing an annual tank flush. This process removes loose sediment before it can bake onto the tank bottom.',
          'To flush your tank, turn off the power/gas, shut off the cold water inlet, attach a garden hose to the drain valve at the base of the heater, and run the hose to a safe drain. Open the drain valve and a hot water faucet nearby to let air in, allowing the sediment-heavy water to drain out completely. Run fresh cold water through the tank until it drains clear.',
        ],
      },
      {
        heading: 'Professional Recommendations: Tank vs. Tankless Systems',
        paragraphs: [
          'When it is time for a replacement, you will face a choice: stay with a traditional storage tank or upgrade to a tankless system. Traditional tank systems are cheaper upfront and easier to install, but they keep a fixed volume of water hot 24/7, consuming standby energy.',
          'Tankless systems, on the other hand, heat water on demand. They are about 30% more energy-efficient, save space, and provide an endless supply of hot water. Additionally, tankless water heaters last up to 20 years — double the lifespan of standard tanks. We recommend assessing your hot water usage, space availability, and budget with a licensed technician to make the best choice for your home.',
        ],
      },
      {
        listTitle: 'Key Water Heater Maintenance Tips',
        list: [
          'Test the Temperature & Pressure (T&P) relief valve once a year to ensure it releases water smoothly.',
          'Check the anode rod every 2-3 years. This sacrificial metal rod attracts corrosive elements to protect the tank.',
          'Maintain a temperature setting of 120°F. This prevents accidental scalding and saves energy.',
          'Ensure the area surrounding your water heater is clean and clear of clutter to prevent fire hazards.',
        ],
        paragraphs: [],
      },
      {
        listTitle: 'Common Mistakes to Avoid',
        list: [
          'Ignoring minor drips or moisture around the tank. Small leaks can quickly turn into major floods.',
          'Setting the thermostat above 140°F, which accelerates sediment buildup and increases energy costs.',
          'Attempting to replace a water heater without proper licensing. Incorrect gas or electrical hookups are highly dangerous.',
        ],
        paragraphs: [],
      },
      {
        heading: 'Conclusion',
        paragraphs: [
          'Your water heater is vital to your home\'s comfort. By paying attention to its age, water quality, sounds, and physical condition, you can avoid the headache of a cold shower or a flooded basement. Proactive replacement of an old, failing unit is always more cost-effective and stress-free than dealing with an emergency plumbing disaster.',
        ],
      },
    ],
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
    category: 'Pipe Maintenance',
    author: {
      name: 'Sarah Connor',
      role: 'Senior Service Technician',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&q=80',
    },
    content: [
      {
        paragraphs: [
          'Winter weather in Texas can be incredibly unpredictable. While we are accustomed to mild winters, extreme freeze events are becoming more common. When temperatures drop below 32°F, the water inside exposed pipes can freeze, expand, and exert thousands of pounds of pressure per square inch. This massive force easily ruptures copper, PEX, and PVC pipes. Once the temperature rises and the ice thaws, water rushes out of the cracks, causing severe water damage to walls, ceilings, floors, and furniture. Fortunately, pipe bursts are entirely preventable with the right preparation.',
        ],
      },
      {
        heading: 'Why Pipes Freeze: The Pressure Problem',
        paragraphs: [
          'Many people believe that pipes burst because of the radial expansion of the ice itself. However, the real culprit is the extreme water pressure that builds up between the frozen blockage and the closed faucet. As ice expands, it pushes water down the line. If the faucet is closed, the water has nowhere to go, creating a high-pressure zone that eventually causes the pipe walls to rupture at their weakest point.',
          'Pipes that are most vulnerable are those located in unheated spaces like attics, crawlspaces, garages, or along uninsulated exterior walls. Pipes running outdoors, such as sprinkler lines or hose bibbs, are also at high risk.',
        ],
      },
      {
        heading: 'Practical Plumbing Advice: Immediate Actions Before a Freeze',
        paragraphs: [
          'When a hard freeze is in the forecast, you must take immediate preventative action. First, walk around the exterior of your home and disconnect all garden hoses. If left attached, water trapped inside the hose will freeze and expand into the outdoor faucet (hose bibb), causing the pipe inside the wall to crack.',
          'Next, cover all outdoor faucets with insulated foam covers or wrap them securely in thick towels and plastic bags. If your home has a dedicated outdoor water shut-off valve, close it and drain the remaining water from the outdoor spigots. Inside the home, open cabinet doors under your kitchen and bathroom sinks, especially if they are located on exterior walls. This allows the warm indoor air to circulate around the pipes.',
        ],
      },
      {
        heading: 'What to Do During the Freezing Temperatures',
        paragraphs: [
          'When the temperature falls below 28°F, run a slow, steady drip of water from faucets served by exposed pipes. You do not need a heavy stream; a drip of about 5-10 drops per minute is sufficient. Running water is much harder to freeze, and more importantly, the open faucet provides a release valve for any pressure that builds up if the water does begin to freeze.',
          'Make sure to drip both hot and cold water lines. Additionally, keep your home heating set to at least 68°F, even if you plan to be away for a few days. Keeping the house warm is your best defense against attic and wall pipe freezes.',
        ],
      },
      {
        heading: 'Professional Recommendations: Long-Term Winterization',
        paragraphs: [
          'If you want to protect your home from freezes permanently, consider investing in long-term pipe winterization. This includes wrapping exposed pipes in crawlspaces and attics with high-density foam pipe insulation sleeves. For pipes in extremely cold zones, you can install electric pipe heating cables (heat tape) that automatically turn on when temperatures drop.',
          'Additionally, seal any gaps, cracks, or holes in your home\'s exterior walls or foundation near pipes. Even a tiny gap can let in a blast of freezing wind that can rapidly freeze an adjacent pipe.',
        ],
      },
      {
        listTitle: 'Essential Winter Maintenance Tips',
        list: [
          'Locate your main water shut-off valve before winter starts. If a pipe bursts, shutting off the water quickly is critical to limit damage.',
          'Keep your garage doors closed during cold snaps if you have plumbing lines running through the garage.',
          'Insulate your attic and crawlspaces to keep ambient temperatures above freezing.',
          'Drain your lawn sprinkler system and shut off its water supply before the first freeze.',
        ],
        paragraphs: [],
      },
      {
        listTitle: 'Common Mistakes to Avoid',
        list: [
          'Using open flames, blowtorches, or kerosene heaters to thaw frozen pipes. This is a severe fire hazard and can damage the pipes.',
          'Dripping water into a clogged or slow-draining sink, which can lead to an overflow and flooding.',
          'Leaving crawlspace vents open during winter, which allows freezing air to sweep directly over under-floor plumbing.',
        ],
        paragraphs: [],
      },
      {
        heading: 'Conclusion',
        paragraphs: [
          'Preventing frozen pipes requires a small amount of effort, but it saves you from the massive expense and stress of a home flood. By disconnecting hoses, insulating exterior fixtures, opening cabinets, and letting faucets drip, you can confidently protect your home through the coldest winter nights. If you do experience a frozen pipe or a burst, act fast, shut off the main water valve, and contact a licensed plumber immediately.',
        ],
      },
    ],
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
    category: 'Kitchen Plumbing',
    author: {
      name: 'Mike Johnson',
      role: 'Master Plumber & Founder',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&q=80',
    },
    content: [
      {
        paragraphs: [
          'The kitchen faucet is one of the most frequently used fixtures in any household, operated dozens of times a day for cooking, cleaning, and handwashing. Yet, it is often an afterthought during a kitchen remodel or upgrade. Choosing the right kitchen faucet requires a balance of visual appeal, ergonomic comfort, material durability, and compatibility with your existing sink. With a vast array of styles, finishes, and technologies available today, finding the perfect faucet can feel overwhelming. This guide breaks down the essential factors to consider to ensure you select a faucet that looks beautiful and performs flawlessly for years.',
        ],
      },
      {
        heading: '1. Match the Faucet to Your Sink\'s Mounting Holes',
        paragraphs: [
          'Before purchasing a new faucet, you must inspect your kitchen sink. Sinks come with pre-drilled holes for faucets and accessories (like soap dispensers or sprayers), ranging from one to four holes. The faucet you choose must match this configuration.',
          'If you buy a single-hole faucet but have a three-hole sink, you will need a deck plate (escutcheon) to cover the extra holes. Many faucets include a deck plate in the box, but you should verify this before buying. Conversely, if you have a single-hole sink, you cannot install a faucet that requires three separate mounting holes unless you replace the sink.',
        ],
      },
      {
        heading: '2. Handle Types: Single vs. Double vs. Touchless',
        paragraphs: [
          'Handle design affects both usability and aesthetics. Single-handle faucets are the most popular because they allow you to adjust temperature and flow rate with one hand, which is highly convenient when cooking. They also require fewer mounting holes.',
          'Double-handle faucets offer a classic look and precise temperature control, but require at least three holes and are harder to use when your hands are full. Touchless or touch-activated faucets are a modern, hygienic upgrade. They operate via motion sensors or a simple tap of the wrist, reducing the transfer of grease and bacteria, though they do require batteries or an under-sink power outlet.',
        ],
      },
      {
        heading: '3. Spout Style and Sprayer Functionality',
        paragraphs: [
          'The height and reach of the spout are critical for functionality. Gooseneck spouts (high-arc) have a tall, graceful curve that provides ample clearance for filling deep stockpots or washing large baking sheets. However, if your sink is under low-hanging cabinets, a high-arc spout may not fit.',
          'Sprayer options include pull-down and pull-out designs. Pull-down sprayers feature a high-arc spout where the spray wand pulls straight down into the basin, ideal for rinsing. Pull-out sprayers have a shorter spout and a wand that pulls out toward you, which is great for compact spaces and shallow sinks.',
        ],
      },
      {
        heading: '4. Durability: Look for Ceramic Disc Valves',
        paragraphs: [
          'A faucet is only as good as its internal valve. Cheaper faucets often use compression or ball valves, which contain rubber washers that degrade over time, leading to annoying drips. The gold standard for modern plumbing is the ceramic disc valve.',
          'Ceramic disc valves consist of two highly polished ceramic discs that slide against each other to control water flow. They are extremely durable, virtually maintenance-free, and guaranteed leak-free for life. While faucets with ceramic disc valves cost a bit more, they pay for themselves by eliminating the need for frequent repairs.',
        ],
      },
      {
        heading: 'Practical Plumbing Advice: Measuring for the Perfect Fit',
        paragraphs: [
          'To avoid buying a faucet that is too large or small, take precise measurements of your sink area. Measure the height limit (distance from the deck to the bottom of any overhead cabinets). Measure the spout reach (distance from the mounting hole to the center of the sink drain) to ensure the stream pours directly into the center of the sink, preventing splashes.',
          'Also, check the hose length underneath the sink to make sure it will connect to your shut-off valves without bending or straining.',
        ],
      },
      {
        heading: 'Professional Recommendations: Selecting Finishes and Brands',
        paragraphs: [
          'When it comes to finishes, chrome is the most durable and easiest to clean, but shows water spots. Stainless steel and brushed nickel are excellent at hiding spots and fingerprints, while matte black and brass offer a bold, modern look. Always choose a finish with a physical vapor deposition (PVD) coating, which bonds the finish to the metal at a molecular level, preventing peeling and scratching.',
          'We recommend stick-to-industry-leading brands like Moen, Delta, and Kohler. These manufacturers offer lifetime warranties and make replacement parts widely available. Avoid off-brand online faucets that lack standard certification and for which replacement cartridges are impossible to find.',
        ],
      },
      {
        listTitle: 'Faucet Maintenance and Care Tips',
        list: [
          'Clean the faucet body with a soft microfiber cloth and warm water. Avoid harsh chemical cleaners or steel wool that strip the finish.',
          'Unscrew and clean the aerator at the tip of the spout every 6 months to remove mineral build-up and maintain strong flow.',
          'Check under the sink periodically for slow leaks from the supply connections or sprayer hose.',
        ],
        paragraphs: [],
      },
      {
        listTitle: 'Common Mistakes to Avoid',
        list: [
          'Buying a faucet that is too tall for your cabinet clearance.',
          'Buying a faucet with a spout reach that is too short, forcing you to reach far forward to wash hands.',
          'Reusing old supply lines when installing a new faucet. Always buy fresh, braided stainless steel supply hoses.',
        ],
        paragraphs: [],
      },
      {
        heading: 'Conclusion',
        paragraphs: [
          'Your kitchen faucet is a centerpiece of home convenience. By matching it to your sink configuration, selecting a reliable ceramic disc valve, choosing a quality finish, and verifying dimensions, you will enjoy a leak-free, functional fixture that enhances your kitchen experience. If you are uncomfortable with plumbing connections, hiring a licensed plumber ensures a fast, watertight installation.',
        ],
      },
    ],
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

export const slugify = (text: string): string => {
  return text
    .toString()
    .toLowerCase()
    .replace(/\s+/g, '-') // Replace spaces with -
    .replace(/[^\w\-]+/g, '') // Remove all non-word chars
    .replace(/\-\-+/g, '-') // Replace multiple - with single -
    .replace(/^-+/, '') // Trim - from start of text
    .replace(/-+$/, ''); // Trim - from end of text
};

export function getTipBySlug(slug: string): Tip | undefined {
  return tips.find((tip) => slugify(tip.title) === slug);
}

export function getAllTipSlugs(): string[] {
  return tips.map((tip) => slugify(tip.title));
}
