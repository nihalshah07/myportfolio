/**
 * Nihal Shah — Curated High-Signal Portfolio Data
 * 16 crisp, scannable nodes across 3 balanced tiers for maximum readability.
 */
window.PORTFOLIO_DATA = {
  columns: [
    { key: 'roles',    label: '01 · Experience & Education' },
    { key: 'programs', label: '02 · Mandates & Products' },
    { key: 'skills',   label: '03 · Capabilities & Certs' }
  ],

  presets: {
    all:         { label: 'All', focus: 'google-cloud', nodes: null },
    cloud:       { label: 'Cloud & RFP', focus: 'sbi-lz', nodes: ['google-cloud', 'sbi-lz', 'rfp-cycles', 'gcp-data', 'rfp-gov', 'google-pm-cert', 'ai-gcp-certs'] },
    genai:       { label: 'GenAI & Products', focus: 'asha-saathi', nodes: ['google-cloud', 'telus', 'summit-csr', 'asha-saathi', 'genai-qa', 'agile-sdlc', 'ai-gcp-certs'] },
    engineering: { label: 'Agile & Engineering', focus: 'alhabib', nodes: ['alhabib', 'kashmir-u', 'smartwatch', 'web-commerce', 'agile-sdlc', 'rfp-gov', 'google-pm-cert'] }
  },

  nodes: [
    // Column 1: Experience & Education (4)
    {
      id: 'google-cloud',
      col: 'roles',
      label: 'Google Cloud',
      meta: 'PM Apprentice · Apr 2025 – Present',
      category: 'Experience · Mumbai',
      metric: '19 Engagements · 5 SBI Entities',
      summary: 'Leading cross-functional cloud execution for State Bank of India across GCP Landing Zone infrastructure, multi-vendor RFP procurement, executive enablement, and flagship CXO summits.',
      link: 'experience.html#google-cloud',
      linkLabel: 'View on Experience'
    },
    {
      id: 'telus',
      col: 'roles',
      label: 'Telus International',
      meta: 'Online Project Data Analyst · 2024 – 2025',
      category: 'Experience · Remote',
      metric: '98.5% SLA Task Quality',
      summary: 'Led dataset validation and quality evaluation projects for generative AI model training, consistently exceeding throughput and accuracy SLA benchmarks.',
      link: 'experience.html#telus',
      linkLabel: 'View on Experience'
    },
    {
      id: 'alhabib',
      col: 'roles',
      label: 'Alhabib Travels',
      meta: 'PDM & PM Intern · Oct 2023 – Oct 2024',
      category: 'Experience · Srinagar',
      metric: '−25% Critical Deployment Bugs',
      summary: 'Progressed from PM Intern establishing Agile ceremonies to Project Development Manager overseeing live production SDLC releases for commercial web platforms.',
      link: 'experience.html#alhabib-pm',
      linkLabel: 'View on Experience'
    },
    {
      id: 'kashmir-u',
      col: 'roles',
      label: 'University of Kashmir',
      meta: 'B.E. Computer Science · 2019 – 2024',
      category: 'Education · Srinagar',
      metric: 'Engineering Foundation',
      summary: 'Bachelor of Engineering in Computer Science combining systems engineering, networking fundamentals, and an assistive IoT smartwatch capstone (plus early web dev internship at Inter Digital).',
      link: 'certificates.html#education',
      linkLabel: 'View Education'
    },

    // Column 2: Key Mandates & Products (6)
    {
      id: 'sbi-lz',
      col: 'programs',
      label: 'SBI GCP Landing Zone',
      meta: '300 + 50 Mbps · BGP & IPsec',
      category: 'Enterprise Mandate',
      metric: '300 Mbps + 50 Mbps DC',
      summary: 'Coordinated Google engineering, partner SISL, Airtel Business, and SBI teams to deliver high-speed interconnects with BGP routing, IPsec encryption, and InfoSec allowlisting.',
      link: 'experience.html#google-cloud',
      linkLabel: 'Read Track Details'
    },
    {
      id: 'rfp-cycles',
      col: 'programs',
      label: 'CSP & Martech RFPs',
      meta: '8 Bidders · One Google Won',
      category: 'Procurement Governance',
      metric: '100% Milestone Compliance',
      summary: 'Directed end-to-end CSP selection (8 qualified bidders) and led the unified “One Google” Web Analytics & Martech proposal integrating BigQuery, Looker, and GCP.',
      link: 'experience.html#google-cloud',
      linkLabel: 'Read Track Details'
    },
    {
      id: 'summit-csr',
      col: 'programs',
      label: 'Startup Summit & CSR',
      meta: '300+ CXOs · 400+ Googlers',
      category: 'Executive Ops & Community',
      metric: '600+ Profiled DB · $10/hr Match',
      summary: 'Led the Demo Division for the Google Cloud Startup Summit (Connection Catalyst Demo) and mobilized 400+ Googlers for Google Serve volunteering.',
      link: 'experience.html#google-cloud',
      linkLabel: 'Read Track Details'
    },
    {
      id: 'asha-saathi',
      col: 'programs',
      label: 'ASHA Saathi AI PWA',
      meta: 'Voice-First · Saves 11 min / visit',
      category: 'Flagship Product',
      metric: '6 MoHFW Registers Unified',
      summary: 'Offline-first clinical PWA converting Hindi/Hinglish home-visit voice notes into structured records with deterministic triage rules, Face ID auth, ward heat-maps, and 1-click Form-AAA PDFs.',
      link: 'projects.html#asha-saathi',
      linkLabel: 'Open Case Study'
    },
    {
      id: 'smartwatch',
      col: 'programs',
      label: 'Accessibility Smartwatch',
      meta: 'IoT Prototype · +40% Satisfaction',
      category: 'Hardware & Assistive Tech',
      metric: '₹50,000 Budget · 7 Months',
      summary: 'Complete prototype lifecycle for a tactile/haptic smartwatch with ultrasonic obstacle detection, gesture navigation, and multilingual voice assistance.',
      link: 'projects.html#smartwatch',
      linkLabel: 'Open Case Study'
    },
    {
      id: 'web-commerce',
      col: 'programs',
      label: 'Travel & E-Commerce',
      meta: '−30% Load Time · −25% Bugs',
      category: 'Commercial Platforms',
      metric: '2 Live Web Platforms',
      summary: 'Delivered ShoppingInKashmir.com (ERP inventory sync & payments, −30% page load) and continuous SDLC releases for AlhabibTravels.com.',
      link: 'projects.html#shopping-kashmir',
      linkLabel: 'Open Case Studies'
    },

    // Column 3: Core Capabilities & Verified Certs (6)
    {
      id: 'gcp-data',
      col: 'skills',
      label: 'GCP, BigQuery & Looker',
      meta: 'Cloud, Data & BGP Networking',
      category: 'Technical Stack',
      metric: 'GKE · Cloud SQL · IPsec',
      summary: 'GCP Landing Zones, GKE, BigQuery warehousing, Looker BI, Cloud SQL, OSI/TCP-IP, subnetting/CIDR, BGP dynamic routing, and IPsec firewall encryption.',
      link: 'about.html#skills-studio',
      linkLabel: 'View Competency Studio'
    },
    {
      id: 'genai-qa',
      col: 'skills',
      label: 'GenAI & Model QA',
      meta: 'Gemini · NotebookLM · Data Eval',
      category: 'AI Delivery',
      metric: '5 DGM Divisions · 98.5% SLA',
      summary: 'Enterprise GenAI discovery and POC scoping (Gemini Enterprise, NotebookLM), executive DGM enablement, and dataset quality evaluation.',
      link: 'about.html#skills-studio',
      linkLabel: 'View Competency Studio'
    },
    {
      id: 'rfp-gov',
      col: 'skills',
      label: 'RFP & Vendor Governance',
      meta: 'EVM · WBS · C-Suite Alignment',
      category: 'Program Governance',
      metric: 'GIAP TalentSprint 5/5',
      summary: 'Competitive solicitation, partner selection, Earned Value Management, Work Breakdown Structures, budgeting, forecasting, and executive reporting.',
      link: 'about.html#skills-studio',
      linkLabel: 'View Competency Studio'
    },
    {
      id: 'agile-sdlc',
      col: 'skills',
      label: 'Agile & SDLC Delivery',
      meta: 'Scrum · Jira · Risk Mitigation',
      category: 'Methodology & Tooling',
      metric: 'Jira · Confluence · MS Project',
      summary: 'Sprint planning, backlog grooming, Hybrid/Waterfall governance, SLA tracking, and deployment risk mitigation across engineering teams.',
      link: 'about.html#skills-studio',
      linkLabel: 'View Competency Studio'
    },
    {
      id: 'google-pm-cert',
      col: 'skills',
      label: 'Google PM Certified',
      meta: 'Verified · ID NV1R8YP6GWSN',
      category: 'Credential · Apr 2025',
      metric: 'Google · Coursera',
      summary: 'Google Project Management Professional Certificate covering Agile/Scrum, documentation, risk controls, and stakeholder governance.',
      link: 'certificates.html#google-pm',
      linkLabel: 'Verify Certificate'
    },
    {
      id: 'ai-gcp-certs',
      col: 'skills',
      label: 'Google AI & GCP Certs',
      meta: 'AI Essentials · Data Transform',
      category: 'Verified Credentials',
      metric: '2 Coursera Certificates',
      summary: 'Google AI Essentials Specialization (QWIRWJVPEGW4) and Exploring Data Transformation with Google Cloud (OG5K4KQNKT6X).',
      link: 'certificates.html#google-ai',
      linkLabel: 'Verify Certificates'
    }
  ],

  // 22 high-signal adjacent-tier relationships (zero tangled spiderweb)
  edges: [
    // Col 1 -> Col 2
    { s: 'google-cloud', t: 'sbi-lz', rel: 'Delivered' },
    { s: 'google-cloud', t: 'rfp-cycles', rel: 'Directed' },
    { s: 'google-cloud', t: 'summit-csr', rel: 'Led' },
    { s: 'telus',        t: 'asha-saathi', rel: 'Informed QA' },
    { s: 'alhabib',      t: 'web-commerce', rel: 'Shipped' },
    { s: 'kashmir-u',    t: 'smartwatch', rel: 'Capstone' },
    { s: 'kashmir-u',    t: 'web-commerce', rel: 'CS Base' },

    // Col 2 -> Col 3
    { s: 'sbi-lz',       t: 'gcp-data', rel: 'Built on' },
    { s: 'sbi-lz',       t: 'rfp-gov', rel: 'Governed via' },
    { s: 'rfp-cycles',   t: 'gcp-data', rel: 'Unified' },
    { s: 'rfp-cycles',   t: 'rfp-gov', rel: 'Applied' },
    { s: 'rfp-cycles',   t: 'google-pm-cert', rel: 'Aligned with' },
    { s: 'summit-csr',   t: 'genai-qa', rel: 'Showcased' },
    { s: 'summit-csr',   t: 'rfp-gov', rel: 'C-Suite' },
    { s: 'asha-saathi',  t: 'genai-qa', rel: 'Voice AI' },
    { s: 'asha-saathi',  t: 'agile-sdlc', rel: 'Built via' },
    { s: 'asha-saathi',  t: 'ai-gcp-certs', rel: 'Applied' },
    { s: 'smartwatch',   t: 'rfp-gov', rel: 'Budgeted' },
    { s: 'smartwatch',   t: 'agile-sdlc', rel: 'Iterated' },
    { s: 'web-commerce', t: 'agile-sdlc', rel: 'Managed via' },
    { s: 'web-commerce', t: 'google-pm-cert', rel: 'Reinforced' },
    { s: 'sbi-lz',       t: 'ai-gcp-certs', rel: 'Certified' }
  ],

  caseStudies: {
    'asha-saathi': {
      category: 'Voice-First AI Clinical PWA',
      title: 'ASHA Saathi',
      period: 'AI & Public Health Product',
      metrics: [
        { val: '11 min', label: 'Saved per home visit' },
        { val: '6', label: 'MoHFW registers unified' },
        { val: 'Offline', label: 'First resilient PWA' }
      ],
      challenge: 'Frontline ASHA health workers spend excessive time duplicating handwritten notes across six separate Ministry of Health & Family Welfare (MoHFW) registers — often in low-connectivity rural environments.',
      solution: 'Built an offline-first clinical Progressive Web App that converts natural Hindi and Hinglish home-visit voice notes into timestamp-grounded structured records across Parivar, RCH/ANC, NCD, 21-day CRS births/deaths, drug kit stock, and HBNC follow-ups.',
      highlights: [
        'Deterministic MoHFW clinical triage rule engine for reliable risk stratification',
        'Biometric Face ID authentication protecting sensitive maternal & community health data',
        'Live ward-level risk heat-maps with automated outbreak alert flags',
        '1-click Form-AAA monthly incentive PDF generation to eliminate double-entry paperwork'
      ],
      stack: ['Progressive Web App', 'Offline-First Sync', 'Hindi/Hinglish Voice AI', 'Clinical Rule Engine', 'Biometric Auth', 'PDF Generation'],
      graphNode: 'asha-saathi',
      liveUrl: null
    },
    smartwatch: {
      category: 'Hardware & Assistive IoT Prototype',
      title: 'Accessibility Smartwatch',
      period: '7-Month Lifecycle · ₹50,000 Budget',
      metrics: [
        { val: '+40%', label: 'User satisfaction lift' },
        { val: '₹50,000', label: 'Budget delivered within' },
        { val: '7 Mo', label: 'Prototype schedule' }
      ],
      challenge: 'Visually and hearing-impaired individuals face daily navigation and situational-awareness hurdles where standard visual-heavy wearables fall short.',
      solution: 'Spearheaded the complete prototype development lifecycle of an assistive smartwatch combining tactile/haptic feedback patterns, ultrasonic obstacle detection, gesture navigation, and multilingual voice assistance.',
      highlights: [
        'Managed full scope, schedule, vendor sourcing, and ₹50,000 hardware budget over 7 months',
        'Integrated ultrasonic obstacle sensing with intuitive tactile and haptic alert encoding',
        'Iterative usability testing yielded a 40% increase in satisfaction among target users'
      ],
      stack: ['IoT Hardware', 'Ultrasonic Sensors', 'Haptic Feedback', 'Multilingual Voice', 'Budget & WBS Control', 'User Testing'],
      graphNode: 'smartwatch',
      liveUrl: null
    },
    'shopping-kashmir': {
      category: 'E-Commerce & ERP Marketplace',
      title: 'ShoppingInKashmir.com',
      period: 'Commercial Web Deployment',
      metrics: [
        { val: '−30%', label: 'Page-load time reduction' },
        { val: 'ERP Sync', label: 'Automated inventory' },
        { val: 'Secure', label: 'Payment compliance' }
      ],
      challenge: 'Launching a dependable regional e-commerce marketplace required real-time inventory accuracy, fast page loads on variable mobile networks, and reliable checkout.',
      solution: 'Led planning, developer coordination, and production release of a secure marketplace with automated ERP inventory synchronization and optimized payment gateway flows using Agile sprint tracking.',
      highlights: [
        'Utilized Agile backlog prioritization and performance sprints to cut page-load times by 30%',
        'Automated ERP inventory synchronization to prevent overselling',
        'Hardened payment gateway integrations and checkout reliability'
      ],
      stack: ['E-Commerce', 'ERP Inventory Sync', 'Payment Gateways', 'Agile Tracking', 'Web Performance'],
      graphNode: 'web-commerce',
      liveUrl: 'https://www.shoppinginkashmir.com'
    },
    'alhabib-platform': {
      category: 'Commercial Travel Platform',
      title: 'AlhabibTravels.com',
      period: 'Full SDLC · Srinagar',
      metrics: [
        { val: '−25%', label: 'Critical deployment bugs' },
        { val: 'Agile', label: 'Scrum transformation' },
        { val: 'Live', label: 'Continuous deployments' }
      ],
      challenge: 'Frequent updates to a live commercial travel platform carried high risk of booking regressions and misaligned marketing release schedules.',
      solution: 'Directed end-to-end SDLC updates, established Scrum ceremonies (daily standups, sprint planning, backlog grooming), and instituted risk-mitigation deployment checklists.',
      highlights: [
        'Reduced critical production deployment bugs by 25% via structured risk controls',
        'Translated multi-track business requirements into crisp technical specifications',
        'Aligned engineering release cadence directly with seasonal travel marketing goals'
      ],
      stack: ['Full SDLC', 'Scrum Ceremonies', 'Release Management', 'Risk Mitigation', 'Requirements Gathering'],
      graphNode: 'web-commerce',
      liveUrl: 'https://www.alhabibtravels.com'
    }
  },

  quickLinks: [
    { title: 'Home & Knowledge Graph', type: 'Page', url: 'index.html', keywords: 'home hero portrait graph lineage' },
    { title: 'About & Competencies', type: 'Page', url: 'about.html', keywords: 'about bio skills tools languages' },
    { title: 'Experience', type: 'Page', url: 'experience.html', keywords: 'google cloud sbi telus alhabib career' },
    { title: 'Projects & Case Studies', type: 'Page', url: 'projects.html', keywords: 'asha saathi smartwatch ecommerce travel' },
    { title: 'Certificates & Education', type: 'Page', url: 'certificates.html', keywords: 'coursera google pm ai gcp kashmir' },
    { title: 'Contact', type: 'Page', url: 'contact.html', keywords: 'email phone linkedin github' },
    { title: 'Download Resume (PDF)', type: 'File', url: 'assets/Nihal_Shah_Resume.pdf', keywords: 'cv pdf resume download' }
  ]
};
