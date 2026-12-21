// All portfolio content lives here so the page components stay purely presentational.
// Images are imported statically so Next.js adds the deploy base path (e.g. GitHub Pages) to their URLs.

import type { StaticImageData } from 'next/image';
import profilePhoto from '@/assets/profile.jpg';
import analyticsDashboardShot from '@/assets/projects/analytics-dashboard.jpg';
import salesAcademyShot from '@/assets/projects/sales-academy.jpg';
import gram2homeShot from '@/assets/projects/gram2home.jpg';
import sobeysKevelVisual from '@/assets/projects/sobeys-kevel.svg';
import salesAiVisual from '@/assets/projects/salesai-platform.svg';
import voiceBotVisual from '@/assets/projects/ai-voice-bot.svg';

export const profile = {
  name: 'Deepak Chaudhari',
  initials: 'DC',
  headline: 'Backend Developer · API & Quality Engineer · GenAI',
  currentRole: 'Software Technician at Capgemini',
  location: 'Bengaluru, India',
  coordinates: '12.9716° N',
  email: 'deepakchaudhari705@gmail.com',
  phone: '+91 78958 40255',
  phoneHref: 'tel:+917895840255',
  photo: profilePhoto,
  intro:
    'Software professional with 4+ years across backend development, API integration, enterprise applications and quality engineering. At Capgemini I work on backend integration, API testing, web and mobile QA, and Azure monitoring. Before that I built AI voice automation, analytics dashboards and e-commerce APIs with Python, FastAPI, Node.js and SQL/NoSQL databases.',
  links: {
    linkedin: 'https://www.linkedin.com/in/letsdeepchat',
    github: 'https://github.com/letsdeepchat',
    medium: 'https://letsdeepchat.medium.com',
    leetcode: 'https://leetcode.com/letsdeepchat/',
    whatsapp: 'https://wa.me/917895840255',
  },
  heroStack: ['Python', 'FastAPI', 'REST APIs', 'Azure', 'Postman', 'GenAI'],
  companies: ['Capgemini', 'Questt AI', 'AB InBev', 'Karabi Software', 'Visionet Systems'],
};

export type Experience = {
  company: string;
  mark: string;
  /** Optional logo path relative to the site root, e.g. 'images/logos/capgemini.svg'. Falls back to `mark`. */
  logo?: string;
  period: string;
  mode: string;
  title: string;
  projects?: string;
  tags: string[];
  impact: string[];
  current?: boolean;
};

export const experience: Experience[] = [
  {
    company: 'Capgemini',
    mark: 'CG',
    period: 'Jan 2026 — Present',
    mode: 'Full-time · Current',
    title: 'Software Technician',
    projects: 'SalesAI Platform · Sobeys Kevel DXP Integration',
    tags: ['Python', 'FastAPI', 'Azure Monitor', 'Azure SQL', 'Kevel Decision API', 'Postman', 'BrowserStack'],
    impact: [
      'SalesAI Platform: supported FastAPI backend integration, REST validation, business rules and error handling, tracing issues through Azure Monitor logs with developers.',
      'Sobeys Kevel DXP: tested Kevel Decision API eligibility, targeting, creative selection, no-fill, flights and frequency caps, plus impression and click tracking.',
      'Validated web, Android and iOS ad rendering with BrowserStack, Appium and Logcat, compared staging with production, and owned test plans, defects and QA summaries.',
    ],
    current: true,
  },
  {
    company: 'Questt AI',
    mark: 'QA',
    period: 'Jun 2025 — Oct 2025',
    mode: 'Full-time',
    title: 'Software Developer',
    tags: ['Python', 'FastAPI', 'Asterisk ARI', 'Next.js', 'RBAC'],
    impact: [
      'Developed Asterisk ARI voice automation, real-time telephony APIs and FastAPI services.',
      'Built a Next.js analytics dashboard with authentication and role-based access control.',
      'Supported API and performance validation for the services behind it.',
    ],
  },
  {
    company: 'AB InBev',
    mark: 'AB',
    period: 'Sep 2023 — Feb 2024',
    mode: 'Full-time',
    title: 'Technical Developer',
    tags: ['FastAPI', 'MongoDB', 'REST APIs', 'Analytics'],
    impact: [
      'Developed People Cycle analytics integrations on FastAPI and MongoDB.',
      'Built Sales Academy learning features for the sales enablement platform.',
      'Validated data flows and reporting end to end, and collaborated with stakeholders on requirements.',
    ],
  },
  {
    company: 'Karabi Software',
    mark: 'KS',
    period: 'Jun 2022 — Apr 2023',
    mode: 'Full-time',
    title: 'Web Developer',
    tags: ['Node.js', 'Express.js', 'MongoDB', 'JavaScript'],
    impact: [
      'Built Gram2Home REST APIs with Node.js, Express.js and MongoDB for products and orders.',
      'Modelled retail workflows in MongoDB and integrated third-party APIs into the purchase flow.',
      'Supported the digitisation of Farmer Producer Organisation retail processes.',
    ],
  },
  {
    company: 'Visionet Systems',
    mark: 'VS',
    period: 'Sep 2020 — May 2022',
    mode: 'Full-time',
    title: 'Process Analyst / Developer',
    tags: ['JavaScript', 'Workflow automation', 'Functional testing'],
    impact: [
      'Developed JavaScript features for title search and commitment management workflows.',
      'Built chat-assistant automation features for the same operations team.',
      'Validated workflows and supported defect investigation and resolution.',
    ],
  },
];

export type Project = {
  number: string;
  name: string;
  type: string;
  description: string;
  stack: string[];
  github?: string;
  image?: StaticImageData;
  imageAlt?: string;
  note?: string;
};

export const projects: Project[] = [
  {
    number: '01',
    name: 'Sobeys Kevel DXP Integration',
    type: 'API testing · Retail AdTech',
    description:
      'Validated ad delivery across Kevel APIs, web placements and mobile apps: campaign eligibility, creative dimensions, no-fill behaviour, rendering and tracking, investigated with Postman, BrowserStack and app logs.',
    stack: ['Kevel Decision API', 'Postman', 'BrowserStack', 'Android', 'iOS', 'SQL'],
    note: 'Client project at Capgemini',
    image: sobeysKevelVisual,
    imageAlt: 'Ad decisioning flow from request through the Kevel Decision API to web, Android and iOS placements',
  },
  {
    number: '02',
    name: 'SalesAI Platform',
    type: 'Backend · AI-enabled application',
    description:
      'Backend API integration, Azure monitoring, application logging and technical troubleshooting for an enterprise AI sales platform.',
    stack: ['Python', 'FastAPI', 'Azure Monitor', 'Azure SQL'],
    note: 'Client project at Capgemini',
    image: salesAiVisual,
    imageAlt: 'Illustrative SalesAI dashboard with revenue growth, deal velocity, pipeline and win probability',
  },
  {
    number: '03',
    name: 'NPCL Dashboard',
    type: 'Full-stack development',
    description:
      'A Next.js analytics dashboard with authentication, role-based access control and backend API integration, tracking call volumes, languages and ticket status.',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'RBAC'],
    github: 'https://github.com/letsdeepchat/NPCL-Dashboard',
    image: analyticsDashboardShot,
    imageAlt: 'NPCL Dashboard showing call totals, average duration, languages and dockets',
  },
  {
    number: '04',
    name: 'AI Voice Bot',
    type: 'Backend · Telephony automation',
    description:
      'Asterisk ARI integrations and real-time voice automation workflows built with Python and FastAPI.',
    stack: ['Python', 'FastAPI', 'Asterisk ARI', 'LLM APIs'],
    github: 'https://github.com/letsdeepchat/AsteriskARI-Bot',
    image: voiceBotVisual,
    imageAlt: 'Asterisk ARI call flow from caller through FastAPI to LLM and speech services',
  },
  {
    number: '05',
    name: 'People Cycle & Sales Academy',
    type: 'Enterprise analytics · Learning',
    description:
      'FastAPI and MongoDB integrations behind reporting, analytics and learning-management workflows.',
    stack: ['FastAPI', 'MongoDB', 'REST APIs'],
    github: 'https://github.com/letsdeepchat/SalesAcademy',
    image: salesAcademyShot,
    imageAlt: 'Sales Academy course catalogue',
  },
  {
    number: '06',
    name: 'Gram2Home E-commerce',
    type: 'Backend development',
    description:
      'Node.js, Express.js and MongoDB services for product, order and retail workflows that digitised Farmer Producer Organisation sales.',
    stack: ['Node.js', 'Express.js', 'MongoDB'],
    github: 'https://github.com/letsdeepchat/E-commerceAPISystem',
    image: gram2homeShot,
    imageAlt: 'Gram2Home storefront home page',
  },
];

export const certifications = [
  {
    code: 'AI / 01',
    title: 'Microsoft Agentic AI',
    issuer: 'Microsoft',
    focus: 'Agentic AI · AI-driven workflows',
  },
  {
    code: 'ML / 02',
    title: 'Artificial Intelligence & Machine Learning',
    issuer: 'Professional certification',
    focus: 'ML foundations · Applied AI',
  },
  {
    code: 'DS / 03',
    title: 'Data Science using Python',
    issuer: 'Ducat',
    focus: 'Python · Analysis · Modelling',
  },
  {
    code: 'FS / 04',
    title: 'Full Stack Development',
    issuer: 'Udemy',
    focus: 'Frontend · Backend · Databases',
  },
  {
    code: 'CL / 05',
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    focus: 'Cloud concepts · Security',
  },
  {
    code: 'AG / 06',
    title: 'Agentic AI with LangChain & LangGraph',
    issuer: 'Applied AI',
    focus: 'Agents · Tool use · Orchestration',
  },
];

// Every skill name maps to a bundled icon in src/components/site/skill-icon.tsx.
export type Skill = { name: string };

export const skillGroups: { label: string; items: Skill[] }[] = [
  {
    label: 'Programming',
    items: [
      { name: 'Python' },
      { name: 'JavaScript' },
      { name: 'TypeScript' },
    ],
  },
  {
    label: 'Backend',
    items: [
      { name: 'FastAPI' },
      { name: 'Node.js' },
      { name: 'Express.js' },
      { name: 'REST APIs' },
      { name: 'API Integration' },
    ],
  },
  {
    label: 'Testing',
    items: [
      { name: 'Postman' },
      { name: 'Pytest' },
      { name: 'API Testing' },
      { name: 'Integration & Regression' },
      { name: 'JSON/XML Validation' },
    ],
  },
  {
    label: 'Mobile & Web QA',
    items: [
      { name: 'Android' },
      { name: 'iOS' },
      { name: 'BrowserStack' },
      { name: 'Appium & Logcat' },
      { name: 'Cross-browser & Responsive' },
    ],
  },
  {
    label: 'Cloud',
    items: [
      { name: 'Microsoft Azure' },
      { name: 'Azure Monitor' },
      { name: 'Azure SQL' },
    ],
  },
  {
    label: 'Databases',
    items: [
      { name: 'PostgreSQL' },
      { name: 'MongoDB' },
      { name: 'SQL' },
    ],
  },
  {
    label: 'AI & GenAI',
    items: [
      { name: 'LLM API Integration' },
      { name: 'Prompt Engineering' },
      { name: 'AI Workflow Automation' },
      { name: 'Agentic AI' },
    ],
  },
  {
    label: 'Security',
    items: [{ name: 'JWT' }, { name: 'RBAC' }, { name: 'API Authentication' }, { name: 'Error Handling' }],
  },
  {
    label: 'DevOps & Tools',
    items: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'Azure DevOps' },
      { name: 'Jira' },
      { name: 'Docker' },
      { name: 'CI/CD' },
    ],
  },
  {
    label: 'Domain',
    items: [
      { name: 'Kevel Decision API' },
      { name: 'Retail Media & AdTech' },
      { name: 'Impression & Click Tracking' },
      { name: 'Inventory Forecasting' },
    ],
  },
];

export const education = {
  period: '2014 — 2018',
  degree: 'B.Tech in Computer Science & Engineering',
  institution: 'Dr. A.P.J. Abdul Kalam Technical University',
  place: 'Shri Jeet Ram Smarak Institute of Engineering, Bareilly, Uttar Pradesh',
  note: 'Foundations in algorithms, databases, operating systems, networks and software engineering.',
};

// College achievements, shown in the Education card. Add up to three verified items; the block hides while empty.
export const achievements: { label: string; title: string; text: string }[] = [];

export const services = [
  {
    kicker: 'Core',
    title: 'Backend & API Development',
    text: 'Python/FastAPI and Node.js services with clean REST contracts, validation and error handling.',
  },
  {
    kicker: 'Quality',
    title: 'API & Quality Engineering',
    text: 'Functional, integration and regression testing across APIs, web and mobile, with clear defect evidence.',
  },
  {
    kicker: 'Cloud',
    title: 'Azure Monitoring',
    text: 'Tracing issues through Azure Monitor logs and Azure SQL, and working with developers to fix them.',
  },
  {
    kicker: 'Applied AI',
    title: 'GenAI & Voice Automation',
    text: 'LLM integrations, prompt engineering and real-time voice bots on Asterisk ARI.',
  },
];

export const navItems: [string, string][] = [
  ['Experience', '#experience'],
  ['Projects', '#projects'],
  ['Skills', '#skills'],
  ['Certifications', '#certifications'],
  ['Education', '#journey'],
  ['Contact', '#contact'],
];

export const articles = [
  {
    title: 'Advanced Level Interview Key Points for MERN Full Stack Developers',
    category: 'Web Development',
    date: '2023-10-22',
    link: 'https://medium.com/p/957ab9bc0860',
    description:
      'A guide to the advanced topics that come up in MERN stack interviews, to help developers ace their next technical round.',
  },
  {
    title: 'The Power of Advanced JavaScript',
    category: 'JavaScript',
    date: '2023-09-15',
    link: 'https://medium.com/p/7a93abb1de43',
    description:
      'An in-depth look at one of JavaScript’s core concepts, how it differs from classical inheritance, and where it pays off in practice.',
  },
  {
    title: 'Building Scalable APIs with FastAPI',
    category: 'Python',
    date: '2023-08-01',
    link: 'https://medium.com/p/f14e4b70571b',
    description:
      'A tutorial on high-performance APIs with FastAPI, from basic routing through to advanced features.',
  },
];

