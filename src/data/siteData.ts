export interface ServiceItem {
  no: string;
  title: string;
  desc: string;
  tag: string;
  slug: string;
  icon: string;
  long: string;
}

export interface WhyItem {
  title: string;
  desc: string;
  vis: 'icon' | 'clock' | 'bars' | 'ring90' | 'ring100';
  icon?: string;
  rel: Array<{ label: string; target: string }>;
}

export interface StatItem {
  label: string;
  to: number;
  suffix: string;
}

export interface SoftwareItem {
  name: string;
  short: string;
  sub?: string;
  x: string;
  y: string;
  delay: string;
}

export interface AuthorityLogo {
  name: string;
  abbr: string;
  sub: string;
}

export interface ReviewItem {
  name: string;
  company: string;
  text: string;
  init: string;
}

export interface MilestoneItem {
  t: number;
  date: string;
  label: string;
  pos: string;
  align: 'left' | 'center' | 'right';
}

export interface ArticleItem {
  id: string;
  title: string;
  bg: string;
  accentText: string;
  watermarkColor: string;
  summary: string;
  body: string[];
}

export const BRAND = {
  short: 'Alveris',
  full: 'Alveris Chartered Accountants',
  legal: 'Alveris Auditing',
  phoneDisplay: '+971 55 853 1691',
  phoneHref: 'tel:+971558531691',
  tagline: 'Driven by Accuracy, Committed to Transparency.',
  since: '2018',
};

const pad2 = (n: number) => (n < 10 ? '0' : '') + n;

const getInitials = (n: string) => {
  const parts = n.replace(/^(Mr\.|Miss)\s+/, '').split(/\s+/);
  return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase();
};

const RAW_SERVICES: Array<[string, string, string, string, string, string]> = [
  [
    'Accounting and Bookkeeping',
    'Simplify your financial management by outsourcing your accounting and bookkeeping to our experienced team.',
    'Premium Accounting and Bookkeeping Services in UAE',
    'service-accounting',
    'M4 4h12l4 4v12H4zM8 12h8M8 16h5M8 8h4',
    'We offer an extensive range of finance and accounts outsourcing services. We offer services tailored to your situation so you only pay for what you need – when you need it. We’ll crunch your numbers without making you feel like a number. With the fastest-growing clientele in a variety of sectors, we are the leading choice for businesses in the UAE looking for accounting and bookkeeping services.',
  ],
  [
    'Auditing and Assurance',
    'Ensure the accuracy and compliance of your financial statements with our professional auditing and assurance services.',
    'Looking for Trusted Auditing & Bookkeeping Services?',
    'service-auditing',
    'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-3.5-3.5M8 11l2 2 4-4',
    'Alveris Chartered Accountants offers a broad range of financial reporting services to meet the diverse needs of various types of businesses. Auditing is not just about numbers; but much more than that. Auditing is the mainstay of our practice. Our expansive experience helps us perform auditing services skilfully and efficiently.',
  ],
  [
    'Value Added Tax (VAT)',
    'Stay up-to-date with UAE VAT regulations, avoid penalties, and ensure timely VAT return submissions.',
    'Worried about VAT Registration & Return Filing?',
    'vat-registration',
    'M6 3h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM9 15l6-6M9.5 9.5h.01M14.5 14.5h.01',
    '',
  ],
  [
    'Corporate Tax',
    'Navigate the UAE’s corporate tax framework with confidence through our expert advice and corporate tax filing services.',
    'Efficient Corporate Tax Solutions Tailored for Your Business Needs',
    'corporate-tax',
    'M3 21h18M5 21V10l7-5 7 5v11M9 21v-6h6v6',
    '',
  ],
  [
    'Internal Audit & Accounts Supervision',
    'Strengthen your internal controls and financial transparency with our specialized internal audit services.',
    'Strengthening Your Financial Backbone with Internal Audit and Accounts Supervision',
    'internal-audit-accounts-supervision',
    'M12 2 4 6v6c0 5 3.4 8.7 8 10 4.6-1.3 8-5 8-10V6zM9 12h6M12 9v6',
    '',
  ],
  [
    'CFO Services',
    'Get access to high-level financial insights and strategic advice without the need for a full-time CFO.',
    'Unlock Your Business’s Financial Potential with Expert CFO Services',
    'cfo-services',
    'M3 3v18h18M7 15l4-4 3 3 6-6',
    '',
  ],
  [
    'Accounting Software Solutions',
    'Streamline your financial operations with cutting-edge accounting software customized to fit your business needs.',
    'Streamline Your Business Operations with Advanced Accounting Software Solutions',
    'accounting-software-solutions',
    'M5 4h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM8 20h8M12 16v4M9 8l-2 2 2 2M15 8l2 2-2 2',
    '',
  ],
  [
    'Advisory and Consulting',
    'Receive expert advice on financial strategy, risk management, and business growth from our seasoned professionals.',
    'Expert Advisory and Consulting Services Tailored to Your Business',
    'advisory-and-consulting',
    'M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z',
    '',
  ],
  [
    'In-Country Value (ICV) Certifications',
    'Help your business maximize opportunities within the UAE’s In-Country Value program.',
    'Boost Your Business with ICV Certification',
    'in-country-value-certifications',
    'M12 3a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM8.5 14 7 22l5-3 5 3-1.5-8',
    '',
  ],
  [
    'Financial Due Dilligence',
    'Our meticulous due diligence process ensures you have the clarity needed to make informed decisions, mitigate risks and maximize returns.',
    'Comprehensive Financial Due Diligence Services',
    'financial-due-diligence',
    'M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6M11 11.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM13 16l2 2',
    '',
  ],
  [
    'Business Setup Services',
    'Our Business Setup and PRO Services are designed to make the process of starting and managing your business in the UAE seamless and efficient.',
    'Hassle-Free Business Setup and PRO Services in UAE',
    'business-setup-services',
    'M5 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2zM9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18',
    'Whether you’re looking to establish a Mainland company or set up in one of the UAE’s many Freezones, our experienced team ensures that every step of the process is smooth, from licensing to visa processing and legal compliance.',
  ],
];

export const SERVICES: ServiceItem[] = RAW_SERVICES.map((x, idx) => ({
  no: pad2(idx + 1),
  title: x[0],
  desc: x[1],
  tag: x[2],
  slug: x[3],
  icon: x[4],
  long: x[5],
}));

export const WHY_ITEMS: WhyItem[] = [
  {
    title: 'Client-Centric Approach',
    desc: 'Clients are at the heart of everything we do. We build long-term partnerships by offering tailored, high-quality service that adds real value to your business.',
    vis: 'icon',
    icon: 'M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z',
    rel: [
      { label: 'Advisory and Consulting', target: '#services' },
      { label: 'Accounting and Bookkeeping', target: '#services' },
    ],
  },
  {
    title: 'Customer Satisfaction',
    desc: '90% of our clients believe we have bought substantial value addition to their business and they would consider referring us to other businesses.',
    vis: 'ring90',
    rel: [{ label: 'Our Customer Reviews', target: '#testimonials' }],
  },
  {
    title: 'Support',
    desc: 'We provide round the clock 24*7 support to our clients.',
    vis: 'clock',
    rel: [
      { label: 'Contact', target: '#callback' },
      { label: 'ERP Division', target: '#erp' },
    ],
  },
  {
    title: 'Scalability',
    desc: 'We support from seed to exit. No more hopping from firm to firm.',
    vis: 'icon',
    icon: 'M3 17l6-6 4 4 8-8M15 7h6v6',
    rel: [
      { label: 'Business Setup Services', target: '#services' },
      { label: 'Financial Due Diligence', target: '#services' },
      { label: 'CFO Services', target: '#services' },
    ],
  },
  {
    title: 'Cost',
    desc: 'A flexible, fractional & affordable engagement structures.',
    vis: 'icon',
    icon: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM14.5 9a2.5 2.5 0 0 0-2.5-1.5c-1.4 0-2.5.8-2.5 2s1 1.7 2.5 2 2.5.8 2.5 2-1.1 2-2.5 2A2.5 2.5 0 0 1 9.5 15M12 6v1.5M12 16.5V18',
    rel: [
      { label: 'CFO Services', target: '#services' },
      { label: 'Get a Quote', target: '#callback' },
    ],
  },
  {
    title: 'Professional Team',
    desc: 'We serve our client through 100% professionally qualified resources, which gives us an edge over other auditing and accounting firms',
    vis: 'ring100',
    rel: [
      { label: 'Auditing and Assurance', target: '#services' },
      { label: 'About Us', target: '#about' },
    ],
  },
  {
    title: 'Advanced Reporting Tools',
    desc: 'Most technologically advance team, we use business analytics tool to cater to the reporting needs of our clients.',
    vis: 'bars',
    icon: 'M6 3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3zM7 16v-4M12 16V8M17 16v-6',
    rel: [
      { label: 'Accounting Software Solutions', target: '#software' },
      { label: 'CFO Services', target: '#services' },
    ],
  },
  {
    title: 'Tailored Financial Solutions',
    desc: 'Our team offers personalized services that cater to the unique requirements of your business, from startups to large enterprises.',
    vis: 'icon',
    icon: 'M12 3v3M12 18v3M3 12h3M18 12h3M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z',
    rel: [
      { label: 'Services', target: '#services' },
      { label: 'Advisory and Consulting', target: '#services' },
    ],
  },
];

export const STATS: StatItem[] = [
  { label: 'Years in Service', to: 7, suffix: '' },
  { label: 'VAT Registrations', to: 2000, suffix: '+' },
  { label: 'Qualified Staff Members', to: 20, suffix: '+' },
  { label: 'Yearly Audits Done', to: 300, suffix: '+' },
  { label: 'Monthly Accounting Assignments', to: 500, suffix: '+' },
  { label: 'Manhours of collective professional experience', to: 200000, suffix: '+' },
  { label: 'Corporate Tax Registations', to: 2000, suffix: '+' },
];

export const SOFTWARE_POSITIONS: Array<[string, string]> = [
  ['9%', '88%'],
  ['17%', '48%'],
  ['33%', '18%'],
  ['50%', '8%'],
  ['67%', '18%'],
  ['83%', '48%'],
  ['91%', '88%'],
  ['31%', '62%'],
  ['50%', '42%'],
  ['69%', '62%'],
];

const RAW_SOFTWARE: Array<[string, string, string?]> = [
  ['Tally', 'Tally', 'ERP'],
  ['QuickBooks', 'QuickBooks', 'INTUIT'],
  ['Xero', 'xero'],
  ['Zoho', 'ZOHO', 'Books'],
  ['Sage', 'sage'],
  ['Focus', 'FOCUS', 'ERP'],
  ['SAP', 'SAP'],
  ['Oracle', 'ORACLE'],
  ['Microsoft Dynamics 365', 'Dynamics', '365'],
  ['TallyPrime', 'TallyPrime'],
];

export const SOFTWARE_ITEMS: SoftwareItem[] = RAW_SOFTWARE.map((item, idx) => ({
  name: item[0],
  short: item[1],
  sub: item[2],
  x: SOFTWARE_POSITIONS[idx][0],
  y: SOFTWARE_POSITIONS[idx][1],
  delay: `${-idx * 0.7}s`,
}));

export const AUTHORITY_LOGOS: AuthorityLogo[] = [
  { name: 'Abu Dhabi Global Market', abbr: 'ADGM', sub: 'Abu Dhabi Global Market' },
  { name: 'Dubai Knowledge Park', abbr: 'DKP', sub: 'Dubai Knowledge Park' },
  { name: 'Dubai South', abbr: 'DUBAI SOUTH', sub: 'Free Zone Authority' },
  { name: 'Dubai Studio City', abbr: 'DSC', sub: 'Dubai Studio City' },
  { name: 'Dubai Airport Freezone', abbr: 'DAFZA', sub: 'Dubai Airport Freezone' },
  { name: 'IFZA', abbr: 'IFZA', sub: 'International Free Zone' },
  { name: 'UAQ Free Trade Zone', abbr: 'UAQ FTZ', sub: 'Umm Al Quwain' },
  { name: 'Ajman Free Zone', abbr: 'AFZ', sub: 'Ajman Free Zone' },
  { name: 'Fujairah Free Zone', abbr: 'FFZ', sub: 'Fujairah Free Zone' },
  { name: 'Abu Dhabi Airports Free Zone', abbr: 'ADAFZ', sub: 'Airports Free Zone' },
  { name: 'SAIF Zone', abbr: 'SAIF', sub: 'Sharjah Airport Intl' },
  { name: 'RAK International Corporate Centre', abbr: 'RAK ICC', sub: 'Corporate Centre' },
  { name: 'DMCC', abbr: 'DMCC', sub: 'Dubai Multi Commodities' },
  { name: 'Sharjah Media City (Shams)', abbr: 'SHAMS', sub: 'Sharjah Media City' },
  { name: 'Dubai International Financial Centre', abbr: 'DIFC', sub: 'Financial Centre' },
  { name: 'Jafza', abbr: 'JAFZA', sub: 'Jebel Ali Free Zone' },
  { name: 'Masdar City', abbr: 'MASDAR', sub: 'Masdar City Free Zone' },
  { name: 'KIZAD', abbr: 'KIZAD', sub: 'Khalifa Industrial Zone' },
  { name: 'Dubai Silicon Oasis Authority', abbr: 'DSOA', sub: 'Dubai Silicon Oasis' },
  { name: 'RAKEZ', abbr: 'RAKEZ', sub: 'Ras Al Khaimah' },
  { name: 'Dubai Design District', abbr: 'd3', sub: 'Dubai Design District' },
  { name: 'Creative City Fujairah', abbr: 'CCF', sub: 'Creative City Fujairah' },
  { name: 'twofour54 Abu Dhabi', abbr: 'twofour54', sub: 'Abu Dhabi' },
  { name: 'Hamriyah Free Zone Authority', abbr: 'HFZA', sub: 'Hamriyah Free Zone' },
  { name: 'Abu Dhabi Ports', abbr: 'AD PORTS', sub: 'Abu Dhabi Ports' },
  { name: 'Dubai World Trade Centre', abbr: 'DWTC', sub: 'World Trade Centre' },
];

export const MILESTONES: MilestoneItem[] = [
  {
    t: new Date('2026-10-30T23:59:59+04:00').getTime(),
    date: '30 Oct 2026',
    label: 'Appoint an ASP — revenue AED 50M+',
    pos: '4%',
    align: 'left',
  },
  {
    t: new Date('2027-01-01T00:00:00+04:00').getTime(),
    date: '1 Jan 2027',
    label: 'Go-live — revenue AED 50M+',
    pos: '50%',
    align: 'center',
  },
  {
    t: new Date('2027-07-01T00:00:00+04:00').getTime(),
    date: '1 Jul 2027',
    label: 'Go-live — all other businesses',
    pos: '96%',
    align: 'right',
  },
];

const RAW_REVIEWS: Array<[string, string, string]> = [
  [
    'Mr. Amer Salem Almahri',
    'Kunafat Doma Sweets',
    'I have been working with Alveris for nearly six years, and their services have been exceptional. They expertly manage all aspects of my financial accounts, including Profit & Loss statements, tax filings, inventory management, auditing, and more. The team consistently goes above and beyond to meet my needs, demonstrating a true commitment to client satisfaction. Choosing Alveris to handle my finances was one of the best decisions I made for my business',
  ],
  [
    'Miss Marina Chanaeva',
    'Study First Education Services (Logiscool)',
    'Alveris has transformed the way we handle our finances. Their knowledgeable team is always available to assist and provide valuable insights. We are grateful for their continued support!',
  ],
  [
    'Mr. Nima Ahmadian',
    'Finch & Macaw Branding Services LLC',
    'Alveris has consistently delivered outstanding service. Their team is knowledgeable, responsive, and genuinely dedicated to their clients. Thanks to their support, we have complete confidence in our financials and can focus on growing our business.',
  ],
  [
    'Mr. Hussain Alhusn',
    'Althahabi Furniture LLC',
    'Alveris guided us out of a complex backlog in our accounting and streamlined our financial processes. Thanks to their expertise, we now have clear, structured financial visibility and confidence in our organization’s ongoing growth.',
  ],
  [
    'Mr. Zaid Yousuf Sidat',
    'Getprops Solutions LLC',
    'Partnering with Alveris has been invaluable for GetProp. Their expertise and attention to detail have transformed our financial processes, enabling us to focus confidently on business growth. From day one, their team has offered unwavering support, insightful guidance, and a level of dedication that consistently surpasses our expectations. We fully trust Alveris and consider them a vital partner in our journey.',
  ],
  [
    'Mr. Vladimir',
    'Maxi Pizza Restaurant',
    'We are extremely pleased with our partnership with Alveris Chartered Accounting. Their team is thorough in addressing our requests, provides high-quality reporting, and maintains excellent communication speed. We couldn’t be more satisfied with the service they deliver.',
  ],
  [
    'Miss Rocsana Marcu',
    'Tangelo Real Estate LLC',
    'Associating with Alveris has been a game-changer for our business. Their professionalism, expertise, and dedication to our financial health are unmatched. The team is always available, simplifying complex financial matters and keeping us up-to-date with the latest Financial and Tax regulations. Thanks to Alveris, we feel secure and confident in our financial management. Highly recommended!"',
  ],
  [
    'Mr. Nikita Berezutski',
    'Basera Properties LLC',
    'For nearly two years, Alveris has been our trusted accounting partner guiding us in maintaining our essential and annual records and implementing strong bookkeeping practices alongside IFRS compliances related to Real Estate and Leasing Industry. We rely on their expertise and appreciate their commitment to our financial health.',
  ],
  [
    'Mr. Sriram',
    'Faramacia Drug Store LLC',
    'The Alveris team is highly professional and has been incredibly helpful with our bookkeeping and auditing needs. Positives: very approachable, reasonably priced, and efficient service.',
  ],
  [
    'Mr. Siraj Ghotawala',
    'Smartech Building Materials Trading LLC',
    'Alveris helped us creat strong fundamentals within our Financial Accounting system and internal controls. Their look to build a process oriented approach rather than a person oriented approach which gives the stability and independency on people.',
  ],
  [
    'Mr. Yousuf Joe Farid',
    'Water World Sports and Delight Vacations Travel and Toursim',
    'Since September 2022, Alveris have managed accounting and reporting for both our companies with diligence and within timeliness. Their advice has been invaluable with reagrds to Fiancial, Tax and other regulatory compliances with their immediate availabilty to address our queries. We highly recommend Alveris for comprehensive financial solutions',
  ],
  [
    'Mr. Khuzema Shafakkat Kanchwala',
    'Glass World Industries LLC',
    'Alveris transformed our financial structure by turning chaotic accounts into a well-organized system. They streamlined our accounting into two divisions—Projects and Production—creating separate profit centers to enhance profitability and foster healthy competition for collective growth',
  ],
];

export const REVIEWS: ReviewItem[] = RAW_REVIEWS.map((r) => ({
  name: r[0],
  company: r[1],
  text: r[2],
  init: getInitials(r[0]),
}));

export const FAQ_ITEMS = [
  {
    q: 'Is Alveris an authorised Tally partner?',
    a: 'Yes. Alveris is an authorised Tally partner and an authorised Zoho partner in the UAE, licensed to sell, renew, implement and support both products.',
  },
  {
    q: 'Can Tally and Zoho handle UAE e-invoicing?',
    a: 'Both can be configured to produce compliant e-invoices and connect to an Accredited Service Provider. We set up the fields, masters and ASP connection, then test end to end before go-live.',
  },
  {
    q: 'Do you renew Tally licences bought elsewhere?',
    a: 'Yes. We can take over renewals and support for any genuine TallyPrime licence.',
  },
];

export const ARTICLES: ArticleItem[] = [
  {
    id: 'understanding-vat-uae',
    title: 'Understanding VAT in the UAE: A Complete Guide for Businesses',
    bg: '#171629',
    accentText: '#9BD67A',
    watermarkColor: '#6CC04A',
    summary:
      'A structured breakdown of UAE Value Added Tax registration thresholds, zero-rated vs. exempt supplies, input tax recovery, and FTA filing deadlines.',
    body: [
      'Value Added Tax (VAT) in the UAE applies at a standard rate of 5% on most goods and services. Businesses whose taxable supplies and imports exceed AED 375,000 over the previous 12 months—or are expected to exceed it in the next 30 days—must register mandatorily with the Federal Tax Authority (FTA).',
      'Voluntary registration is available once taxable supplies or taxable expenses exceed AED 187,500. Maintaining clean tax invoices with valid TRNs, itemized VAT breakdowns, and reconciled ledgers prevents costly administrative penalties during FTA audits.',
      'Alveris Chartered Accountants manages end-to-end VAT registration, quarterly return preparation via EmaraTax, voluntary disclosures, and tax health checks across Mainland and Free Zone entities.',
    ],
  },
  {
    id: 'first-year-financial-checklist',
    title: 'Your First Year in Business: Financial Checklist for UAE Startups',
    bg: '#357A1C',
    accentText: '#FFFFFF',
    watermarkColor: '#FFFFFF',
    summary:
      'Essential financial controls, corporate bank setup, bookkeeping cadence, Corporate Tax registration, and statutory audit readiness for newly incorporated UAE entities.',
    body: [
      'Your first financial year establishes the accounting backbone that investors, banks, and regulators will examine. Start by separating corporate and personal banking immediately after trade license issuance and mapping a clean IFRS-aligned chart of accounts.',
      'Even if your startup qualifies for Small Business Relief or falls below the 9% Corporate Tax threshold of AED 375,000 in taxable income, timely Corporate Tax registration on EmaraTax is mandatory to avoid the AED 10,000 late-registration penalty.',
      'Schedule monthly reconciliations, track WPS payroll obligations, and verify whether your Free Zone authority mandates audited financial statements prior to annual license renewal.',
    ],
  },
  {
    id: 'corporate-tax-registration-uae',
    title: 'Corporate Tax (CT) Registration in the UAE: A Complete Guide',
    bg: '#1C76AD',
    accentText: '#FFFFFF',
    watermarkColor: '#FFFFFF',
    summary:
      'Step-by-step guidance on UAE Corporate Tax applicability, Qualifying Free Zone Person rules, transfer pricing documentation, and return filing timelines.',
    body: [
      'Under Federal Decree-Law No. 47, UAE Corporate Tax levies 0% on taxable income up to AED 375,000 and 9% on taxable income exceeding AED 375,000. All taxable persons—including Mainland companies, Free Zone entities, and qualifying natural persons—must register within the FTA-prescribed deadlines.',
      'Free Zone businesses seeking the 0% Qualifying Free Zone Person (QFZP) rate must maintain adequate substance in the UAE, derive Qualifying Income, comply with arm’s-length transfer pricing rules, and prepare audited financial statements.',
      'Our tax specialists handle Corporate Tax registration, impact assessments, tax computation, and annual filing so your organization stays fully compliant without operational friction.',
    ],
  },
];
