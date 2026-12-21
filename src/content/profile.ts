// All portfolio content lives here so the page components stay purely presentational.
// Images are imported statically so Next.js adds the deploy base path (e.g. GitHub Pages) to their URLs.

import type { StaticImageData } from 'next/image';
import profilePhoto from '@/assets/profile.jpg';
import analyticsDashboardShot from '@/assets/projects/analytics-dashboard.jpg';
import salesAcademyShot from '@/assets/projects/sales-academy.jpg';
import gram2homeShot from '@/assets/projects/gram2home.jpg';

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
      'SalesAI: supported backend API integration, REST validation, business rules, error handling and enterprise workflows.',
      'SalesAI: investigated issues through Azure logging and monitoring, working with developers on troubleshooting.',
      'Sobeys Kevel: tested Decision API eligibility, creative selection, no-fill, targeting, flights and frequency caps.',
      'Verified ad rendering, impression and click tracking across Android, iOS and responsive web using BrowserStack, Appium and Logcat.',
      'Compared staging against production, validated inventory forecasts, and owned test plans, defects and QA summaries.',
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
      'Developed People Cycle analytics integrations and Sales Academy learning features.',
      'Validated FastAPI and MongoDB data flows and reporting, and collaborated on requirements.',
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
      'Built Gram2Home REST APIs with Node.js, Express.js and MongoDB for products, orders and retail workflows.',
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
      'Developed JavaScript features for title search, commitment management and chat-assistant automation.',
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
  },
  {
    number: '02',
    name: 'SalesAI Platform',
    type: 'Backend · AI-enabled application',
    description:
      'Backend API integration, Azure monitoring, application logging and technical troubleshooting for an enterprise AI sales platform.',
    stack: ['Python', 'FastAPI', 'Azure Monitor', 'Azure SQL'],
    note: 'Client project at Capgemini',
  },
  {
    number: '03',
    name: 'Analytics Dashboard',
    type: 'Full-stack development',
    description:
      'A Next.js analytics dashboard with authentication, role-based access control and backend API integration, tracking call volumes, languages and ticket status.',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'RBAC'],
    github: 'https://github.com/letsdeepchat/NPCL-Dashboard',
    image: analyticsDashboardShot,
    imageAlt: 'Analytics dashboard showing call totals, average duration, languages and dockets',
  },
  {
    number: '04',
    name: 'AI Voice Bot',
    type: 'Backend · Telephony automation',
    description:
      'Asterisk ARI integrations and real-time voice automation workflows built with Python and FastAPI.',
    stack: ['Python', 'FastAPI', 'Asterisk ARI', 'LLM APIs'],
    github: 'https://github.com/letsdeepchat/AsteriskARI-Bot',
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

const devicon = (path: string) => `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${path}`;

export type Skill = { name: string; icon?: string };

export const skillGroups: { label: string; items: Skill[] }[] = [
  {
    label: 'Programming',
    items: [
      { name: 'Python', icon: devicon('python/python-original.svg') },
      { name: 'JavaScript', icon: devicon('javascript/javascript-original.svg') },
      { name: 'TypeScript', icon: devicon('typescript/typescript-original.svg') },
    ],
  },
  {
    label: 'Backend',
    items: [
      { name: 'FastAPI', icon: devicon('fastapi/fastapi-original.svg') },
      { name: 'Node.js', icon: devicon('nodejs/nodejs-original.svg') },
      { name: 'Express.js', icon: devicon('express/express-original.svg') },
      { name: 'REST APIs' },
      { name: 'API Integration' },
    ],
  },
  {
    label: 'Testing',
    items: [
      { name: 'Postman', icon: devicon('postman/postman-original.svg') },
      { name: 'Pytest', icon: devicon('pytest/pytest-original.svg') },
      { name: 'API Testing' },
      { name: 'Integration & Regression' },
      { name: 'JSON/XML Validation' },
    ],
  },
  {
    label: 'Mobile & Web QA',
    items: [
      { name: 'Android', icon: devicon('android/android-original.svg') },
      { name: 'iOS', icon: devicon('apple/apple-original.svg') },
      { name: 'BrowserStack' },
      { name: 'Appium & Logcat' },
      { name: 'Cross-browser & Responsive' },
    ],
  },
  {
    label: 'Cloud',
    items: [
      { name: 'Microsoft Azure', icon: devicon('azure/azure-original.svg') },
      { name: 'Azure Monitor' },
      { name: 'Azure SQL', icon: devicon('azuresqldatabase/azuresqldatabase-original.svg') },
    ],
  },
  {
    label: 'Databases',
    items: [
      { name: 'PostgreSQL', icon: devicon('postgresql/postgresql-original.svg') },
      { name: 'MongoDB', icon: devicon('mongodb/mongodb-original.svg') },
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
      { name: 'Git', icon: devicon('git/git-original.svg') },
      { name: 'GitHub', icon: devicon('github/github-original.svg') },
      { name: 'Azure DevOps', icon: devicon('azuredevops/azuredevops-original.svg') },
      { name: 'Jira', icon: devicon('jira/jira-original.svg') },
      { name: 'Docker', icon: devicon('docker/docker-original.svg') },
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
  period: 'Graduated 2018',
  degree: 'B.Tech in Computer Science & Engineering',
  institution: 'Shri Jeet Ram Smarak Institute of Engineering',
  place: 'Bareilly, Uttar Pradesh · Affiliated to Dr. A.P.J. Abdul Kalam Technical University',
  note: 'Foundations in algorithms, databases, operating systems, networks and software engineering.',
};

export const achievements = [
  {
    label: 'Capgemini',
    title: '500+ candidate referrals',
    text: 'Submitted more than 500 candidate referrals through Capgemini’s employee referral program.',
  },
  {
    label: 'Engineering',
    title: 'Enterprise QA & API contributions',
    text: 'Backend, API and cloud QA, web and mobile investigations, and technical documentation on client programs.',
  },
  {
    label: 'Learning',
    title: 'Microsoft Agentic AI',
    text: 'Completed Microsoft’s Agentic AI training and applying it to AI-driven automation.',
  },
];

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
  ['Achievements', '#journey'],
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

