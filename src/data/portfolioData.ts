export type ProjectCategory = 'all' | 'fullstack' | 'ml' | 'blockchain';

export interface QuickStat {
  id: string;
  value: string;
  label: string;
  detail: string;
}

export interface AboutHighlight {
  id: string;
  emoji: string;
  title: string;
  subtitle: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  summary: string;
  span?: 'wide' | 'normal';
  skills: string[];
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  period: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  featured?: boolean;
  impactNote: string;
  summary: string;
  image: string;
  imageAlt: string;
  liveUrl?: string;
  repoUrl?: string;
  techStack: string[];
  metrics: ProjectMetric[];
  caseStudy: {
    problem: string;
    architecture: string;
    highlights: string[];
    outcome: string;
  };
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  duration: string;
  focus: string;
  highlights: string[];
}

export interface AchievementItem {
  id: string;
  metric: string;
  title: string;
  description: string;
  context: string;
  href?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  score: string;
  period: string;
  note: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  domain: string;
}

export const PROFILE = {
  brand: 'ASC.',
  firstName: 'Athota Sridhara',
  lastName: 'Chakravarthy',
  fullName: 'Athota Sridhara Chakravarthy',
  statusBadge: '2026 B.Tech Graduate · Open to SDE-1, Full-Stack & AI/ML Roles',
  subtitle:
    'Full-Stack Software Engineer & AI/ML Developer building production web platforms, AI-powered counseling tools, and scalable backend systems.',
  degreeLine: 'Computer Science & Business Systems · Batch 2026',
  currentRoleLine: 'Full Stack Trainee · KodNest, Bengaluru',
  location: 'Bengaluru / Andhra Pradesh, India',
  email: 'athotasridharchakravarthy@gmail.com',
  phone: '+91 94414 19596',
  phoneHref: 'tel:+919441419596',
  githubUrl: 'https://github.com/bunny-arc',
  linkedinUrl: 'https://www.linkedin.com/in/athotasridharchakravarthy',
  flagshipUrl: 'https://bridge-to-btech.web.app/',
};

export const HERO_TECH_PILLS: string[] = [
  'Java',
  'Python',
  'React.js',
  'Node.js',
  'MongoDB',
  'Gemini AI',
];

export const QUICK_STATS: QuickStat[] = [
  {
    id: 'projects',
    value: '5+',
    label: 'Shipped Full-Stack & AI Projects',
    detail: 'Production EdTech, ML diagnostics & Web3 security',
  },
  {
    id: 'internships',
    value: '3',
    label: 'Industry & R&D Internships (9+ Mos)',
    detail: 'KodNest · SmartBridge · MNIT Jaipur',
  },
  {
    id: 'users',
    value: '1,500+',
    label: 'Active Production Users',
    detail: '25+ local businesses & 200+ concurrent sessions',
  },
  {
    id: 'colleges',
    value: '300+',
    label: 'Engineering Colleges Analyzed',
    detail: 'All 26 AP districts · AP EAPCET & JEE cutoffs',
  },
];

export const ABOUT_PARAGRAPHS: string[] = [
  'Final-year B.Tech graduate in Computer Science & Business Systems from Vishnu Institute of Technology, Bhimavaram (CGPA: 7.3/10), currently sharpening enterprise Java Full Stack engineering at KodNest, Bengaluru. Experienced in building end-to-end production web applications, multimodal AI integrations, and 5G/6G wireless machine learning pipelines.',
  'My flagship live platform, The Bridge, analyzes AP EAPCET and JEE cutoffs across 300+ engineering colleges and all 26 districts of Andhra Pradesh with Google Gemini AI recommendations, dual MongoDB Atlas + JSON fallback persistence, and Google OAuth 2.0 + JWT + OTP authentication.',
  'Across industry and R&D roles at KodNest, SmartBridge (APSCHE & Google for Developers India Edu Program), and MNIT Jaipur, I have shipped production software serving 1,500+ users, built 5G/6G Channel State Information pipelines over 50,000 samples, and deployed 5 ML models averaging 91% accuracy.',
];

export const ABOUT_HIGHLIGHTS: AboutHighlight[] = [
  {
    id: 'degree',
    emoji: '🎓',
    title: 'B.Tech CSBS (2026)',
    subtitle: 'Vishnu Institute of Technology · CGPA 7.3',
  },
  {
    id: 'kodnest',
    emoji: '💻',
    title: 'Full Stack Trainee',
    subtitle: 'KodNest, Bengaluru (Apr 2026 – Present)',
  },
  {
    id: 'mnit',
    emoji: '🔬',
    title: 'R&D Intern',
    subtitle: 'MNIT Jaipur (5G/6G Wireless & ML)',
  },
  {
    id: 'location',
    emoji: '📍',
    title: 'Bengaluru / Andhra Pradesh',
    subtitle: 'Open to Remote & Relocation',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Languages',
    summary: 'Systems programming, enterprise OOP & relational querying',
    span: 'normal',
    skills: ['Python', 'Java', 'JavaScript (ES6+)', 'C', 'C++', 'SQL'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    summary: 'Component systems, responsive styling & installable PWAs',
    span: 'normal',
    skills: ['React.js', 'Angular', 'Tailwind CSS', 'HTML5', 'CSS3', 'Responsive PWA'],
  },
  {
    id: 'backend',
    title: 'Backend & Auth',
    summary: 'Scalable REST services, OAuth 2.0, JWT & OTP email workflows',
    span: 'normal',
    skills: [
      'Node.js',
      'Express.js',
      'RESTful APIs',
      'Google OAuth 2.0',
      'JWT',
      'Nodemailer (SMTP)',
    ],
  },
  {
    id: 'databases',
    title: 'Databases & Cloud',
    summary: 'Fault-tolerant NoSQL/SQL persistence & cloud hosting',
    span: 'normal',
    skills: [
      'MongoDB Atlas',
      'Mongoose',
      'MySQL',
      'Google Firestore',
      'Firebase Hosting',
      'Git & GitHub',
    ],
  },
  {
    id: 'aiml',
    title: 'AI / ML & Data',
    summary: 'Multimodal LLMs, deep learning vision & signal analytics',
    span: 'wide',
    skills: [
      'Google Gemini API',
      'PyTorch',
      'TensorFlow',
      'Scikit-learn',
      'OpenCV',
      'Pandas & NumPy',
      'Power BI',
    ],
  },
  {
    id: 'security',
    title: 'Security & Core CS',
    summary: 'Decentralized ledgers, encryption & computer science foundations',
    span: 'wide',
    skills: [
      'EOS Blockchain',
      'IPFS',
      'Smart Contracts',
      'AES-256',
      'DSA',
      'OOP',
      'DBMS',
      'OS & Networks',
    ],
  },
];

export const SKILL_GLOBE_TAGS: { label: string; group: string; filterTerm: string }[] = [
  { label: 'React.js', group: 'Frontend', filterTerm: 'React.js' },
  { label: 'Node.js', group: 'Backend', filterTerm: 'Node.js' },
  { label: 'Java', group: 'Languages', filterTerm: 'Java' },
  { label: 'Python', group: 'Languages', filterTerm: 'Python' },
  { label: 'Gemini API', group: 'AI / ML', filterTerm: 'Gemini API' },
  { label: 'MongoDB Atlas', group: 'Databases', filterTerm: 'MongoDB Atlas' },
  { label: 'PyTorch', group: 'AI / ML', filterTerm: 'PyTorch' },
  { label: 'Express.js', group: 'Backend', filterTerm: 'Express.js' },
  { label: 'Tailwind CSS', group: 'Frontend', filterTerm: 'Tailwind CSS' },
  { label: 'OAuth 2.0 / JWT', group: 'Backend', filterTerm: 'OAuth 2.0' },
  { label: 'EOS Blockchain', group: 'Security', filterTerm: 'EOS Blockchain' },
  { label: 'IPFS', group: 'Security', filterTerm: 'IPFS' },
  { label: 'AES-256', group: 'Security', filterTerm: 'AES-256' },
  { label: 'Transformers', group: 'AI / ML', filterTerm: 'Transformers' },
  { label: 'OpenCV', group: 'AI / ML', filterTerm: 'OpenCV' },
  { label: 'Flask', group: 'Backend', filterTerm: 'Flask' },
  { label: 'Google Firestore', group: 'Databases', filterTerm: 'Firestore' },
  { label: 'Firebase Hosting', group: 'Cloud', filterTerm: 'Firebase Hosting' },
  { label: 'Twilio', group: 'Backend', filterTerm: 'Twilio' },
  { label: 'CNN', group: 'AI / ML', filterTerm: 'CNN' },
  { label: 'Pandas', group: 'Data', filterTerm: 'Pandas' },
  { label: 'Smart Contracts', group: 'Security', filterTerm: 'Smart Contracts' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'the-bridge',
    title: 'The Bridge — Engineering Counseling & Web Options Predictor',
    tagline: 'Featured #1 · Full-stack EdTech counseling portal & AI advisor',
    period: '2026',
    category: 'fullstack',
    categoryLabel: 'Full-Stack & AI',
    featured: true,
    impactNote: 'Live PWA · 300+ Colleges · Gemini AI',
    summary:
      'Full-stack EdTech counseling portal analyzing AP EAPCET & JEE cutoff data across 300+ engineering colleges and all 26 districts of Andhra Pradesh. Features rank- and category-based web-option priority lists, live branch eligibility checks, seat-allotment simulation, and a 4-year ROI & cutoff-matrix calculator.',
    image: '/src/assets/images/obsidian_the_bridge_3d_1796806598208.jpg',
    imageAlt: 'Obsidian 3D isometric campus data matrix with electric cyan and indigo bridges representing The Bridge',
    liveUrl: 'https://bridge-to-btech.web.app/',
    techStack: [
      'Node.js',
      'Express.js',
      'MongoDB Atlas',
      'Tailwind CSS',
      'Gemini API',
      'OAuth 2.0 / JWT',
      'Firebase Hosting',
    ],
    metrics: [
      { label: 'Colleges Analyzed', value: '300+' },
      { label: 'AP Districts', value: '26 / 26' },
      { label: 'Persistence', value: 'Atlas+JSON' },
      { label: 'Auth Security', value: 'OAuth+OTP' },
    ],
    caseStudy: {
      problem:
        'Engineering aspirants navigating AP EAPCET and JEE counseling struggle with scattered cutoff PDFs, complex rank/category seat matrices, and zero visibility into 4-year fee-to-placement ROI across Andhra Pradesh.',
      architecture:
        'Node.js and Express.js backend paired with fault-tolerant dual persistence (MongoDB Atlas via Mongoose with automatic local JSON fallback), Firebase Hosting PWA delivery, Google Gemini API contextual advisory, and multi-factor auth combining Google OAuth 2.0, JWT sessions, and 6-digit email OTP verification via Nodemailer + Gmail SMTP.',
      highlights: [
        'Integrated Google Gemini API for contextual branch recommendations and personalized admissions guidance.',
        'Built a responsive Web Options Priority Sheet with smart auto-ordering, one-click PDF export, and automated email delivery.',
        'Engineered a fault-tolerant dual-persistence layer on MongoDB Atlas (Mongoose) with automatic local JSON fallback for zero downtime.',
        'Secured authentication via Google OAuth 2.0, JWT sessions, and 6-digit email OTP verification (Nodemailer + Gmail SMTP).',
      ],
      outcome:
        'Launched live at bridge-to-btech.web.app covering 300+ engineering colleges across all 26 districts of Andhra Pradesh with live branch eligibility checks, seat-allotment simulation, and 4-year ROI modeling.',
    },
  },
  {
    id: 'authprivacychain',
    title: 'AuthPrivacyChain — Blockchain-Based Cloud Access Control',
    tagline: 'Decentralized zero-trust access governance on EOS & IPFS',
    period: 'April 2026',
    category: 'blockchain',
    categoryLabel: 'Blockchain',
    impactNote: '95% Smart Contract Test Coverage',
    summary:
      'Decentralized cloud access control system leveraging EOS blockchain and IPFS with AES-256 encryption and smart contracts to eliminate single points of failure and block unauthorized access across distributed nodes.',
    image: '/src/assets/images/obsidian_authprivacy_3d_1796806598583.jpg',
    imageAlt: 'Obsidian 3D isometric cryptographic titanium cube vault linked by cyan and indigo ledger threads',
    techStack: ['EOS Blockchain', 'IPFS', 'Smart Contracts', 'AES-256', 'Node.js', 'Python'],
    metrics: [
      { label: 'Contract Tests', value: '95%' },
      { label: 'Cipher Suite', value: 'AES-256' },
      { label: 'Storage Layer', value: 'IPFS' },
      { label: 'Ledger Engine', value: 'EOS' },
    ],
    caseStudy: {
      problem:
        'Centralized cloud identity providers introduce single points of failure where compromised credentials or mutable server logs allow undetected unauthorized file access.',
      architecture:
        'Separates encrypted file payloads (AES-256 encrypted and pinned to content-addressed IPFS nodes) from access policies enforced immutably via EOS smart contracts orchestrated by Node.js and Python microservices.',
      highlights: [
        'Achieved 95% automated smart contract test coverage validating access grant, revocation, and unauthorized probe rejection paths.',
        'Eliminated single-node custody risks by pairing AES-256 encryption with decentralized IPFS content addressing.',
        'Enforced deterministic on-chain audit trails blocking unauthorized cloud requests across distributed nodes.',
      ],
      outcome:
        'Delivered a production-tested decentralized cloud access prototype proving verifiable zero-trust privacy guarantees.',
    },
  },
  {
    id: 'har-fall-detection',
    title: 'Human Activity Recognition & Fall Detection',
    tagline: 'Hybrid PCNN-Transformer deep learning over UCI HAR sensor telemetry',
    period: 'Oct – Dec 2025',
    category: 'ml',
    categoryLabel: 'Machine Learning',
    impactNote: '94.3% Accuracy · 3.2% False-Negative Rate',
    summary:
      'Hybrid PCNN-Transformer deep learning model trained on the UCI HAR dataset (10,299 samples). Built an automated signal preprocessing pipeline that cut data preparation time from 4.5 hrs to 2.7 hrs.',
    image: '/src/assets/images/obsidian_har_signals_3d_1796806598897.jpg',
    imageAlt: 'Obsidian 3D cyan and indigo signal waveform ribbons surrounding a geometric motion silhouette',
    techStack: ['Python', 'PyTorch', 'Transformers', 'Pandas', 'Signal Processing'],
    metrics: [
      { label: 'Accuracy', value: '94.3%' },
      { label: 'False-Negative', value: '3.2%' },
      { label: 'Dataset Size', value: '10,299' },
      { label: 'Prep Speedup', value: '4.5h → 2.7h' },
    ],
    caseStudy: {
      problem:
        'Standard single-stream CNN models miss long-range temporal cues when distinguishing critical falls from sudden daily movements, leading to unsafe false-negative rates in healthcare telemetry.',
      architecture:
        'Automated Python/Pandas signal cleaning, windowing, and normalization pipeline feeding a PyTorch Hybrid Parallel CNN + Transformer Encoder network trained across 10,299 UCI HAR multi-axis sensor samples.',
      highlights: [
        'Reached 94.3% classification accuracy with a low 3.2% false-negative rate on safety-critical fall transitions.',
        'Engineered an automated signal preprocessing pipeline that cut dataset preparation time by 40% (from 4.5 hours down to 2.7 hours).',
        'Combined Parallel CNN local spatial filters with Transformer self-attention for long-horizon sequence modeling.',
      ],
      outcome:
        'Validated an accurate, repeatable deep learning HAR pipeline suitable for real-time wearable monitoring systems.',
    },
  },
  {
    id: 'tabuloo',
    title: 'Tabuloo — Multi-Service E-Commerce & Booking Platform',
    tagline: 'Production hyperlocal food, table, resort & event reservation platform',
    period: 'Oct – Dec 2024',
    category: 'fullstack',
    categoryLabel: 'Full-Stack & AI',
    impactNote: '1,500+ Active Users · 25+ Businesses',
    summary:
      'Full-stack platform for food ordering, table reservations, resort bookings, and event management. Cut page load times by 40% (3.1s to 1.9s), handled 200+ concurrent sessions, and reduced manual vendor coordination by 60%.',
    image: '/src/assets/images/obsidian_tabuloo_3d_1796806600092.jpg',
    imageAlt: 'Obsidian 3D isometric cutaway of a smart hospitality lounge with cyan and indigo lighting',
    techStack: ['React.js', 'Node.js', 'Google Firestore', 'Twilio', 'REST APIs'],
    metrics: [
      { label: 'Active Users', value: '1,500+' },
      { label: 'Partner Venues', value: '25+' },
      { label: 'Load Time', value: '3.1s → 1.9s' },
      { label: 'Vendor Ops', value: '-60% Manual' },
    ],
    caseStudy: {
      problem:
        'Local restaurants, resorts, and event venues relied on fragmented phone calls and spreadsheets for bookings, causing slow customer turnaround and heavy manual vendor coordination.',
      architecture:
        'React.js frontend backed by Node.js REST APIs, real-time indexed Google Firestore collections engineered for 200+ concurrent sessions, and automated Twilio transactional SMS booking confirmations.',
      highlights: [
        'Scaled to 1,500+ active production users and 25+ local partner businesses within 60 days of rollout.',
        'Cut median page load time by 40% (3.1s down to 1.9s) through bundle splitting, caching, and Firestore query indexing.',
        'Sustained 200+ concurrent user sessions and reduced manual vendor coordination overhead by 60% via Twilio alerts.',
      ],
      outcome:
        'Delivered measurable speed, reliability, and merchant automation across four live consumer booking verticals.',
    },
  },
  {
    id: 'brain-tumor-detection',
    title: 'Brain Tumor Detection System',
    tagline: '4-class clinical MRI diagnostic web app powered by CNNs & OpenCV',
    period: 'Oct – Dec 2024',
    category: 'ml',
    categoryLabel: 'Machine Learning',
    impactNote: '4-Class MRI Diagnostic AI',
    summary:
      'Deep learning medical imaging web application built with Convolutional Neural Networks (CNNs), OpenCV, and Flask to classify brain MRI scans into four diagnostic categories.',
    image: '/src/assets/images/obsidian_brain_mri_3d_1796806600286.jpg',
    imageAlt: 'Obsidian 3D volumetric holographic brain MRI scan with electric cyan and indigo diagnostic planes',
    techStack: ['Python', 'CNN', 'OpenCV', 'Flask', 'Deep Learning'],
    metrics: [
      { label: 'Diagnostic Scope', value: '4 Classes' },
      { label: 'Vision Pipeline', value: 'OpenCV' },
      { label: 'Inference API', value: 'Flask' },
      { label: 'Model Type', value: 'CNN' },
    ],
    caseStudy: {
      problem:
        'Manual screening of brain MRI slices across multiple tumor subtypes is time-intensive and benefits from fast, standardized AI-assisted pre-screening.',
      architecture:
        'OpenCV preprocessing pipeline (skull-contour cropping, contrast normalization, and tensor resizing) feeding a trained multi-class Convolutional Neural Network served through a lightweight Python Flask inference web application.',
      highlights: [
        'Classifies uploaded brain MRI scans across four distinct clinical diagnostic categories with confidence readouts.',
        'Applies deterministic OpenCV image normalization and augmentation to stabilize prediction quality across varied scan lighting.',
        'Exposes an accessible Flask web interface enabling rapid scan upload and instant diagnostic inference.',
      ],
      outcome:
        'Shipped a clean end-to-end medical computer vision application bridging deep learning research with an intuitive browser workflow.',
    },
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'kodnest',
    role: 'Java Full Stack Development Trainee / Intern',
    organization: 'KodNest Technologies',
    location: 'Bengaluru, India',
    period: 'Apr 2026 – Present',
    duration: 'Ongoing · Bengaluru',
    focus: 'Enterprise Java · MySQL · Modern Frontend · DSA & Testing',
    highlights: [
      'Developing enterprise full-stack applications using Java, MySQL, and modern frontend frameworks while mastering DSA, OOP, and software testing workflows.',
    ],
  },
  {
    id: 'smartbridge',
    role: 'AI & ML Certified Intern',
    organization: 'SmartBridge · APSCHE & Google for Developers India Edu Program',
    location: 'Andhra Pradesh, India',
    period: 'Oct 2025 – Mar 2026',
    duration: '6 Months · 240 Hours',
    focus: 'NLP · Image Classification · Regression · Flask REST APIs',
    highlights: [
      'Completed a 240-hour, 6-month internship building and deploying 5 AI/ML models (NLP, image classification, regression) at 91% average accuracy.',
      'Deployed production inference models via Flask REST APIs, saving partner teams ~3 hours/week in manual analysis.',
    ],
  },
  {
    id: 'mnit-jaipur',
    role: 'Research & Development (R&D) Intern',
    organization: 'Malaviya National Institute of Technology (MNIT) Jaipur',
    location: 'Jaipur, India',
    period: 'May 2025 – Jul 2025',
    duration: '3 Months · National Institute R&D',
    focus: '5G/6G Beamforming · CSI Pipelines · ML Optimization · C-V2X',
    highlights: [
      'Built 4 Python Channel State Information (CSI) data pipelines for 5G/6G wireless beamforming across 50,000 samples, boosting data integrity from 71% to 93% and cutting preprocessing errors by 30%.',
      'Trained 3 ML models for wireless signal optimization (+18% accuracy over baseline) and authored a 12-page C-V2X deployment feasibility report.',
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'ach-bridge',
    metric: '300+ Colleges · 26 Districts',
    title: 'Launched The Bridge Counseling Portal',
    description:
      'Architected and deployed bridge-to-btech.web.app covering 300+ engineering colleges across all 26 districts of Andhra Pradesh with Gemini AI guidance.',
    context: 'Flagship Live Product · 2026',
    href: 'https://bridge-to-btech.web.app/',
  },
  {
    id: 'ach-tabuloo',
    metric: '1,500+ Users in 60 Days',
    title: 'Scaled Tabuloo Multi-Service Platform',
    description:
      'Grew Tabuloo to 1,500+ active users and 25+ local partner businesses within 60 days while cutting page load times by 40%.',
    context: 'Production Growth · 2024',
  },
  {
    id: 'ach-cv2x',
    metric: '12-Page R&D Report',
    title: 'Authored C-V2X Feasibility Study',
    description:
      'Authored a 12-page C-V2X connected vehicle deployment feasibility report alongside 5G/6G CSI ML pipelines at MNIT Jaipur.',
    context: 'MNIT Jaipur · 2025',
  },
  {
    id: 'ach-isp',
    metric: '100+ Students · +40% Participation',
    title: 'Internshala Student Partner (ISP)',
    description:
      'Onboarded 100+ students, led 3 campus career workshops, and increased campus internship participation by 40%.',
    context: 'Campus Leadership · Jun – Aug 2024',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'btech',
    degree: 'B.Tech in Computer Science & Business Systems',
    institution: 'Vishnu Institute of Technology, Bhimavaram',
    score: 'CGPA: 7.3 / 10',
    period: '2022 – 2026',
    note: 'Full-Stack Engineering, AI/ML, Cloud Security & Business Systems',
  },
  {
    id: 'intermediate',
    degree: 'Intermediate (MPC)',
    institution: 'Vivekananda Junior College, Tenali',
    score: '78%',
    period: '2020 – 2022',
    note: 'Mathematics, Physics & Chemistry track',
  },
  {
    id: 'ssc',
    degree: 'SSC (10th)',
    institution: 'Oxford Concept School, Tenali',
    score: '97%',
    period: '2019 – 2020',
    note: 'Distinction across STEM & foundational academics',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cisco-cyber',
    title: 'Cybersecurity Essentials',
    issuer: 'Cisco',
    domain: 'Network & Cloud Security',
  },
  {
    id: 'kaggle-python',
    title: 'Python for Data Science',
    issuer: 'Kaggle',
    domain: 'Data Science & Programming',
  },
  {
    id: 'aicte-aiml',
    title: 'AI & ML',
    issuer: 'AICTE',
    domain: 'Applied Machine Learning',
  },
  {
    id: 'aicte-google-android',
    title: 'Android Development',
    issuer: 'AICTE × Google',
    domain: 'Mobile Application Engineering',
  },
  {
    id: 'gl-dsa',
    title: 'DSA',
    issuer: 'Great Learning',
    domain: 'Algorithms & Problem Solving',
  },
  {
    id: 'swecha-aiml',
    title: 'AI & ML',
    issuer: 'Swecha / IIT-H',
    domain: 'Open-Source AI Engineering',
  },
  {
    id: 'apsche-smartbridge',
    title: 'Long-Term AI & ML Internship',
    issuer: 'APSCHE & SmartBridge',
    domain: '240-Hour Production AI Deployment',
  },
];

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];
