import { Project, Writing, OtherWork, StackItem } from './schema';

export const projects: Project[] = [
  {
    id: 'codelab',
    title: 'CodeLab: Scalable Online Judge',
    description: 'Built a Docker-sandboxed code execution engine with strict CPU/memory caps; backed by a BullMQ + Redis async job queue to handle submission spikes without dropped jobs or timeouts. Implemented real-time submission updates and contest leaderboards via Socket.IO with sub-second latency, structured across a Turborepo monorepo.',
    tags: ['Next.js', 'Express.js', 'Docker', 'Redis', 'BullMQ', 'Socket.IO', 'Turborepo'],
    status: 'live',
    url: 'http://localhost:3000',
    githubUrl: 'https://github.com/AbinashIIITB',
    accentColor: '#FF3B30', // red
    year: 2026,
  },
  {
    id: 'tandem',
    title: 'Tandem: Collaborative Editor',
    description: 'Architected a real-time collaborative document editor using React 18, Node.js, and Socket.IO, enabling concurrent multi-user editing with sub-second synchronization latency. Built a full-stack monorepo with a Tiptap rich-text editor, live presence tracking, document version history, and persistent state management backed by MongoDB.',
    tags: ['React.js', 'Node.js', 'Socket.IO', 'MongoDB', 'Tiptap', 'Turborepo'],
    status: 'live',
    url: 'http://localhost:3000',
    githubUrl: 'https://github.com/AbinashIIITB',
    accentColor: '#FF9500', // orange
    year: 2026,
  },
  {
    id: 'wiki',
    title: 'Version-Controlled Enterprise Wiki',
    description: 'Developed a version-controlled wiki platform using React 18, Express.js, and MySQL, featuring Git-style document snapshots and one-click rollback support. Secured REST APIs with JWT authentication and RBAC, and automated containerized deployments using Docker Compose, Nginx, and GitHub Actions CI/CD pipelines.',
    tags: ['React.js', 'Express.js', 'MySQL', 'Docker', 'Nginx', 'GitHub Actions'],
    status: 'live',
    url: 'http://localhost:3000',
    githubUrl: 'https://github.com/AbinashIIITB',
    accentColor: '#007AFF', // blue
    year: 2025,
  },
  {
    id: 'panacea',
    title: 'Panacea: Scalable Oversight Env',
    description: 'Developed an asymmetric 26-vs-1 adversarial hospital multi-agent environment for training LLMs in scalable oversight. Audits fraudulent resource overclaiming under stochastic uncertainty. Trained a single audit agent using GRPO + Unsloth (LoRA PEFT) on a Gym-style Gym/TRL ecosystem to systematically identify deceptions with canonical evidence citation.',
    tags: ['Python', 'PyTorch', 'Gym', 'TRL', 'GRPO', 'Unsloth', 'Hugging Face'],
    status: 'live',
    url: 'https://anilpaliwal132-panacea.hf.space',
    githubUrl: 'https://github.com/Panacea-OpenEnv/Panacea-OpenEnv',
    accentColor: '#34C759', // green
    year: 2026,
  },
  {
    id: 'component-ai',
    title: 'ComponentAI: Generative UI Engine',
    description: 'Built a real-time Generative UI system converting natural language prompts into live, interactive, and beautifully styled React UI cards instantly. Created an edge-rendered Next.js compiler platform for translating system instructions into modular component trees.',
    tags: ['Next.js', 'React.js', 'TypeScript', 'Tailwind CSS', 'Generative UI', 'LLM APIs'],
    status: 'live',
    url: 'https://github.com/AbinashIIITB/ComponentAI',
    githubUrl: 'https://github.com/AbinashIIITB/ComponentAI',
    accentColor: '#AF52DE', // purple
    year: 2026,
  },
  {
    id: 'prompt-gateway',
    title: 'PromptGateway: AI Edge Proxy',
    description: 'Designed a high-performance AI API proxy and edge caching middleware with real-time token cost-optimization routing and automatic failover fallbacks (e.g. GPT-4o rate-limit fallback to Claude-3-Haiku). Secured sub-42ms latency using Redis and Upstash caching tiers.',
    tags: ['Next.js', 'Redis', 'Upstash', 'Edge Middleware', 'Lucide React', 'API Proxy'],
    status: 'live',
    url: 'https://github.com/AbinashIIITB/PromptGateway',
    githubUrl: 'https://github.com/AbinashIIITB/PromptGateway',
    accentColor: '#5856D6', // indigo
    year: 2026,
  },
  {
    id: 'retail-pulse',
    title: 'RetailPulse: B2B Enterprise SaaS',
    description: 'Created a production-ready enterprise B2B SaaS dashboard tracking inventory status, managing client sales orders, and visualizing operational trends. Built with automated low-stock warnings, Apache POI Excel export pipelines, and secure JWT-based role authorization audits.',
    tags: ['Spring Boot', 'React.js', 'MySQL', 'Zustand', 'React Query', 'Tailwind CSS', 'Recharts'],
    status: 'live',
    url: 'https://github.com/AbinashIIITB/retail-pulse',
    githubUrl: 'https://github.com/AbinashIIITB/retail-pulse',
    accentColor: '#30B0C7', // teal
    year: 2025,
  },
];

export const writings: Writing[] = [
  {
    id: 'w1',
    title: 'Scaling Code Execution Engines with Docker & Redis',
    excerpt: 'Deep dive into sandboxing untrusted code safely, setting memory caps, and scaling microservices using BullMQ pipelines.',
    publishedAt: '2026-03-12T00:00:00.000Z',
    readingTime: '6 min',
    tags: ['Docker', 'Redis', 'Backend'],
    platform: 'personal',
  },
  {
    id: 'w2',
    title: 'Real-Time Sync Protocols: WebSockets vs HTTP Polling',
    excerpt: 'Exploring conflict-free document sync in Tandem using React, Node.js, and Socket.IO for sub-second editing latency.',
    publishedAt: '2026-04-05T00:00:00.000Z',
    readingTime: '8 min',
    tags: ['Socket.IO', 'WebSockets', 'React'],
    platform: 'devto',
  },
];

export const otherWorks: OtherWork[] = [
  {
    id: 'akash-talks',
    title: 'AkashTalks.in (Freelance)',
    category: 'side-project',
    description: 'Built and deployed the platform in Next.js and TypeScript, covering 85+ college pages with fast TTFB and SEO metadata configured per route for improved search engine indexing. Integrated Google Sheets, Telegram, and WhatsApp into a unified lead capture pipeline using parallel API calls.',
    url: 'https://akashtalks.in',
    year: 2026,
  },
  {
    id: 'google-code',
    title: 'Google Big Code 2026',
    category: 'contribution',
    description: 'Ranked Top 1500 globally in Google Big Code 2026, competing among thousands of developers worldwide solving complex data structures and algorithmic problems.',
    year: 2026,
  },
  {
    id: 'meta-pytorch',
    title: 'Meta PyTorch Hackathon 2026',
    category: 'talk',
    description: 'Selected as Finalist at Meta PyTorch OpenEnv Hackathon 2026 at Scaler School of Technology, Bengaluru.',
    year: 2026,
  },
  {
    id: 'cp-stats',
    title: 'LeetCode & Codeforces',
    category: 'tool',
    description: 'Rated 1700+ on LeetCode and 1200+ on Codeforces, demonstrating strong proficiency in advanced competitive programming and systems design.',
    year: 2026,
  },
];

export const stack: StackItem[] = [
  // Languages
  { name: 'C++', category: 'language', proficiency: 'expert', iconSlug: 'cplusplus' },
  { name: 'TypeScript', category: 'language', proficiency: 'expert', iconSlug: 'typescript' },
  { name: 'JavaScript', category: 'language', proficiency: 'expert', iconSlug: 'javascript' },
  { name: 'Python', category: 'language', proficiency: 'proficient', iconSlug: 'python' },
  { name: 'SQL', category: 'language', proficiency: 'proficient', iconSlug: 'postgresql' },
  
  // Frameworks
  { name: 'React.js', category: 'framework', proficiency: 'expert', iconSlug: 'react' },
  { name: 'Next.js', category: 'framework', proficiency: 'expert', iconSlug: 'nextdotjs' },
  { name: 'Node.js', category: 'framework', proficiency: 'expert', iconSlug: 'nodedotjs' },
  { name: 'Express.js', category: 'framework', proficiency: 'expert', iconSlug: 'express' },
  { name: 'Tailwind CSS', category: 'framework', proficiency: 'expert', iconSlug: 'tailwindcss' },
  { name: 'Shadcn UI', category: 'framework', proficiency: 'expert', iconSlug: 'shadcnui' },
  { name: 'Socket.IO', category: 'framework', proficiency: 'expert', iconSlug: 'socketdotio' },
  { name: 'BullMQ', category: 'framework', proficiency: 'proficient', iconSlug: 'redis' },
  
  // Databases
  { name: 'MongoDB', category: 'database', proficiency: 'expert', iconSlug: 'mongodb' },
  { name: 'Redis', category: 'database', proficiency: 'expert', iconSlug: 'redis' },
  { name: 'Upstash', category: 'database', proficiency: 'proficient', iconSlug: 'upstash' },
  
  // DevOps
  { name: 'Docker', category: 'devops', proficiency: 'expert', iconSlug: 'docker' },
  { name: 'Docker Compose', category: 'devops', proficiency: 'expert', iconSlug: 'docker' },
  { name: 'Turborepo', category: 'devops', proficiency: 'expert', iconSlug: 'turborepo' },
  { name: 'Git', category: 'devops', proficiency: 'expert', iconSlug: 'git' },
  { name: 'GitHub Actions', category: 'devops', proficiency: 'expert', iconSlug: 'githubactions' },
  
  // Tools
  { name: 'Linux', category: 'tool', proficiency: 'expert', iconSlug: 'linux' },
  { name: 'Postman', category: 'tool', proficiency: 'proficient', iconSlug: 'postman' },
  { name: 'Nginx', category: 'tool', proficiency: 'proficient', iconSlug: 'nginx' },
];
