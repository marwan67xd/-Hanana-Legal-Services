// EDITABLE CONTENT - Update this file to change website content
// All text, services, FAQs, and team information are stored here

export const firmData = {
  name: 'Hanana Legal Services',
  tagline: 'Professional Legal Advice, Bangkok Legal Consulting with Experience',
  
  // Contact information
  contact: {
    address: '9 Soi Rama 9 (26), Thongphasit, Rama IX Rd, Huamark, Bang Kapi, Bangkok 10240',
    phone: '+66 66 165 1666',
    phoneDisplay: '066 165 1666',
    email: 'hananalegalservices@gmail.com',
    website: 'www.thailawyerbkk.com',
    whatsapp: '+66661651666',
    line: 'hananalegal', // Add your LINE ID here
    facebook: 'HananaLegalServices',
    instagram: 'HananaLegalServices',
    googleMapsUrl: 'https://www.google.com/maps/dir//9,+Soi+Rama9+(26)+(Thongphasit,+2+Rama+IX+Rd,+Huamark,+Bang_Kapi,+Bangkok+10240/data=!4m6!4m5!1m1!4e2!1m2!1m1!1s0x311d61d2c1a24aaf:0xc2b60c85c38e9164?entry=s&ved=1t:269504&ictx=111',
  },

  // Services offered
  services: [
    {
      id: 'criminal',
      title: 'Criminal Case',
      description: 'Professional litigation and defense for criminal matters',
      icon: 'Scale',
      featured: false,
    },
    {
      id: 'civil',
      title: 'Civil Case',
      description: 'Trade and intellectual property disputes resolution',
      icon: 'FileText',
      featured: false,
    },
    {
      id: 'labor',
      title: 'Labor Case',
      description: 'Expert handling of labor disputes and employment law',
      icon: 'Users',
      featured: false,
    },
    {
      id: 'family',
      title: 'Family Case',
      description: 'Comprehensive family law services',
      icon: 'Heart',
      featured: false,
    },
    {
      id: 'visa-work-permit',
      title: 'Visa & Work Permit',
      description: 'Assistance with visa applications and work permits',
      icon: 'Passport',
      featured: false,
    },
    {
      id: 'company-registration',
      title: 'Thailand BOI & Company Registration',
      description: 'Hanana Legal Services will provide you with consultation and guidance to help determine what form of business setup you need in order to operate your business in Thailand, by reference to the Foreign Business Law. Armed with a team of well-rounded lawyers, we aim to empower each client starting a business in Thailand.',
      icon: 'Building2',
      featured: true, // Highlighted as main service for foreign clients
    },
  ],

  // Business setup steps for foreign clients
  // `icon` must match a lucide-react icon name (see ServiceCard for the same pattern)
  businessSteps: [
    {
      step: 1,
      title: 'Initial Consultation',
      description: 'Discuss your business goals and legal requirements with our experts',
      icon: 'MessageSquare',
    },
    {
      step: 2,
      title: 'Business Structure',
      description: 'Determine the optimal business entity structure under Thai law',
      icon: 'GitBranch',
    },
    {
      step: 3,
      title: 'Company Registration',
      description: 'Complete registration with the Department of Business Development',
      icon: 'FileCheck',
    },
    {
      step: 4,
      title: 'Visa & Work Permit',
      description: 'Obtain necessary visas and work permits for foreign staff',
      icon: 'Briefcase',
    },
    {
      step: 5,
      title: 'Monthly Compliance',
      description: 'Ongoing accounting, tax filing, and regulatory compliance',
      icon: 'CalendarCheck',
    },
  ],

  // Full legal services list
  // `icon` must match a lucide-react icon name
  fullServices: [
    { label: 'Company Registration', icon: 'Building2' },
    { label: 'Monthly Clearance', icon: 'Calculator' },
    { label: 'Visa & Immigration', icon: 'Plane' },
    { label: 'BOI Promotion', icon: 'Award' },
    { label: 'Notary Public Services', icon: 'PenTool' },
    { label: 'Legalization Service', icon: 'Stamp' },
    { label: 'Asset Tracing & Enforcement of Judgments', icon: 'Search' },
    { label: 'Contracts & Legal Transactions', icon: 'FileSignature' },
    { label: 'Accounting & Tax Planning', icon: 'Landmark' },
    { label: 'Property Services', icon: 'Home' },
    { label: 'Marriage Registration for Foreigners', icon: 'HeartHandshake' },
  ],

  // FAQs - mark answers as general information
  faqs: [
    {
      id: 1,
      question: 'Can a foreigner own a company in Thailand?',
      answer: 'Under Thai law, foreign ownership restrictions apply depending on the business activity. The Foreign Business Act categorizes businesses into three lists with different ownership requirements. Some businesses allow 100% foreign ownership with BOI promotion, while others require Thai majority ownership. This is general information; specific advice depends on your business type.',
    },
    {
      id: 2,
      question: 'What is BOI?',
      answer: 'The Board of Investment (BOI) is a Thai government agency that promotes investment in Thailand. BOI promotion offers incentives such as tax holidays, import duty exemptions, and relaxed foreign ownership restrictions for eligible businesses. Eligibility depends on the business activity and investment amount.',
    },
    {
      id: 3,
      question: 'How long does company registration take?',
      answer: 'Company registration typically takes 3-5 business days once all required documents are prepared and submitted. This timeline may vary depending on the complexity of the business structure and government processing times.',
    },
    {
      id: 4,
      question: 'Which visa do I need to work in Thailand?',
      answer: 'Foreigners working in Thailand generally need a Non-Immigrant B visa (Business Visa) to obtain a work permit. The specific visa category depends on your employment type, duration, and employer sponsorship. Visa requirements are subject to change; consult with immigration authorities or legal counsel for current requirements.',
    },
  ],

  // Team placeholders - EDIT WITH REAL INFORMATION
  team: [
    {
      id: 1,
      name: 'Add Attorney Name',
      role: 'Managing Partner',
      specialization: 'Corporate Law',
      experience: 'Add years of experience',
      image: '/images/lawyer.jpg', // Replace with actual photo
    },
    // Add more team members as needed
  ],

  // Testimonials placeholders - EDIT WITH REAL TESTIMONIALS
  testimonials: [
    {
      id: 1,
      name: 'Add Client Name',
      company: 'Add Company Name',
      text: 'Add testimonial text here describing the client experience with Hanana Legal Services.',
    },
    // Add more testimonials as needed
  ],

  // Statistics placeholders - EDIT WITH REAL NUMBERS
  stats: {
    yearsExperience: 0, // Add actual years
    clientsServed: 0, // Add actual number
    casesWon: 0, // Add actual percentage or number
    companiesRegistered: 0, // Add actual number
  },

  // SEO keywords
  seoKeywords: [
    'Bangkok lawyer',
    'Thailand company registration',
    'BOI Thailand',
    'work permit Thailand',
    'visa lawyer Bangkok',
    'foreign business law Thailand',
    'Hanana Legal Services',
  ],
};

export type FirmData = typeof firmData;
