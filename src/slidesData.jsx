import {
  BadgeCheck,
  BarChart3,
  CalendarDays,
  CheckCircle2,
  Compass,
  Crown,
  Gem,
  LockKeyhole,
  Megaphone,
  Network,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
  Users
} from 'lucide-react';

export const gymListings = [
  {
    id: 'ironworks',
    name: 'Iron Works Performance',
    city: 'Indiranagar, Bangalore',
    tier: 'VØLT Verified',
    tierKind: 'verified',
    score: 86,
    rating: '4.9',
    reviews: 47,
    tags: ['Powerlifting', '91% retention', '24hr access'],
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=900&q=85'
    ],
    about: 'A serious strength facility with sharp operations, structured coaching, and a member culture built around consistency.',
    highlights: ['Competition-grade strength floor', 'Documented onboarding journey', 'Community meets and skill clinics']
  },
  {
    id: 'forge',
    name: 'The Forge Fitness',
    city: 'Bandra West, Mumbai',
    tier: 'VØLT Certified Preview',
    tierKind: 'certified',
    score: 94,
    rating: '5.0',
    reviews: 63,
    tags: ['Accelerator cohort', 'Award preview', 'Top rated'],
    image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1576678927484-cc907957088c?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=85'
    ],
    about: 'A concept preview of how a VØLT Certified gym would appear after completing the Accelerator cohort and passing the award-style review.',
    highlights: ['Accelerator cohort graduate', 'Founder story and walkthrough eligible', 'Award badge shown only after final review']
  },
  {
    id: 'motion',
    name: 'Motion Lab',
    city: 'Alwarpet, Chennai',
    tier: 'VØLT Verified',
    tierKind: 'verified',
    score: 81,
    rating: '4.8',
    reviews: 39,
    tags: ['Functional', 'High retention', 'Community'],
    image: 'https://images.unsplash.com/photo-1558611848-73f7eb4001a1?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1558611848-73f7eb4001a1?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=900&q=85'
    ],
    about: 'A polished training studio with strong member programming, social proof, and enough operational discipline to scale.',
    highlights: ['Weekly community events', 'Clear trainer accountability', 'Premium visual identity']
  },
  {
    id: 'elevate',
    name: 'Elevate Training Co.',
    city: 'Koramangala, Bangalore',
    tier: 'VØLT Listed',
    tierKind: 'listed',
    score: 74,
    rating: '4.6',
    reviews: 31,
    tags: ['Conversion-ready web presence', 'Good social proof', 'Functional'],
    image: 'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1534258936925-c58bed479fcb?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=900&q=85'
    ],
    about: 'A qualified VØLT Listed gym with credible reviews, clean digital presence, and a clear place to convert people who search for the gym.',
    highlights: ['Proper web presence in place', 'Eligible for future editorial review', 'No automatic social shoutout promised']
  },
  {
    id: 'peak',
    name: 'Peak Athletic Club',
    city: 'Jubilee Hills, Hyderabad',
    tier: 'VØLT Listed',
    tierKind: 'listed',
    score: 71,
    rating: '4.5',
    reviews: 28,
    tags: ['Search-to-signup path', 'Premium area', 'Strength'],
    image: 'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1534368420009-621bfab424a8?auto=format&fit=crop&w=900&q=85'
    ],
    about: 'A normal VØLT listing: credible enough to be discovered in the network, but not yet carrying the stronger Verified operating badge.',
    highlights: ['Network listing active', 'Search-to-signup journey reviewed', 'Needs deeper SOP and retention review for Verified']
  },
  {
    id: 'prime',
    name: 'Prime Athletic',
    city: 'Powai, Mumbai',
    tier: 'VØLT Verified',
    tierKind: 'verified',
    score: 84,
    rating: '4.8',
    reviews: 52,
    tags: ['Corporate', 'CRM in place', 'Premium'],
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1400&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1571388208497-71bedc66e932?auto=format&fit=crop&w=900&q=85'
    ],
    about: 'A Verified operator with strong business systems, cleaner lead management, and a more mature brand presence than a normal listing.',
    highlights: ['CRM-backed lead handling', 'Structured staff roles', 'Priority placement eligible']
  }
];

export const slides = [
  {
    id: 'cover',
    type: 'cover',
    eyebrow: "India's First Curated Fitness Network",
    title: 'VØLT',
    subtitle: 'We curate the gyms worth discovering.',
    image: 'https://images.unsplash.com/photo-1517963628607-235ccdd5476c?auto=format&fit=crop&w=1800&q=85'
  },
  {
    id: 'problem',
    type: 'statement',
    eyebrow: 'The Problem',
    title: 'The fitness industry has a perception problem.',
    subtitle: 'Not a demand problem.',
    quote: 'Today, your gym is competing on price and proximity, not on the quality you have actually built.',
    points: [
      { icon: Search, title: 'Discovery is broken', text: 'Good gyms look identical to average ones online.' },
      { icon: ShieldCheck, title: 'Premium is unprotected', text: 'Anyone can claim quality without proving it.' },
      { icon: Users, title: 'Retention is fragile', text: 'Members leave when nothing makes them belong.' }
    ]
  },
  {
    id: 'truth',
    type: 'contrast',
    eyebrow: 'The Hidden Truth',
    title: 'Nobody fixes the system.',
    leftTitle: 'What exists today',
    left: ['Aggregators sell discounts', 'SaaS sells tools', 'Agencies sell campaigns'],
    rightTitle: 'What gyms actually need',
    right: ['Positioning that protects value', 'Operating systems that create consistency', 'Community that keeps members coming back'],
    footer: 'Gyms do not fail because people stop wanting fitness. They fail because positioning, systems, and retention are left unsupported.'
  },
  {
    id: 'intro',
    type: 'splitHero',
    eyebrow: 'Introducing VØLT',
    title: 'A quality-controlled network of fitness businesses.',
    body: 'Not a marketplace. Not lead generation. Not another SaaS dashboard. VØLT is a curated fitness ecosystem where a gym listing is earned, reviewed, and protected.',
    quote: 'If you are on VØLT, it means something.',
    image: 'https://images.unsplash.com/photo-1570829460005-c840387bb1ca?auto=format&fit=crop&w=1200&q=85'
  },
  {
    id: 'pillars',
    type: 'pillars',
    eyebrow: 'What VØLT Does',
    title: 'Status, proof, and belonging for serious operators.',
    pillars: [
      { icon: Gem, title: 'Earn premium discovery', text: 'Become a curated destination only after your digital presence and operating quality clear the bar.' },
      { icon: BarChart3, title: 'Run like a modern business', text: 'SOPs, staffing clarity, CRM discipline, and growth playbooks.' },
      { icon: Network, title: 'Keep members through belonging', text: 'Events, identity, and community infrastructure that discounts cannot copy.' }
    ],
    quote: 'We do not bring traffic to gyms. We make gyms worth discovering.'
  },
  {
    id: 'tiers',
    type: 'tiers',
    eyebrow: 'The VØLT Standard',
    title: 'A badge has value only when access is controlled.',
    tiers: [
      {
        icon: BadgeCheck,
        name: 'VØLT Listed',
        label: 'This gym clears the entry standard.',
        requirements: ['Clear search-to-signup path', '4+ Google rating', '20+ credible reviews', 'Complete Google profile', 'Active social presence'],
        perks: ['Appears in the VØLT network', 'Eligible for editorial shoutouts', 'Visibility only when the gym is worth featuring']
      },
      {
        icon: ShieldCheck,
        name: 'VØLT Verified',
        label: 'This gym is professionally run.',
        requirements: ['Clear SOPs', 'Structured staffing', 'CRM or operating system', 'Community engagement', 'Strong conversion and brand hygiene'],
        perks: ['Priority placement', 'Verified trust badge', 'Growth playbooks', 'City campaign features']
      },
      {
        icon: Crown,
        name: 'VØLT Certified',
        label: 'The future benchmark award.',
        requirements: ['Not publicly launched yet', 'Reserved for VØLT Accelerator cohort gyms', 'Full business evaluation', 'Operations, brand, member experience, and retention audit'],
        perks: ['Award-style recognition', 'Premium walkthrough and founder story', 'Certified badge only after cohort review', 'Elite network access']
      }
    ]
  },
  {
    id: 'why',
    type: 'benefits',
    eyebrow: 'Why Gyms Care',
    title: 'The gym wins when the market can see the difference.',
    benefits: [
      { icon: Compass, title: 'Visibility with taste', text: 'Move from just another gym to a curated destination, without cheapening the brand.' },
      { icon: LockKeyhole, title: 'Retention engine', text: 'Members who belong to something have fewer reasons to disappear.' },
      { icon: Target, title: 'Positioning power', text: 'Stand out without discounting and become the known gym in your area.' },
      { icon: Sparkles, title: 'System clarity', text: 'We show what is missing, what is broken, and what to fix next.' }
    ]
  },
  {
    id: 'community',
    type: 'event',
    eyebrow: 'The Community Angle',
    title: 'Your gym becomes part of something bigger.',
    body: 'Cross-gym competitions, workshops, city-level campaigns, member representation, and premium fitness culture make VØLT feel like a movement, not a directory.',
    stats: [
      { value: 'Events', label: 'Community meets and competitions' },
      { value: 'Identity', label: 'Members represent their gym' },
      { value: 'Culture', label: 'Fitness businesses rise together' }
    ],
    events: [
      { date: 'APR 12', title: 'VØLT Open Power Meet', gym: 'Iron Works Performance', city: 'Bangalore', type: 'Competition' },
      { date: 'MAY 04', title: 'Hyrox Simulation Night', gym: 'The Forge Fitness', city: 'Mumbai', type: 'Members only' },
      { date: 'MAY 18', title: 'Founder Table: Retention Systems', gym: 'Prime Athletic', city: 'Mumbai', type: 'Operator salon' },
      { date: 'JUN 02', title: 'City Team Throwdown', gym: 'Motion Lab', city: 'Chennai', type: 'Cross-gym event' }
    ],
    image: 'https://images.unsplash.com/photo-1594737625785-a6cbdabd333c?auto=format&fit=crop&w=1400&q=85'
  },
  {
    id: 'listings',
    type: 'listings',
    eyebrow: 'Platform Preview',
    title: 'The listing becomes the status signal.',
    subtitle: 'Listed, Verified, and Certified Preview cards show how VØLT separates credible gyms from benchmark operators.',
    listings: gymListings
  },
  {
    id: 'launch',
    type: 'launch',
    eyebrow: 'The Launch',
    title: 'Opening with 500 founding gyms.',
    subtitle: 'Early partners get founding-batch positioning, sharper evaluation, and first-mover credibility in their city. Promotion is curated, not guaranteed.',
    steps: [
      { icon: CalendarDays, title: 'Application', text: 'Gyms apply with a ₹2,100 evaluation fee. The fee is waived for selected gyms pre-evaluated by a VØLT inspector.' },
      { icon: CheckCircle2, title: 'Tier mapping', text: 'We review where search traffic converts, Google presence, social proof, operations, and member experience before assigning eligibility.' },
      { icon: Megaphone, title: 'Curated rollout', text: 'Qualified gyms enter the network. Editorial features and social mentions happen only when the gym deserves the spotlight.' }
    ],
    cities: ['Bangalore', 'Mumbai', 'Chennai', 'Hyderabad', 'Kochi', 'Delhi NCR'],
    quote: 'The question is not whether you can join. It is whether you qualify.'
  },
  {
    id: 'close',
    type: 'final',
    eyebrow: 'Next Step',
    title: 'Fill the VØLT Intent Form.',
    subtitle: 'If someone searches your gym right now, where do you convert them? We review that journey, your social proof, operating quality, and tier eligibility before prioritizing onboarding.',
    quote: 'We are building the most trusted fitness network in India. You can either be early, or compete with those who are.',
    cta: 'Apply for Evaluation',
    points: ['Top-tier gyms convert search traffic', '₹2,100 application fee', 'Certified reserved for Accelerator'],
    icon: Trophy
  }
];
