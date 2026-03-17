export interface FirmInfo {
  name: string;
  tagline: string;
  description: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  mapUrl: string;
  firmRegNo: string;
  yearsExperience: number;
  clientsServed: number;
  returnsFiledYearly: number;
  auditsConducted: number;
  workingHours: {
    weekdays: string;
    saturday: string;
  };
  socialLinks: {
    linkedin: string;
    facebook: string;
    twitter: string;
  };
  heroImage: string;
  logo: string;
}

export interface Service {
  id?: string;
  name: string;
  description: string;
  icon: string;
  category: 'Tax' | 'GST' | 'Audit' | 'Registration' | 'Advisory';
  isAvailable: boolean;
  sortOrder: number;
  createdAt?: any;
}

export interface TeamMember {
  id?: string;
  name: string;
  designation: string;
  qualifications: string[];
  membershipNo: string;
  experience: number;
  specializations: string[];
  photo: string;
  isVisible: boolean;
  sortOrder: number;
  createdAt?: any;
}

export interface Testimonial {
  id?: string;
  clientName: string;
  company: string;
  comment: string;
  rating: number;
  serviceType: string;
  isVisible: boolean;
  createdAt?: any;
}

// ─── DEFAULT DATA ──────────────────────────────────────────

export const DEFAULT_FIRM: FirmInfo = {
  name: 'Kumar & Associates',
  tagline: 'Your Trusted Financial Partners Since 2005',
  description: 'Kumar & Associates is a leading Chartered Accountancy firm based in Hyderabad, offering comprehensive financial services to individuals, businesses, and corporations. With over 18 years of experience, our team of qualified CAs and financial experts provides trusted guidance in taxation, GST compliance, auditing, company registration, and financial advisory. We are committed to delivering excellence, ensuring compliance, and helping our clients achieve their financial goals.',
  phone: '+91 98765 43210',
  whatsapp: '919876543210',
  email: 'info@kumarandassociates.in',
  address: '3rd Floor, Laxmi Towers, Himayatnagar, Hyderabad, Telangana 500029',
  mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.5!2d78.4867!3d17.3950!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDIzJzQyLjAiTiA3OMKwMjknMTIuMSJF!5e0!3m2!1sen!2sin!4v1234567890',
  firmRegNo: 'FRN: 012345S',
  yearsExperience: 18,
  clientsServed: 2500,
  returnsFiledYearly: 5000,
  auditsConducted: 800,
  workingHours: {
    weekdays: '10:00 AM - 7:00 PM',
    saturday: '10:00 AM - 2:00 PM',
  },
  socialLinks: {
    linkedin: 'https://linkedin.com/company/kumar-associates',
    facebook: 'https://facebook.com/kumarassociates',
    twitter: 'https://twitter.com/kumarassociates',
  },
  heroImage: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=1600&q=80',
  logo: '',
};

export const DEFAULT_SERVICES: Service[] = [
  {
    name: 'Income Tax Return Filing',
    description: 'Expert ITR filing services for individuals, HUFs, firms, and companies. We ensure accurate computation, maximum deductions under Sections 80C/80D, and timely e-filing with the Income Tax Department.',
    icon: 'Calculator',
    category: 'Tax',
    isAvailable: true,
    sortOrder: 1,
  },
  {
    name: 'Tax Planning & Advisory',
    description: 'Strategic tax planning to minimize your tax liability legally. We analyze your income sources, investments, and expenses to create customized tax-saving strategies for individuals and businesses.',
    icon: 'TrendingUp',
    category: 'Tax',
    isAvailable: true,
    sortOrder: 2,
  },
  {
    name: 'GST Registration & Filing',
    description: 'Complete GST services including new registration, monthly/quarterly return filing (GSTR-1, GSTR-3B, GSTR-9), reconciliation, and annual audit compliance under the GST Act.',
    icon: 'FileText',
    category: 'GST',
    isAvailable: true,
    sortOrder: 3,
  },
  {
    name: 'Statutory Audit',
    description: 'Comprehensive statutory audit services as per the Companies Act, 2013. Our experienced team ensures thorough examination of financial statements, internal controls, and regulatory compliance.',
    icon: 'ClipboardCheck',
    category: 'Audit',
    isAvailable: true,
    sortOrder: 4,
  },
  {
    name: 'Company & LLP Registration',
    description: 'End-to-end incorporation services for Private Limited Companies, One Person Companies, LLPs, and Partnership Firms. We handle DSC, DIN, name approval, MOA/AOA drafting, and MCA filing.',
    icon: 'Building',
    category: 'Registration',
    isAvailable: true,
    sortOrder: 5,
  },
  {
    name: 'TDS Returns & Compliance',
    description: 'Timely filing of quarterly TDS returns (24Q, 26Q, 27Q), TDS computation, challan generation, and Form 16/16A issuance. We ensure zero defaults and penalty-free compliance.',
    icon: 'Shield',
    category: 'Tax',
    isAvailable: true,
    sortOrder: 6,
  },
  {
    name: 'MSME & Startup Registration',
    description: 'Udyam/MSME registration, Startup India recognition, DPIIT registration, and related compliance. We help startups and small businesses avail government benefits and subsidies.',
    icon: 'Rocket',
    category: 'Registration',
    isAvailable: true,
    sortOrder: 7,
  },
  {
    name: 'Financial Advisory',
    description: 'Expert financial advisory services including business valuation, project finance, FEMA compliance, and investment planning. We help businesses make informed financial decisions for sustainable growth.',
    icon: 'Briefcase',
    category: 'Advisory',
    isAvailable: true,
    sortOrder: 8,
  },
];

export const DEFAULT_TEAM: TeamMember[] = [
  {
    name: 'CA Rajesh Kumar',
    designation: 'Managing Partner',
    qualifications: ['CA', 'B.Com (Hons)', 'DISA (ICAI)'],
    membershipNo: 'ICAI Membership No: 123456',
    experience: 18,
    specializations: ['Direct Taxation', 'Statutory Audit', 'Company Law'],
    photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80',
    isVisible: true,
    sortOrder: 1,
  },
  {
    name: 'CA Priya Sharma',
    designation: 'Senior Partner',
    qualifications: ['CA', 'M.Com', 'CMA'],
    membershipNo: 'ICAI Membership No: 234567',
    experience: 14,
    specializations: ['GST', 'Indirect Taxation', 'Internal Audit'],
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80',
    isVisible: true,
    sortOrder: 2,
  },
  {
    name: 'CA Vikram Reddy',
    designation: 'Partner',
    qualifications: ['CA', 'B.Com', 'LL.B'],
    membershipNo: 'ICAI Membership No: 345678',
    experience: 10,
    specializations: ['Corporate Law', 'FEMA', 'Business Advisory'],
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80',
    isVisible: true,
    sortOrder: 3,
  },
];

export const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    clientName: 'Suresh Patel',
    company: 'Patel Enterprises Pvt Ltd',
    comment: 'Kumar & Associates has been handling our company audit and GST compliance for over 5 years. Their team is thorough, professional, and always ensures we meet every deadline. Highly recommended for business owners.',
    rating: 5,
    serviceType: 'Audit & GST',
    isVisible: true,
  },
  {
    clientName: 'Anita Deshmukh',
    company: 'Individual',
    comment: 'I have been filing my ITR with CA Rajesh Kumar for the past 8 years. He always finds the best tax-saving strategies and ensures maximum refund. Very trustworthy and knowledgeable.',
    rating: 5,
    serviceType: 'Income Tax',
    isVisible: true,
  },
  {
    clientName: 'Mohammed Irfan',
    company: 'Deccan Traders',
    comment: 'They helped us with GST registration and have been filing our monthly returns flawlessly. The team is very responsive on WhatsApp and resolves queries quickly. Great service at reasonable fees.',
    rating: 5,
    serviceType: 'GST Filing',
    isVisible: true,
  },
  {
    clientName: 'Lakshmi Narayana',
    company: 'Sri Balaji Constructions',
    comment: 'Excellent service for company registration and annual compliance. CA Vikram guided us through the entire process of incorporating our Pvt Ltd company. Very smooth experience.',
    rating: 4,
    serviceType: 'Company Registration',
    isVisible: true,
  },
  {
    clientName: 'Deepak Agarwal',
    company: 'Agarwal & Sons',
    comment: 'We shifted to Kumar & Associates for our tax audit last year and the difference in quality is remarkable. They identified several areas for tax optimization that our previous CA had missed.',
    rating: 5,
    serviceType: 'Tax Audit',
    isVisible: true,
  },
];
