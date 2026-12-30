export type CaseStudyCategory = 'All' | 'Product Growth' | '0→1 Delivery' | 'Data & AI';

export type InteractiveWidgetType =
  | 'strategy-preview'
  | 'channel-lens'
  | 'sdlc-stepper'
  | 'sarima-pipeline';

export interface ProfileData {
  name: string;
  monogram: string;
  role: string;
  location: string;
  email: string;
  phone: string;
  phoneClean: string;
  linkedin: string;
  linkedinLabel: string;
  cvPath: string;
  summary: string;
}

export interface ImpactMetric {
  id: string;
  value: number;
  suffix: string;
  decimals?: number;
  displayValue?: string;
  label: string;
  context: string;
  accent: 'berry' | 'sage' | 'iris' | 'gold';
}

export interface CaseStudyMetric {
  label: string;
  value: string;
}

export interface CaseStudy {
  id: string;
  number: string;
  category: Exclude<CaseStudyCategory, 'All'>;
  tag: string;
  title: string;
  subtitle: string;
  org: string;
  period: string;
  role: string;
  accent: 'berry' | 'sage' | 'iris' | 'gold';
  metrics: CaseStudyMetric[];
  summary: string;
  challenge: string;
  approach: string[];
  deliverables: string[];
  outcomes: string[];
  tools: string[];
  interactiveType: InteractiveWidgetType;
  artifacts?: LightboxItem[];
  artifactBadge?: string;
}

export interface SarimaModelItem {
  id: string;
  label: string;
  drugName: string;
  modelSpec: string;
  mape: string;
  src: string;
  caption: string;
}

export interface LightboxItem {
  src: string;
  title: string;
  subtitle: string;
  tag?: string;
  date?: string;
  downloadUrl?: string;
}

export interface TimelineEntry {
  id: string;
  organization: string;
  role: string;
  period: string;
  badge: string;
  location?: string;
  accent: 'berry' | 'sage' | 'iris' | 'gold';
  highlights: string[];
  photos?: LightboxItem[];
}

export interface MomentItem extends LightboxItem {
  id: string;
  orientation: 'portrait' | 'landscape';
  objectPosition?: string;
}

export type CertificateCategory =
  | 'All'
  | 'Credentials'
  | 'Awards'
  | 'Leadership'
  | 'Competitions';

export interface CertificateVaultItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: Exclude<CertificateCategory, 'All'>;
  orientation: 'portrait' | 'landscape';
  src: string;
  downloadUrl?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  event: string;
  date: string;
  tier: 'gold' | 'berry' | 'iris';
  certSrc?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  code: string;
  certSrc?: string;
  downloadUrl?: string;
}

export interface PmPhase {
  id: string;
  step: string;
  title: string;
  tagline: string;
  description: string;
  artifacts: string[];
  matchedSkills: string[];
}

export interface SkillCategory {
  id: string;
  label: string;
  accent: 'berry' | 'iris' | 'sage' | 'gold';
  items: string[];
}

export const PROFILE: ProfileData = {
  name: 'Najwa Sabila Satari',
  monogram: 'NS',
  role: 'Associate Product Manager',
  location: 'Jakarta, Indonesia',
  email: 'najwasabilasatari@gmail.com',
  phone: '+62 811 6644 05',
  phoneClean: '62811664405',
  linkedin: 'https://www.linkedin.com/in/najwasabilasatari/',
  linkedinLabel: 'linkedin.com/in/najwasabilasatari',
  cvPath: '/Najwa-Sabila-Satari-CV.pdf',
  summary:
    'Computer Science graduate from Universitas Riau (GPA 3.95/4.00) focusing on digital technology, business, and communication. Experienced in product analysis, business requirements, and feature planning at Detikcom—blending corporate internships, leadership, and data-driven product execution.',
};

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    id: 'welcome-pv',
    value: 0,
    suffix: '',
    displayValue: 'XX M+',
    label: 'Page Views Analyzed',
    context: 'Detikcom Welcome Page across X M+ active users (Jul–Oct 2026) · NDA redacted',
    accent: 'berry',
  },
  {
    id: 'rekomendit-clicks',
    value: 0,
    suffix: '',
    displayValue: 'XXX K+',
    label: 'Affiliate Clicks Evaluated',
    context: 'Rekomendit multi-channel performance audit (Jan–Oct 2026) · NDA redacted',
    accent: 'sage',
  },
  {
    id: 'sarima-units',
    value: 40000,
    suffix: '+',
    label: 'Inventory Units Modeled',
    context: 'SARIMA thesis guiding Rp10M+ procurement recommendations',
    accent: 'iris',
  },
  {
    id: 'edutech-reach',
    value: 13000,
    suffix: '+',
    label: 'Students Reached',
    context: 'Riau Edutech Campus Summit with 2,000 educators & 736 schools',
    accent: 'gold',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'welcome-page',
    number: '01',
    category: 'Product Growth',
    tag: 'PRD & Strategy · Detikcom',
    title: 'Welcome Page — 2027 Product Optimization',
    subtitle: 'Translating XX M+ page views into CTR-led content prioritization & personalization',
    org: 'Maganghub Kemnaker Batch 2 (Detikcom)',
    period: 'Jul – Oct 2026 · 2027 Roadmap',
    role: 'Associate Product Manager',
    accent: 'berry',
    metrics: [
      { label: 'Page Views', value: 'XX M+' },
      { label: 'Active Users', value: 'X M+' },
      { label: 'Horizon', value: '2027 Plan' },
    ],
    summary:
      'Evaluated Welcome Page engagement across Detikcom to diagnose content visibility bottlenecks, define channel-level CTR levers, and architect the 2027 optimization roadmap in close partnership with Engineering, Data, and AI teams.',
    challenge:
      'With millions of monthly visits spanning diverse editorial channels, high-performing stories competed with lower-relevance modules for prime screen real estate—creating friction in discovery and navigation across user segments.',
    approach: [
      'Audited Welcome Page performance across XX M+ page views and X M+ active users (Jul–Oct 2026), slicing channel-level CTR and engagement patterns.',
      'Mapped visibility drop-offs and navigation friction points into prioritized product opportunities anchored in measurable business value.',
      'Authored Product Requirement Documents (PRDs), user flows, and Figma wireframes defining enhancement specs for Engineering, Data, and AI squads.',
    ],
    deliverables: [
      '2027 Product Optimization Recommendation Deck',
      'Product Requirement Documents (PRDs)',
      'End-to-end User Flows & Information Hierarchy',
      'Interactive Figma Wireframes',
    ],
    outcomes: [
      'Established CTR-based content prioritization criteria for high-impact placement.',
      'Defined personalized recommendation pathways to elevate reader discovery.',
      'Delivered cross-functional handoff artifacts aligning Product, Engineering, Data, and AI teams.',
    ],
    tools: ['Google Analytics 4', 'Looker Studio', 'Figma', 'PRD Writing', 'User Flow Mapping'],
    interactiveType: 'strategy-preview',
  },
  {
    id: 'rekomendit',
    number: '02',
    category: 'Product Growth',
    tag: 'Performance Analytics · Media',
    title: 'Rekomendit — Multi-Channel Affiliate Analysis',
    subtitle: 'Decoding traffic distribution & channel performance across XXX K+ affiliate clicks',
    org: 'Maganghub Kemnaker Batch 2 (Detikcom)',
    period: 'Jan – Oct 2026',
    role: 'Associate Product Manager',
    accent: 'sage',
    metrics: [
      { label: 'Affiliate Clicks', value: 'XXX K+' },
      { label: 'Audit Window', value: '10 Months' },
      { label: 'Scope', value: 'Multi-Channel' },
    ],
    summary:
      'Assessed Rekomendit’s affiliate funnel across Detikcom and partner media channels to clarify traffic distribution, surface high-potential channels, and formulate concrete product optimization opportunities.',
    challenge:
      'Affiliate traffic originated from a fragmented mix of Detikcom placements and partner media channels, requiring a structured lens to pinpoint where intent was strongest and where product discovery could be sharpened.',
    approach: [
      'Consolidated 10 months of click performance (Jan–Oct 2026, totaling XXX K+ affiliate clicks) across Detikcom and external media touchpoints.',
      'Benchmarked traffic distribution patterns alongside channel-level performance to isolate under-leveraged surfaces.',
      'Converted analytical takeaways into actionable product recommendations, user flows, and stakeholder-ready documentation.',
    ],
    deliverables: [
      'Cross-Channel Performance Audit',
      'Traffic Distribution Breakdown',
      'Product Optimization Opportunity Backlog',
      'Executive Stakeholder Summary',
    ],
    outcomes: [
      'Gave product stakeholders clear visibility into how XXX K+ affiliate clicks distributed across media channels.',
      'Identified targeted optimization levers for placement relevance and click efficiency.',
      'Supported continuous data-informed decision making across digital product initiatives.',
    ],
    tools: ['Google Analytics 4', 'Looker Studio', 'Product Performance Analysis', 'Stakeholder Communication'],
    interactiveType: 'channel-lens',
  },
  {
    id: 'ayako-ecommerce',
    number: '03',
    category: '0→1 Delivery',
    tag: 'Project Management · SME',
    title: 'Ayako Ethnic Bag — E-Commerce Platform',
    subtitle: 'Leading end-to-end SDLC to bring an artisan SME from manual orders to digital commerce',
    org: 'Ayako Ethnic Bag (Client Project)',
    period: 'July – Dec 2025',
    role: 'Project Manager',
    accent: 'gold',
    metrics: [
      { label: 'Methodology', value: 'Waterfall SDLC' },
      { label: 'Duration', value: '6 Months' },
      { label: 'Delivery', value: 'On-Time' },
    ],
    summary:
      'Spearheaded the digital transformation of an ethnic bag SME by managing end-to-end SDLC execution—from business-owner requirement discovery through system modeling, UI/UX planning, and on-time deployment.',
    challenge:
      'Ayako Ethnic Bag relied on manual operational workflows that slowed order tracking and limited scalability. The client needed a structured, dependable e-commerce build tailored to real business constraints.',
    approach: [
      'Facilitated requirement analysis sessions directly with business owners to lock system scope, functional requirements, and roadmap milestones.',
      'Contributed directly to system architecture, UML modeling, and UI/UX planning to keep engineering and design aligned.',
      'Coordinated team sprint deliverables and dependencies across the 6-month delivery cycle to safeguard release dates.',
    ],
    deliverables: [
      'System Scope & Functional Requirements Spec',
      'Product Roadmap & Delivery Schedule',
      'UML Models & System Architecture Blueprint',
      'UI/UX Planning & Deployed E-Commerce Platform',
    ],
    outcomes: [
      'Successfully transitioned client operations from manual handling to a digital storefront.',
      'Maintained alignment between business owners and technical contributors through disciplined documentation.',
      'Achieved on-time deployment across the full end-to-end SDLC.',
    ],
    tools: ['Figma', 'UML Modeling', 'System Analysis', 'Product Requirements', 'Project Coordination'],
    interactiveType: 'sdlc-stepper',
    artifactBadge: 'Blueprint',
    artifacts: [
      {
        src: '/media/case-studies/ayako-ecommerce-poster.png',
        title: 'Ayako Ethnic Bag — E-Commerce Blueprint',
        subtitle: 'Summary, 12 customer + 9 admin features, design system, and Laravel MVC + MySQL architecture',
        tag: 'System Blueprint',
        date: 'July – Dec 2025',
      },
    ],
  },
  {
    id: 'sarima-forecasting',
    number: '04',
    category: 'Data & AI',
    tag: 'Undergraduate Thesis · Healthcare',
    title: 'Medicine Demand Forecasting System',
    subtitle: 'SARIMA time-series pipeline guiding Rp10M+ inventory budgets across 40,000+ units',
    org: 'Puskesmas Mandiangin · Universitas Riau',
    period: 'Jan – Jun 2026',
    role: 'Data Analyst / Researcher',
    accent: 'iris',
    metrics: [
      { label: 'Units Modeled', value: '40,000+' },
      { label: 'Budget Impact', value: 'Rp10M+' },
      { label: 'Model', value: 'SARIMA' },
    ],
    summary:
      'Built an end-to-end time-series forecasting pipeline using SARIMA to mitigate stockouts and overstocking across 40,000+ units of medical inventory at Puskesmas Mandiangin, translating statistics into procurement budgets.',
    challenge:
      'Healthcare clinics face high stakes on both sides of inventory planning: stockouts disrupt patient care, while overstocking ties up limited budgets and risks expiration across thousands of medical units.',
    approach: [
      'Engineered the full data pipeline: data extraction, cleaning/preprocessing, stationarity testing, parameter tuning, and residual diagnostics.',
      'Modeled seasonal medicine demand patterns across 40,000+ units using SARIMA to generate defensible forward projections.',
      'Reframed technical model outputs into plain-language procurement recommendations and inventory budgets totaling Rp10M+.',
    ],
    deliverables: [
      'End-to-End Python Forecasting Pipeline',
      'SARIMA Model Validation & Residual Diagnostics',
      'Procurement & Inventory Budget Plan (Rp10M+)',
      'Undergraduate Thesis & Stakeholder Briefing',
    ],
    outcomes: [
      'Directly addressed both stockout and overstocking risks with structured forecasting rigor.',
      'Delivered actionable budget recommendations totaling Rp10M+ for healthcare stakeholders.',
      'Demonstrated ability to bridge technical data science and pragmatic product/business decisions.',
    ],
    tools: ['Python', 'Data Processing', 'System & Data Analysis', 'SARIMA Time-Series', 'Looker Studio'],
    interactiveType: 'sarima-pipeline',
    artifactBadge: '3 charts',
    artifacts: [
      {
        src: '/media/case-studies/sarima-parasetamol.png',
        title: 'Parasetamol Tablet 500 mg — SARIMA Forecast',
        subtitle: 'SARIMA(0,1,2)(1,1,1,12) · MAPE 27.43% · Historical (Jan 2023–Jun 2025), test set & 6-month projection',
        tag: 'Obat 1',
        date: 'Jan – Jun 2026',
      },
      {
        src: '/media/case-studies/sarima-ttd.png',
        title: 'Tablet Tambah Darah Kombinasi — SARIMA Forecast',
        subtitle: 'SARIMA(1,1,2)(0,1,1,12) · MAPE 29.14% · Historical, test validation & 95% confidence interval',
        tag: 'Obat 2',
        date: 'Jan – Jun 2026',
      },
      {
        src: '/media/case-studies/sarima-amoksisilin.png',
        title: 'Amoksisilin Kapsul 500 mg — SARIMA Forecast',
        subtitle: 'SARIMA(0,1,2)(1,1,1,12) · MAPE 26.45% · Historical, test validation & 6-month demand projection',
        tag: 'Obat 3',
        date: 'Jan – Jun 2026',
      },
    ],
  },
];

export const SARIMA_MODELS: SarimaModelItem[] = [
  {
    id: 'parasetamol',
    label: 'Parasetamol 500 mg',
    drugName: 'Obat 1: Parasetamol Tablet 500 mg',
    modelSpec: 'SARIMA(0,1,2)(1,1,1,12)',
    mape: '27.43%',
    src: '/media/case-studies/sarima-parasetamol.png',
    caption: 'Historical usage (Jan 2023–Jun 2025), test prediction (Jul–Dec 2025), and 6-month projection with 95% confidence interval.',
  },
  {
    id: 'ttd',
    label: 'Tablet Tambah Darah',
    drugName: 'Obat 2: Tablet Tambah Darah Kombinasi',
    modelSpec: 'SARIMA(1,1,2)(0,1,1,12)',
    mape: '29.14%',
    src: '/media/case-studies/sarima-ttd.png',
    caption: 'Captures seasonal maternal/clinic demand shifts to guide steady monthly safety stock ordering.',
  },
  {
    id: 'amoksisilin',
    label: 'Amoksisilin 500 mg',
    drugName: 'Obat 3: Amoksisilin Kapsul 500 mg',
    modelSpec: 'SARIMA(0,1,2)(1,1,1,12)',
    mape: '26.45%',
    src: '/media/case-studies/sarima-amoksisilin.png',
    caption: 'Lowest test MAPE among the three priority medicines, informing clinic antibiotic procurement budgets.',
  },
];

export const WORK_EXPERIENCE: TimelineEntry[] = [
  {
    id: 'apm-detik',
    organization: 'Maganghub Kemnaker Batch 2 (Detikcom)',
    role: 'Associate Product Manager',
    period: 'Sept 2026 – Present',
    badge: 'XX M+ PV · XXX K+ Clicks',
    location: 'Jakarta, Indonesia',
    accent: 'berry',
    highlights: [
      "Evaluated Rekomendit's performance across Detikcom and other media channels, within XXX K+ affiliate clicks (Jan–Oct 2026) to identify traffic distribution, channel performance, and product optimization opportunities.",
      'Analyzed Welcome Page performance across XX M+ page views and X M+ active users (Jul–Oct 2026), evaluating channel-level CTR and user engagement to identify content visibility and navigation improvements.',
      'Developed 2027 product optimization recommendations for Welcome Page, covering CTR-based content prioritization, personalized recommendations, and improved content distribution.',
      'Translated business requirements into Product Requirement Documents (PRDs), user flows, and Figma wireframes, collaborating with Engineering, Data, and AI teams to define product enhancements.',
    ],
    photos: [
      {
        src: '/media/photos/detikcom-team.jpg',
        title: 'Detikcom Product & Cross-Functional Team',
        subtitle: 'Collaborating with Product, Engineering, Data & AI squads at Detikcom',
        tag: 'Detikcom',
        date: '2026',
      },
      {
        src: '/media/photos/najwa-detikcom-badge.jpg',
        title: 'Associate Product Manager ID Badge',
        subtitle: 'Maganghub Kemnaker Batch 2 · Transmedia / Detikcom Jakarta',
        tag: 'Credential',
        date: 'Sept 2026',
      },
      {
        src: '/media/photos/najwa-detikcom-portrait.jpg',
        title: 'Najwa at Detikcom Lobby',
        subtitle: 'Associate Product Manager · Jakarta, Indonesia',
        tag: 'On Site',
        date: '2026',
      },
    ],
  },
  {
    id: 'edutech-summit',
    organization: 'Riau Edutech Campus Summit 2026',
    role: 'Marketing and Partnership',
    period: 'Nov 2025 – Jan 2026',
    badge: '15 Sponsors · 24 Universities',
    accent: 'gold',
    highlights: [
      'Built and maintained partnerships with 15 sponsors and recruited 24 universities to participate in the expo.',
      'Coordinated university stakeholders, participant requirements, and event logistics throughout the program.',
      'Supported the execution of an education event involving 13,000+ students and 2,000 educators from 736 schools across Riau.',
    ],
    photos: [
      {
        src: '/media/photos/edutech-summit-team.jpg',
        title: 'Riau Edutech Campus Summit 2026 Team',
        subtitle: '13,000+ students & 2,000 educators from 736 schools across Riau',
        tag: 'Expo Execution',
        date: 'Jan 2026',
      },
      {
        src: '/media/photos/edutech-summit-highlights.jpg',
        title: 'Venue Layout, Sponsors & Campaign Collateral',
        subtitle: 'Partnership decks, booth mapping, and on-ground expo logistics',
        tag: 'Partnership Ops',
        date: 'Nov 2025 – Jan 2026',
      },
    ],
  },
  {
    id: 'bi-riau',
    organization: 'Bank Indonesia Riau',
    role: 'Public Relation Intern',
    period: 'Jul – Aug 2025',
    badge: '600+ PR Docs Managed',
    accent: 'sage',
    highlights: [
      'Managed and archived 600+ public relations documents to ensure organized and accessible records.',
      'Supported public relations activities through content production, event coordination, and stakeholder activities.',
      'Produced communication materials including competition videos and promotional posters.',
      'Coordinated fellow interns across internal and external events.',
    ],
    photos: [
      {
        src: '/media/photos/bank-indonesia-intern.jpg',
        title: 'Bank Indonesia Riau Internship Cohort',
        subtitle: 'Public Relation Intern cohort at Bank Sentral Republik Indonesia Riau',
        tag: 'Internship',
        date: 'Jul – Aug 2025',
      },
    ],
  },
  {
    id: 'ministry-law',
    organization: 'Ministry of Law & Human Rights Riau',
    role: 'Administrative Law Intern',
    period: 'Jan – Feb 2025',
    badge: '300+ Legal Docs',
    accent: 'iris',
    highlights: [
      'Managed 300+ legal and administrative documents, including internal records and archived files.',
      'Assisted in preparing legal administrative schedules and notary meeting attendance reports.',
    ],
    photos: [
      {
        src: '/media/photos/kemenkumham-riau.jpg',
        title: 'Ministry of Law & Human Rights Riau',
        subtitle: 'Administrative Law Intern · Kantor Wilayah Riau',
        tag: 'Internship',
        date: 'Jan – Feb 2025',
      },
    ],
  },
];

export const ORGANIZATIONAL_EXPERIENCE: TimelineEntry[] = [
  {
    id: 'ncsf-lo',
    organization: 'National Computer Science Festival University of Riau',
    role: 'Liaison Officer Coordinator',
    period: 'May – Nov 2025',
    badge: '30+ Finalists · 5+ Universities',
    accent: 'berry',
    highlights: [
      'Coordinated 30+ finalists from 5+ universities across Indonesia, serving as the primary liaison throughout the competition.',
      'Coordinated participant communication, requirements, and logistics to ensure smooth event execution.',
      'Contributed to competition planning and participant experience.',
    ],
  },
  {
    id: 'ur-cendekia',
    organization: 'Universitas Riau Cendekia',
    role: 'Staff of Debate Division',
    period: 'Feb – Nov 2025',
    badge: '4 Regional Debates',
    accent: 'iris',
    highlights: [
      'Competed in 4 debate competitions at regional level.',
      'Served as committee for KDMI and NUDC, handling design and event documentation.',
    ],
  },
  {
    id: 'genbi-unri',
    organization: 'Generasi Baru Indonesia University of Riau',
    role: 'Publication, Socialization & Communication',
    period: 'May 2024 – May 2025',
    badge: '10+ Campaign Materials',
    accent: 'sage',
    highlights: [
      'Managed organizational Instagram and TikTok accounts, including content planning, publishing, caption writing, and audience engagement.',
      'Designed 10+ communication materials, including posters, flyers, certificates, and event templates.',
      'Produced and published educational and promotional content, including on-screen content for events and scholarship campaigns.',
      'Coordinated with cross-functional teams to support communication and promotional activities.',
    ],
    photos: [
      {
        src: '/media/photos/genbi-tanjak.jpg',
        title: 'TANJAK Try Out Akbar · GenBI UNRI',
        subtitle: 'On-stage team photo for Bank Indonesia & GenBI education flagship event',
        tag: 'GenBI UNRI',
        date: '2024 – 2025',
      },
    ],
  },
  {
    id: 'himalkom',
    organization: 'Computer Science Student Association University of Riau',
    role: 'Head of Social and Community Division',
    period: 'May – Dec 2023',
    badge: 'Rp10M Raised in 3 Days',
    accent: 'gold',
    highlights: [
      'Led 15+ internal and external programs including social activities and institutional events.',
      'Organized a fundraising drive that collected Rp10 million in 3 days with 100+ student participants.',
    ],
  },
];

export const EDUCATION: TimelineEntry[] = [
  {
    id: 'unri',
    organization: 'Riau University (Universitas Riau)',
    role: 'Bachelor of Computer Science',
    period: '2022 – 2026',
    badge: 'GPA 3.95 / 4.00',
    accent: 'berry',
    highlights: [
      'Graduated with a 3.95/4.00 GPA, focusing on digital technology, business, and communication.',
      'Undergraduate Thesis: Medicine Demand Forecasting System using SARIMA across 40,000+ units at Puskesmas Mandiangin.',
      'Awarded Bank Indonesia Scholarship (2024–2025) and led campus community & national tech festival initiatives.',
    ],
    photos: [
      {
        src: '/media/photos/graduation-unri.jpg',
        title: 'Graduation Celebration · S.Kom',
        subtitle: 'Bachelor of Computer Science, Universitas Riau · GPA 3.95/4.00',
        tag: 'Milestone',
        date: '2026',
      },
    ],
  },
  {
    id: 'sman3',
    organization: 'SMAN 3 Bukittinggi',
    role: 'High School Diploma',
    period: '2019 – 2022',
    badge: 'Alumni 2022',
    accent: 'gold',
    highlights: [
      'Built strong analytical, leadership, and communication foundations leading into Computer Science studies.',
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'book-review',
    title: '1st Place',
    event: 'Book Review Competition Bank Indonesia Riau',
    date: 'Oct 2025',
    tier: 'gold',
  },
  {
    id: 'letin-silver',
    title: 'Silver Medalist',
    event: 'National Essay Competition LETIN 5',
    date: 'June 2025',
    tier: 'berry',
    certSrc: '/media/certificates/letin5-silver-medal.jpg',
  },
  {
    id: 'letin-paper',
    title: 'Best Paper',
    event: 'National Essay Competition LETIN 5',
    date: 'June 2025',
    tier: 'iris',
    certSrc: '/media/certificates/letin5-best-paper.jpg',
  },
  {
    id: 'bi-scholar',
    title: 'Scholarship Awardee',
    event: 'Bank Indonesia Scholarship',
    date: '2024 – 2025',
    tier: 'gold',
  },
  {
    id: 'hackfest',
    title: 'Finalist',
    event: 'Social Start-Up Games x Hackfest',
    date: 'Apr 2024',
    tier: 'berry',
    certSrc: '/media/certificates/hackfest-semifinalist.jpg',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'bnsp-creator',
    title: 'BNSP Content Creator',
    issuer: 'Bank Indonesia Riau',
    year: '2025',
    code: 'BNSP-CC',
    certSrc: '/media/certificates/bnsp-content-creator.jpg',
    downloadUrl: '/media/certificates/bnsp-content-creator.pdf',
  },
  {
    id: 'bnsp-office',
    title: 'BNSP Microsoft Office',
    issuer: 'Bank Indonesia Riau',
    year: '2025',
    code: 'BNSP-MO',
    certSrc: '/media/certificates/bnsp-practical-office.jpg',
  },
  {
    id: 'oracle-java',
    title: 'Java Fundamental & Programming',
    issuer: 'Oracle',
    year: '2023',
    code: 'ORACLE-JF',
  },
];

export const MOMENTS_GALLERY: MomentItem[] = [
  {
    id: 'moment-detik-team',
    src: '/media/photos/detikcom-team.jpg',
    title: 'Life at Detikcom',
    subtitle: 'Product management collaboration with Engineering, Data & AI teams in Jakarta.',
    tag: 'Detikcom',
    date: '2026',
    orientation: 'portrait',
    objectPosition: 'center center',
  },
  {
    id: 'moment-letin',
    src: '/media/photos/letin-awards.jpg',
    title: 'Best Paper & Silver Medal',
    subtitle: 'National Essay Competition LETIN 5 — Universitas Bung Hatta, Padang.',
    tag: 'National Award',
    date: 'Jun 2025',
    orientation: 'portrait',
    objectPosition: 'center 58%',
  },
  {
    id: 'moment-graduation',
    src: '/media/photos/graduation-unri.jpg',
    title: 'S.Kom Milestone · GPA 3.95',
    subtitle: 'Celebrating four years of Computer Science, thesis research, and community leadership.',
    tag: 'Graduation',
    date: '2026',
    orientation: 'portrait',
    objectPosition: 'center 65%',
  },
  {
    id: 'moment-bi',
    src: '/media/photos/bank-indonesia-intern.jpg',
    title: 'Bank Indonesia Riau Cohort',
    subtitle: 'Public Relation Intern managing 600+ documents, content production, and events.',
    tag: 'Internship',
    date: 'Jul – Aug 2025',
    orientation: 'portrait',
    objectPosition: 'center center',
  },
  {
    id: 'moment-edutech',
    src: '/media/photos/edutech-summit-team.jpg',
    title: 'Riau Edutech Campus Summit',
    subtitle: '15 sponsors, 24 universities, 13,000+ students & 2,000 educators across 736 schools.',
    tag: 'Partnerships',
    date: 'Jan 2026',
    orientation: 'landscape',
    objectPosition: 'center 45%',
  },
  {
    id: 'moment-genbi',
    src: '/media/photos/genbi-tanjak.jpg',
    title: 'TANJAK Try Out Akbar',
    subtitle: 'GenBI UNRI & Bank Indonesia flagship youth education movement.',
    tag: 'Leadership',
    date: '2024 – 2025',
    orientation: 'landscape',
    objectPosition: 'center center',
  },
  {
    id: 'moment-content',
    src: '/media/photos/content-creation-showcase.jpg',
    title: 'Brand & Social Storytelling',
    subtitle: 'Content planning, reels, and visual campaigns crafted for local SMEs & communities.',
    tag: 'Creative Ops',
    date: '2024 – 2025',
    orientation: 'landscape',
    objectPosition: 'center center',
  },
];

export const CERTIFICATE_VAULT: CertificateVaultItem[] = [
  {
    id: 'vault-bnsp-cc',
    title: 'BNSP Competence — Video Content Creator',
    issuer: 'BNSP · LSP Ditekindo',
    date: 'Sept 2025',
    category: 'Credentials',
    orientation: 'portrait',
    src: '/media/certificates/bnsp-content-creator.jpg',
    downloadUrl: '/media/certificates/bnsp-content-creator.pdf',
  },
  {
    id: 'vault-bnsp-office',
    title: 'BNSP Competence — Practical Office Advanced',
    issuer: 'BNSP · LSP Ditekindo',
    date: 'Nov 2024',
    category: 'Credentials',
    orientation: 'portrait',
    src: '/media/certificates/bnsp-practical-office.jpg',
  },
  {
    id: 'vault-cfds-uiux',
    title: 'UI/UX Essentials: Basic Beginner’s Guide',
    issuer: 'CfDS FISIPOL Universitas Gadjah Mada',
    date: 'Mar 2024',
    category: 'Credentials',
    orientation: 'landscape',
    src: '/media/certificates/cfds-ugm-uiux.jpg',
  },
  {
    id: 'vault-umk-mobility',
    title: 'Virtual Mobility Program (UNRI × UMK)',
    issuer: 'Universiti Malaysia Kelantan',
    date: 'Nov 2023',
    category: 'Credentials',
    orientation: 'landscape',
    src: '/media/certificates/umk-virtual-mobility.jpg',
  },
  {
    id: 'vault-letin-best-paper',
    title: 'Best Paper — LETIN 5 National Essay',
    issuer: 'Universitas Bung Hatta & Nusantaramuda',
    date: 'Jun 2025',
    category: 'Awards',
    orientation: 'landscape',
    src: '/media/certificates/letin5-best-paper.jpg',
  },
  {
    id: 'vault-letin-silver',
    title: 'Silver Medal — LETIN 5 National Essay',
    issuer: 'Universitas Bung Hatta & Nusantaramuda',
    date: 'Jun 2025',
    category: 'Awards',
    orientation: 'landscape',
    src: '/media/certificates/letin5-silver-medal.jpg',
  },
  {
    id: 'vault-genbi-best-staff',
    title: 'Best Staff — Publication & Socialization',
    issuer: 'GenBI Komisariat Universitas Riau',
    date: 'Jul 2024',
    category: 'Awards',
    orientation: 'landscape',
    src: '/media/certificates/genbi-best-staff.jpg',
  },
  {
    id: 'vault-hackfest',
    title: 'Semi-Finalist — Social Start-Up Games × Hackfest',
    issuer: 'Universitas Ciputra Surabaya',
    date: 'Apr 2024',
    category: 'Awards',
    orientation: 'landscape',
    src: '/media/certificates/hackfest-semifinalist.jpg',
  },
  {
    id: 'vault-himalkom-head',
    title: 'Head of Social & Community Division',
    issuer: 'HIMALKOM FMIPA Universitas Riau',
    date: 'Apr 2024',
    category: 'Leadership',
    orientation: 'portrait',
    src: '/media/certificates/himalkom-head-sosmas.jpg',
  },
  {
    id: 'vault-himalkom-speaker',
    title: 'Guest Speaker — SOSMAS Upgrading',
    issuer: 'HIMALKOM FMIPA Universitas Riau',
    date: 'Mar 2024',
    category: 'Leadership',
    orientation: 'landscape',
    src: '/media/certificates/himalkom-speaker.jpg',
  },
  {
    id: 'vault-genbi-total-impact',
    title: 'Committee — GenBI Total Impact 2024',
    issuer: 'Bank Indonesia & GenBI UNRI',
    date: 'Nov 2024',
    category: 'Leadership',
    orientation: 'landscape',
    src: '/media/certificates/genbi-total-impact.jpg',
  },
  {
    id: 'vault-genbi-entrepreneur',
    title: 'GenBI Entrepreneur Class (GES)',
    issuer: 'Bank Indonesia & GenBI UNRI',
    date: 'Sept 2024',
    category: 'Leadership',
    orientation: 'landscape',
    src: '/media/certificates/genbi-entrepreneur.jpg',
  },
  {
    id: 'vault-itb-indragiri',
    title: 'National Essay Competition Participant',
    issuer: 'ITB-Indragiri Expo',
    date: 'Jan 2025',
    category: 'Competitions',
    orientation: 'landscape',
    src: '/media/certificates/itb-indragiri-essay.jpg',
  },
  {
    id: 'vault-smartvation',
    title: 'SmartNesa Innovation Challenge 2024',
    issuer: 'Universitas Negeri Surabaya (UNESA)',
    date: 'Dec 2024',
    category: 'Competitions',
    orientation: 'landscape',
    src: '/media/certificates/smartvation-unesa.jpg',
  },
  {
    id: 'vault-inosains',
    title: 'INOSAINs Vokasi National Paper Competition',
    issuer: 'BEM Fakultas Vokasi UNESA',
    date: 'Dec 2024',
    category: 'Competitions',
    orientation: 'landscape',
    src: '/media/certificates/inosains-unesa.jpg',
  },
  {
    id: 'vault-telkom-brain',
    title: 'International Brain Challenge Season 3',
    issuer: 'Telkom University Surabaya',
    date: 'Dec 2024',
    category: 'Competitions',
    orientation: 'landscape',
    src: '/media/certificates/telkom-brain-challenge.jpg',
  },
  {
    id: 'vault-iyalo',
    title: 'Youth Forest Guardian (CIG-Pro)',
    issuer: 'Ministry of Environment & Forestry · IYALO',
    date: 'Oct 2024',
    category: 'Competitions',
    orientation: 'landscape',
    src: '/media/certificates/iyalo-climate.jpg',
  },
  {
    id: 'vault-sosiologi-video',
    title: 'National Creative Video Competition',
    issuer: 'Sosiologi Expo Season V · UNRI',
    date: 'Sept 2024',
    category: 'Competitions',
    orientation: 'landscape',
    src: '/media/certificates/sosiologi-video-kreatif.jpg',
  },
];

export const PM_PHASES: PmPhase[] = [
  {
    id: 'discover',
    step: '01',
    title: 'Diagnose',
    tagline: 'Performance audits & problem framing',
    description:
      'Review channel-level behavior, traffic distribution, and stakeholder constraints to separate signal from noise before writing a spec.',
    artifacts: ['GA4 & Looker Audits', 'CTR Diagnostics', 'Stakeholder Interviews'],
    matchedSkills: [
      'Product Performance Analysis',
      'System & Data Analysis',
      'Data Processing',
      'Google Analytics 4',
      'Looker Studio',
      'Problem Solving',
    ],
  },
  {
    id: 'define',
    step: '02',
    title: 'Specify',
    tagline: 'PRDs, user flows & wireframes',
    description:
      'Translate business requirements into scoped Product Requirement Documents, clean user flows, and Figma wireframes ready for review.',
    artifacts: ['PRDs', 'User Flow Maps', 'Figma Wireframes'],
    matchedSkills: [
      'Product Requirements',
      'PRD Writing',
      'Feature Planning',
      'User Flow Mapping',
      'Figma',
      'Stakeholder Communication',
      'Google Workspace',
    ],
  },
  {
    id: 'build',
    step: '03',
    title: 'Build & Coordinate',
    tagline: 'Cross-functional delivery',
    description:
      'Work directly with engineering, data, design, and AI teams—balancing system specs, sprint milestones, and practical constraints.',
    artifacts: ['UML & System Specs', 'Sprint Coordination', 'Python Pipelines'],
    matchedSkills: [
      'Python',
      'System & Data Analysis',
      'Cross-functional Collaboration',
      'Leadership',
      'Adaptability',
      'Microsoft Office',
    ],
  },
  {
    id: 'optimize',
    step: '04',
    title: 'Optimize',
    tagline: 'Post-launch review & next cycle',
    description:
      'Track engagement and CTR shifts, summarize findings clearly for leadership, and turn performance gaps into the next roadmap cycle.',
    artifacts: ['Optimization Roadmaps', 'Executive Decks', 'Forecast Reports'],
    matchedSkills: [
      'Product Optimization',
      'Product Performance Analysis',
      'Looker Studio',
      'Google Analytics 4',
      'Canva',
      'Stakeholder Communication',
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'pm',
    label: 'Product Management',
    accent: 'berry',
    items: [
      'Product Performance Analysis',
      'Product Requirements',
      'PRD Writing',
      'Feature Planning',
      'User Flow Mapping',
      'Product Optimization',
    ],
  },
  {
    id: 'tech',
    label: 'Technical Skills',
    accent: 'iris',
    items: ['System & Data Analysis', 'Data Processing', 'Python'],
  },
  {
    id: 'tools',
    label: 'Tools',
    accent: 'sage',
    items: [
      'Google Analytics 4',
      'Looker Studio',
      'Figma',
      'Microsoft Office',
      'Google Workspace',
      'Canva',
    ],
  },
  {
    id: 'soft',
    label: 'Soft Skills',
    accent: 'gold',
    items: [
      'Cross-functional Collaboration',
      'Stakeholder Communication',
      'Problem Solving',
      'Leadership',
      'Adaptability',
    ],
  },
];

export const ACCENT_STYLES = {
  berry: {
    pill: 'bg-[#FBEAF0] text-[#8E3050] border-[#9E3B5C]/20',
    dot: 'bg-[#9E3B5C]',
    iconBg: 'bg-[#FBEAF0] text-[#9E3B5C]',
    ring: 'border-[#9E3B5C]/35',
    glow: 'from-[#F6C8D6]/55 to-[#FDF0F3]/20',
    text: 'text-[#9E3B5C]',
  },
  sage: {
    pill: 'bg-[#E7F4F0] text-[#216154] border-[#266D5E]/20',
    dot: 'bg-[#266D5E]',
    iconBg: 'bg-[#E7F4F0] text-[#266D5E]',
    ring: 'border-[#266D5E]/35',
    glow: 'from-[#C8EBE1]/55 to-[#EEF9F5]/20',
    text: 'text-[#266D5E]',
  },
  iris: {
    pill: 'bg-[#F0EBFB] text-[#4E3982] border-[#5D4696]/20',
    dot: 'bg-[#5D4696]',
    iconBg: 'bg-[#F0EBFB] text-[#5D4696]',
    ring: 'border-[#5D4696]/35',
    glow: 'from-[#DCD0F5]/55 to-[#F6F3FD]/20',
    text: 'text-[#5D4696]',
  },
  gold: {
    pill: 'bg-[#FCF2E1] text-[#84561E] border-[#946326]/22',
    dot: 'bg-[#946326]',
    iconBg: 'bg-[#FCF2E1] text-[#946326]',
    ring: 'border-[#946326]/35',
    glow: 'from-[#F8DFB8]/60 to-[#FEF8EE]/20',
    text: 'text-[#946326]',
  },
} as const;
