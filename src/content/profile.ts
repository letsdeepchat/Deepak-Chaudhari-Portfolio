// All portfolio content lives here so the page components stay purely presentational.

export const profile = {
  name: 'Deepak Chaudhari',
  initials: 'DC',
  role: 'Software Developer',
  focus: 'Backend · APIs · Applied AI',
  location: 'Bengaluru, India',
  coordinates: '12.9716° N',
  email: 'deepakchaudhari705@gmail.com',
  phone: '+91 78958 40255',
  phoneHref: 'tel:+917895840255',
  photo: '/profile.jpg',
  intro:
    'Backend developer with 3+ years of experience across Node.js, FastAPI, Next.js and SQL/NoSQL databases. I design scalable APIs, automation systems and AI chatbot integrations, with a track record in secure, learning and e-commerce products.',
  links: {
    linkedin: 'https://www.linkedin.com/in/letsdeepchat',
    github: 'https://github.com/letsdeepchat',
    medium: 'https://letsdeepchat.medium.com',
    leetcode: 'https://leetcode.com/letsdeepchat/',
    whatsapp: 'https://wa.me/917895840255',
  },
  heroStack: ['Node.js', 'FastAPI', 'Next.js', 'PostgreSQL', 'OpenAI'],
  clients: ['NABARD', 'NPCL', 'American Express', 'Wells Fargo'],
};

export type Experience = {
  company: string;
  mark: string;
  period: string;
  mode: string;
  title: string;
  track: string;
  tags: string[];
  impact: string[];
};

export const experience: Experience[] = [
  {
    company: 'Questt AI',
    mark: 'QA',
    period: 'Jun 2025 — Present',
    mode: 'Full-time',
    title: 'Software Developer',
    track: 'Backend / AI',
    tags: ['FastAPI', 'PostgreSQL', 'Next.js', 'OpenAI', 'Postman'],
    impact: [
      'Developed a GST automation system on FastAPI and PostgreSQL, exposed through secure APIs.',
      'Built authentication, configuration and APIs for the NPCL dashboard and integrated it with external systems.',
      'Owned API testing in Postman, database connectivity and the OpenAI-powered chatbot.',
    ],
  },
  {
    company: 'AB InBev',
    mark: 'AB',
    period: 'Sep 2023 — Feb 2024',
    mode: 'Full-time',
    title: 'Technical Developer',
    track: 'Backend',
    tags: ['Node.js', 'Auth', 'Async I/O'],
    impact: [
      'Developed scalable Node.js APIs that improved application performance by 25%.',
      'Implemented secure authentication and authorisation, reducing security risk by 40%.',
      'Used asynchronous, non-blocking patterns to keep services responsive under load.',
    ],
  },
  {
    company: 'Karabi Software',
    mark: 'KS',
    period: 'Jun 2022 — Apr 2023',
    mode: 'Full-time',
    title: 'Web Developer',
    track: 'Full Stack',
    tags: ['MongoDB', 'JWT', 'Third-party APIs', 'Apache / Linux'],
    impact: [
      'Led MongoDB development that made data processing 50% faster.',
      'Integrated third-party APIs to deliver a seamless customer experience.',
      'Built a JWT-secured backend and deployed it on a Linux Apache server.',
    ],
  },
  {
    company: 'Visionet Systems',
    mark: 'VS',
    period: 'Sep 2020 — May 2022',
    mode: 'Full-time',
    title: 'Process Analyst',
    track: 'Backend',
    tags: ['ES6', 'Load balancing', 'Performance'],
    impact: [
      'Improved backend scalability and reached 99.9% uptime with load balancing.',
      'Shipped five strategic backend features using ES6 and asynchronous programming.',
      'Optimised server-side code for performance and reliability.',
    ],
  },
];

export type Project = {
  number: string;
  name: string;
  type: string;
  description: string;
  impact: string[];
  stack: string[];
  github: string;
};

export const projects: Project[] = [
  {
    number: '01',
    name: 'NPCL Dashboard & Analytics',
    type: 'Power management platform',
    description:
      'A power management dashboard for NPCL with role-based access, real-time monitoring and detailed analytics.',
    impact: ['Role-based access control', 'Real-time monitoring', 'Operational analytics'],
    stack: ['Next.js', 'TypeScript', 'PostgreSQL'],
    github: 'https://github.com/letsdeepchat/NPCL-Dashboard',
  },
  {
    number: '02',
    name: 'Asterisk ARI Voice Assistant',
    type: 'Enterprise conversational AI',
    description:
      'An enterprise voice assistant for NPCL customer service that pairs OpenAI GPT-4 with Asterisk ARI for real-time telephony.',
    impact: ['Live call handling', 'GPT-4 conversations', 'Telephony integration'],
    stack: ['OpenAI GPT-4', 'Asterisk ARI', 'Telephony'],
    github: 'https://github.com/letsdeepchat/AsteriskARI-Bot',
  },
  {
    number: '03',
    name: 'Sales Academy',
    type: 'Learning platform',
    description:
      'A Node.js backend for an e-learning product with interactive modules, bookmarks, quizzes, videos and a leaderboard to lift learner engagement.',
    impact: ['Interactive modules & quizzes', 'Video lessons & bookmarks', 'Leaderboard'],
    stack: ['Node.js', 'Express.js', 'MongoDB'],
    github: 'https://github.com/letsdeepchat/SalesAcademy',
  },
  {
    number: '04',
    name: 'Gram2Home e-Commerce',
    type: 'Commerce API system',
    description:
      'Authentication, cart, payment gateway integration and a seamless product flow for a scalable, user-friendly shopping experience.',
    impact: ['Secure authentication', 'Cart & checkout', 'Payment gateway'],
    stack: ['Node.js', 'REST APIs', 'Payments'],
    github: 'https://github.com/letsdeepchat/E-commerceAPISystem',
  },
];

export const certifications = [
  {
    code: 'CL / 01',
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    focus: 'CLF-C01 · Cloud concepts · Security',
  },
  {
    code: 'AI / 02',
    title: 'Agentic AI with LangChain & LangGraph',
    issuer: 'Applied AI',
    focus: 'Agents · Tool use · Orchestration',
  },
  {
    code: 'DS / 03',
    title: 'Data Science using Python',
    issuer: 'Ducat',
    focus: 'Python · Analysis · Modelling',
  },
  {
    code: 'FS / 04',
    title: 'The Complete Full-Stack Web Developer: Zero to Mastery',
    issuer: 'Udemy',
    focus: 'Frontend · Backend · Databases',
  },
  {
    code: 'FE / 05',
    title: 'React + Redux',
    issuer: 'Frontend engineering',
    focus: 'Components · State management',
  },
  {
    code: 'QA / 06',
    title: 'Selenium Essential Training',
    issuer: 'Test automation',
    focus: 'Browser automation · Testing',
  },
];

const devicon = (path: string) => `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${path}`;

export const skillGroups = [
  {
    label: 'Languages',
    items: [
      { name: 'JavaScript', icon: devicon('javascript/javascript-original.svg') },
      { name: 'TypeScript', icon: devicon('typescript/typescript-original.svg') },
      { name: 'Python', icon: devicon('python/python-original.svg') },
    ],
  },
  {
    label: 'Backend',
    items: [
      { name: 'Node.js', icon: devicon('nodejs/nodejs-original.svg') },
      { name: 'Express.js', icon: devicon('express/express-original.svg') },
      { name: 'FastAPI', icon: devicon('fastapi/fastapi-original.svg') },
    ],
  },
  {
    label: 'Frontend',
    items: [
      { name: 'React', icon: devicon('react/react-original.svg') },
      { name: 'Next.js', icon: devicon('nextjs/nextjs-original.svg') },
    ],
  },
  {
    label: 'Databases',
    items: [
      { name: 'PostgreSQL', icon: devicon('postgresql/postgresql-original.svg') },
      { name: 'MongoDB', icon: devicon('mongodb/mongodb-original.svg') },
      { name: 'MySQL', icon: devicon('mysql/mysql-original.svg') },
    ],
  },
  {
    label: 'Cloud & AI',
    items: [
      { name: 'Docker', icon: devicon('docker/docker-original.svg') },
      { name: 'AWS', icon: devicon('amazonwebservices/amazonwebservices-plain-wordmark.svg') },
      { name: 'OpenAI', icon: 'https://cdn.simpleicons.org/openai/ffffff' },
    ],
  },
];

export const education = {
  period: '2014 — 2018',
  degree: 'B.Tech in Computer Science & Engineering',
  institution: 'Dr. A.P.J. Abdul Kalam Technical University',
  note: 'Aggregate 67%. Foundations in algorithms, databases, operating systems and software engineering.',
};

export const services = [
  {
    kicker: 'Core',
    title: 'Backend Development',
    text: 'Scalable APIs and services on Node.js and FastAPI, backed by well-designed SQL and NoSQL data.',
  },
  {
    kicker: 'Efficiency',
    title: 'Automation Systems',
    text: 'Pipelines such as GST automation that remove manual steps and keep data consistent.',
  },
  {
    kicker: 'Applied AI',
    title: 'Chatbot & Voice Integration',
    text: 'OpenAI-powered chat and voice assistants wired into real business systems and telephony.',
  },
  {
    kicker: 'Security',
    title: 'Secure Authentication',
    text: 'JWT, OAuth flows and role-based access control built into the product from day one.',
  },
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

export const navItems: [string, string][] = [
  ['Experience', '#experience'],
  ['Work', '#projects'],
  ['Capabilities', '#skills'],
  ['Writing', '#writing'],
  ['Contact', '#contact'],
];
