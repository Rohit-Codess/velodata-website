import type { Service, Testimonial, FAQ, Company, NavItem, ContactInfo, SocialLink } from '../types';

export const navItems: NavItem[] = [
  { id: 'home', label: 'Home', href: '/' },
  { id: 'about', label: 'About', href: '/about' },
  { id: 'services', label: 'Services', href: '/services' },
  { id: 'careers', label: 'Careers', href: '/careers' },
  { id: 'faq', label: 'FAQ/Policies', href: '/faq' },
  { id: 'contact', label: 'Contact', href: '/contact' },
];

export const services: Service[] = [
  {
    id: 'big-data',
    title: 'Big Data Analytics',
    description: 'Transform your data into actionable insights with our advanced analytics solutions.',
    icon: 'BarChart3',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    id: 'permanent-hiring',
    title: 'Permanent Hiring',
    description: 'We excel in employing the right individuals for long-term, indefinite company positions.',
    icon: 'Users',
    color: 'bg-green-50 text-green-600',
  },
  {
    id: 'contract-staffing',
    title: 'Contract Staffing',
    description: 'We recruit individuals for fixed-duration positions, typically to fulfill specific projects.',
    icon: 'UserCheck',
    color: 'bg-orange-50 text-orange-600',
  },
  {
    id: 'statutory-compliance',
    title: 'Statutory Compliance',
    description: 'Ensure your business meets all regulatory requirements with our compliance expertise.',
    icon: 'Shield',
    color: 'bg-purple-50 text-purple-600',
  },
  {
    id: 'background-verification',
    title: 'Background Verification',
    description: 'Comprehensive background checks to ensure the integrity of your hiring process.',
    icon: 'Search',
    color: 'bg-red-50 text-red-600',
  },
  {
    id: 'hr-outsourcing',
    title: 'HR Outsourcing',
    description: 'Complete HR solutions to streamline your human resource management processes.',
    icon: 'Building2',
    color: 'bg-indigo-50 text-indigo-600',
  },
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Andrira Hens',
    role: 'UI/UX Designer',
    review: 'One of the best company in India for job seekers, Thanks Velodata to help me in searching the best company as per my profile.',
    rating: 5,
  },
  {
    id: '2',
    name: 'Michael Doe',
    role: 'Full Stack Developer',
    review: 'Velodata provided exceptional service and support throughout my job search.Their team was cared about finding the right fit for me.',
    rating: 4,
  },
  {
    id: '3',
    name: 'Neelam Jhaia',
    role: 'PHP Developer',
    review: 'Outstanding service and professional approach. Velodata helped me find my dream job quickly and efficiently.',
    rating: 5,
  },
];

export const faqs: FAQ[] = [
  {
    id: '1',
    question: 'What services does Velodata offer?',
    answer: 'Velodata offers comprehensive recruitment solutions including permanent hiring, contract staffing, big data analytics, statutory compliance, background verification, and HR outsourcing services.',
  },
  {
    id: '2',
    question: 'Do you conduct background candidate checks?',
    answer: 'Yes, we conduct thorough background verification for all candidates including employment history, education verification, criminal background checks, and reference checks to ensure quality placements.',
  },
  {
    id: '3',
    question: 'How do you support beyond initial hiring?',
    answer: 'We provide ongoing support including post-placement follow-ups, performance monitoring, replacement guarantees, and continuous consultation to ensure long-term success.',
  },
  {
    id: '4',
    question: 'How do you ensure diversity and inclusivity?',
    answer: 'We have strict diversity and inclusion policies, maintain diverse talent pools, use bias-free recruitment processes, and actively promote equal opportunities across all placements.',
  },
  {
    id: '5',
    question: 'Do I get a dedicated account manager?',
    answer: 'Yes, every client is assigned a dedicated account manager who understands your specific requirements and provides personalized attention throughout the recruitment process.',
  },
  {
    id: '6',
    question: 'Can you share some client references with us?',
    answer: 'We work with 50+ internationally renowned companies. We can provide relevant client references and case studies upon request while maintaining confidentiality agreements.',
  },
  {
    id: '7',
    question: 'Do you work only in the IT Sector?',
    answer: 'While we have strong expertise in IT and technology sectors, we also serve various industries including finance, healthcare, manufacturing, retail, and emerging technology sectors.',
  },
  {
    id: '8',
    question: 'Do you offer any additional services beyond HR?',
    answer: 'Yes, we offer big data analytics, business consulting, statutory compliance, and digital transformation services to help businesses optimize their operations beyond just recruitment.',
  },
];

export const companies: Company[] = [
  { id: '1', name: 'Quest Global', logo: '/images/companies/quest.png', alt: 'Quest Global' },
  { id: '2', name: 'ESAF', logo: '/images/companies/esaf.png', alt: 'ESAF' },
  { id: '3', name: 'H&R Block', logo: '/images/companies/hr-block.png', alt: 'H&R Block' },
  { id: '4', name: 'McLaren', logo: '/images/companies/mclaren.png', alt: 'McLaren' },
  { id: '5', name: 'Tech Mahindra', logo: '/images/companies/tech-mahindra.png', alt: 'Tech Mahindra' },
  { id: '6', name: 'Infosys', logo: '/images/companies/infosys.png', alt: 'Infosys' },
];

export const contactInfo: ContactInfo = {
  address: 'Whitefield, Bangalore - 560066 | INDIA',
  phone: '+91-9876543210',
  email: 'info@velodata.in',
  hours: 'Mon - Sat : 9:30am - 6:30pm',
};

export const socialLinks: SocialLink[] = [
  { id: 'facebook', name: 'Facebook', url: '#', icon: 'Facebook' },
  { id: 'instagram', name: 'Instagram', url: '#', icon: 'Instagram' },
  { id: 'linkedin', name: 'LinkedIn', url: '#', icon: 'Linkedin' },
  { id: 'youtube', name: 'YouTube', url: '#', icon: 'Youtube' },
  { id: 'whatsapp', name: 'WhatsApp', url: '#', icon: 'MessageCircle' },
];

export const whyChooseUsPoints = [
  {
    id: '1',
    title: 'Extensive Industry Experience',
    description: 'With over 4 years in the industry, we boast a proven track record of success.',
    icon: 'TrendingUp',
  },
  {
    id: '2',
    title: 'Dedicated Team of Recruiters',
    description: 'Our team comprises 15+ experienced recruiters committed to finding the best talent for your needs.',
    icon: 'Users',
  },
  {
    id: '3',
    title: 'International Clientele Reach',
    description: 'Having served 50+ clients across the globe, we offer a breadth of experience and understanding.',
    icon: 'Globe',
  },
  {
    id: '4',
    title: 'Rich Internal Database',
    description: 'Access to extensive talent pools and data-driven insights for optimal recruitment outcomes.',
    icon: 'Database',
  },
];

export const talentHiringPoints = [
  {
    id: '1',
    title: 'Personalized Attention',
    description: 'Whether you have questions, need updates, or require assistance, your dedicated account manager is always available to provide support and guidance.',
    icon: 'Heart',
  },
  {
    id: '2',
    title: 'Understanding Your Needs',
    description: 'We follow a tailored approach to recruitment as per the unique needs of your organization hiring plan.',
    icon: 'Target',
  },
  {
    id: '3',
    title: 'Proactive Problem-solving',
    description: 'Proactively addresses any issues or concerns offering solutions and support every step of the way.',
    icon: 'Lightbulb',
  },
];
