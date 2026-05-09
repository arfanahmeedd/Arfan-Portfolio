import React from 'react';
import { 
  Project, 
  Service, 
  Award, 
  FAQItem, 
  GalleryItem,
  Experience
} from './types';

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Aether OS',
    category: 'PRODUCT DESIGN',
    imageUrl: 'https://picsum.photos/seed/aether/1200/800',
    description: 'Next-generation spatial operating system interface focusing on minimalist interaction paradigms.'
  },
  {
    id: '2',
    title: 'Kinetix Branding',
    category: 'IDENTITY',
    imageUrl: 'https://picsum.photos/seed/kinetix/1200/800',
    description: 'Visual identity for a high-performance athletic tech startup based in Berlin.'
  },
  {
    id: '3',
    title: 'Nova App',
    category: 'PRODUCT DESIGN',
    imageUrl: 'https://picsum.photos/seed/nova/1200/800',
    description: 'A revolutionary mental wellness application using biometric feedback and generative soundscapes.'
  },
  {
    id: '4',
    title: 'Monolith VR',
    category: 'CREATIVE DIRECTION',
    imageUrl: 'https://picsum.photos/seed/monolith/1200/800',
    description: 'Architectural visualization and creative strategy for an immersive digital gallery.'
  },
  {
    id: '5',
    title: 'Social Media Poster I',
    category: 'SOCIAL MEDIA',
    imageUrl: 'https://i.pinimg.com/474x/69/1b/9a/691b9a504f9736cb9ef554c39706f53e.jpg',
    description: 'Strategic visual content designed for high-impact social media engagement.'
  },
  {
    id: '6',
    title: 'Social Media Poster II',
    category: 'SOCIAL MEDIA',
    imageUrl: 'https://i.pinimg.com/1200x/5a/45/29/5a452943d6fe1aa041972ede4c9bb75b.jpg',
    description: 'Premium editorial-style social media graphics for brand storytelling.'
  },
  {
    id: '7',
    title: 'Social Media Poster III',
    category: 'SOCIAL MEDIA',
    imageUrl: 'https://i.pinimg.com/736x/d9/fb/11/d9fb11556c43055db1eaf0a101169c7c.jpg',
    description: 'Minimalist and modern social media poster design for digital campaigns.'
  },
  {
    id: '8',
    title: 'Social Media Poster IV',
    category: 'SOCIAL MEDIA',
    imageUrl: 'https://i.pinimg.com/736x/a8/d8/36/a8d836f5d090fdf83e2b2c3bdcf0e3cd.jpg',
    description: 'Creative direction and visual identity for social media presence.'
  },
  {
    id: '9',
    title: 'Social Media Poster V',
    category: 'SOCIAL MEDIA',
    imageUrl: 'https://picsum.photos/seed/poster5/1200/800',
    description: 'High-fidelity multimedia content for strategic brand communication.'
  }
];

export const SERVICES: Service[] = [
  {
    id: 's1',
    title: 'Industrial Sustainability',
    description: 'Technical expertise in Effluent Treatment Plants (ETP) and environmental compliance systems for the textile industry.',
    tags: ['ETP', 'Compliance', 'Sustainability'],
    icon: 'compass'
  },
  {
    id: 's2',
    title: 'Fashion Graphic Design',
    description: 'Aesthetic narratives for high-end apparel, blending streetwear culture with avant-garde visual expressions.',
    tags: ['Apparel', 'Print', 'Culture'],
    icon: 'shirt'
  },
  {
    id: 's3',
    title: 'Brand Identity',
    description: 'Crafting distinctive visual identities that resonate with market innovators and forward-thinking founders.',
    tags: ['Logo Design', 'Guidelines', 'Identity'],
    icon: 'sparkles'
  },
  {
    id: 's4',
    title: 'Creative Strategy',
    description: 'Holistic vision and execution of high-end digital campaigns and interactive experiences.',
    tags: ['Vision', 'Narrative', 'Execution'],
    icon: 'layout'
  },
  {
    id: 's5',
    title: 'Research Work',
    description: 'In-depth industrial research and analysis focusing on textile evolution and sustainable manufacturing paradigms.',
    tags: ['Analysis', 'Textile', 'Innovation'],
    icon: 'compass'
  }
];

export const AWARDS: Award[] = [
  { id: 'a1', title: 'Awwwards Site of the Year', year: '2024', organization: 'Awwwards' },
  { id: 'a2', title: 'Red Dot: Best of the Best', year: '2023', organization: 'Red Dot' },
  { id: 'a3', title: 'FWA of the Month', year: '2023', organization: 'FWA' },
  { id: 'a4', title: 'Behance Featured: Product Design', year: '2024', organization: 'Adobe' }
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'f1',
    question: 'What is your typical project timeline?',
    answer: 'Most comprehensive branding and product design projects span 6 to 12 weeks, depending on the scope and complexity of requirements.'
  },
  {
    id: 'f2',
    question: 'Do you work with early-stage startups?',
    answer: 'Absolutely. We specialize in helping founders transition from MVP to a polished, premium market presence.'
  },
  {
    id: 'f3',
    question: 'How do you incorporate AI into your workflow?',
    answer: 'We use generative tools for rapid ideation, conceptual visualization, and streamlining repetitive design tasks to focus on strategy.'
  }
];

export const GALLERY: GalleryItem[] = [
  { id: 'g1', url: 'https://picsum.photos/seed/fashion1/800/1000', category: 'social' },
  { id: 'g2', url: 'https://picsum.photos/seed/fashion2/800/1000', category: 'social' },
  { id: 'g3', url: 'https://picsum.photos/seed/design1/800/1000', category: 'social' },
  { id: 'g4', url: 'https://picsum.photos/seed/design2/800/1000', category: 'social' },
  { id: 'g5', url: 'https://picsum.photos/seed/minimal1/800/1000', category: 'social' },
  { id: 'g6', url: 'https://picsum.photos/seed/minimal2/800/1000', category: 'social' },
  { id: 'g7', url: 'https://picsum.photos/seed/tech1/800/1000', category: 'social' },
  { id: 'g8', url: 'https://picsum.photos/seed/tech2/800/1000', category: 'social' },
  { id: 'g9', url: 'https://picsum.photos/seed/art1/800/1000', category: 'social' },
  { id: 'g10', url: 'https://picsum.photos/seed/art2/800/1000', category: 'social' },
  { id: 'g11', url: 'https://picsum.photos/seed/creative1/800/1000', category: 'social' }
];

export const EXPERIENCES: Experience[] = [
  {
    id: 'e0.00',
    role: 'Founder',
    company: 'Ghash',
    logoUrl: 'https://picsum.photos/seed/ghash/400/400',
    period: '2024 - Present',
    description: 'Founded and leading a sustainable clothing brand dedicated to eco-friendly fashion and ethical production practices. Overseeing brand strategy, product design, and community engagement to promote conscious consumerism.',
    achievements: [
      'Established a sustainable supply chain focusing on organic and recycled materials.',
      'Developed the brand identity and creative direction for seasonal collections.',
      'Launched digital marketing campaigns that grew the brand\'s community and awareness.'
    ]
  },
  {
    id: 'e0.0',
    role: 'Deputy Secretary',
    company: 'CTEC Career Club - CCC',
    logoUrl: 'https://picsum.photos/seed/ctec/400/400',
    location: 'Chattogram, Bangladesh',
    type: 'Part-time',
    period: 'Nov 2025 - Present',
    description: 'Leading the video and graphics division to strengthen the club\'s visual presence and strategic communication. Responsible for overseeing multimedia content creation and ensuring cohesive branding across all club initiatives and events.',
    achievements: [
      'Managing and overseeing the club’s video and graphics division to support branding and promotions.',
      'Creating engaging multimedia content for events, campaigns, and official communication.',
      'Collaborating with executive members to enhance the club’s visual identity.',
      'Ensuring timely delivery of creative assets and contributing to strategic communication efforts.',
      'Supporting club initiatives through content planning, design, and technical execution.'
    ]
  },
  {
    id: 'e0.1',
    role: 'Assistant Secretary',
    company: 'CTEC English Club',
    logoUrl: 'https://picsum.photos/seed/english/400/400',
    location: 'Bangladesh · Hybrid',
    type: 'Part-time',
    period: 'Nov 2024 - Present',
    description: 'Empowering Bangla-medium university students to excel in English-medium academic environments by providing a supportive, immersive on-campus platform. As Assistant Secretary, I lead initiatives that facilitate seamless linguistic transitions and enhance overall English proficiency through structured programs and community engagement.',
    achievements: [
      'Facilitated the transition of Bangla-medium students to English-medium university curricula through targeted support programs.',
      'Orchestrated on-campus events and workshops designed to enhance English language proficiency in a peer-led environment.',
      'Collaborated with club leadership to develop strategic initiatives that foster a bilingual academic culture on campus.'
    ]
  },
  {
    id: 'e0',
    role: 'Executive of Marketing and Sales',
    company: 'M/S Mohammad A.E Engineer',
    logoUrl: 'https://picsum.photos/seed/engineer/400/400',
    location: 'Dhaka, Bangladesh · Hybrid',
    type: 'Part-time',
    period: 'Oct 2024 - Present',
    description: 'Contributing to layout planning, design, and project coordination for sustainable wastewater solutions. Assist in preparing detailed certification documents for the Department of Environment of Bangladesh (DoE) and help ensure full compliance with national environmental regulations.',
    achievements: [
      'Contributing to layout planning and design for sustainable wastewater solutions.',
      'Project coordination for environmental compliance.',
      'Preparing detailed certification documents for the Department of Environment of Bangladesh (DoE).'
    ]
  },
  {
    id: 'e0.5',
    role: 'Brand Designer and Consultant',
    company: 'Digital Resolution',
    logoUrl: 'https://media.discordapp.net/attachments/1411730278417960970/1423778962013950033/DR-logo.png?ex=699d6abd&is=699c193d&hm=d907acf661c4ba7204618a28368f64b9d549abab88d82792635344108c783dbe&=&format=webp&quality=lossless&width=834&height=834',
    location: 'Dubai, United Arab Emirates · Remote',
    type: 'Part-time',
    period: 'Apr 2024 - Present',
    description: 'Leading the creative strategy and brand development for a diverse portfolio of international clients. Specializing in crafting cohesive visual identities and high-impact digital marketing campaigns that drive brand recognition and market growth in the UAE region and beyond.',
    achievements: [
      'Developed and executed comprehensive brand guidelines for multiple digital-first startups.',
      'Collaborated with marketing teams to design high-fidelity visual assets for cross-channel campaigns.',
      'Consulted on digital strategy and visual storytelling to enhance online presence and user engagement.'
    ]
  },
  {
    id: 'e0.6',
    role: 'Brand Designer',
    company: 'The Markers IT',
    logoUrl: 'https://picsum.photos/seed/markers/400/400',
    period: 'May 2024 - Jan 2026',
    description: 'Crafted compelling brand identities and visual systems for a variety of digital products and services. Focused on creating cohesive design languages that bridge the gap between technical functionality and user-centric aesthetics.',
    achievements: [
      'Designed and implemented comprehensive brand identities for multiple IT solutions and software products.',
      'Collaborated with development teams to ensure visual consistency across web and mobile platforms.',
      'Produced high-quality marketing collateral and digital assets to support product launches and brand awareness.'
    ]
  }
];
