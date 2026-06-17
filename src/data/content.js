/**
 * ────────────────────────────────────────────────────────────────
 *  SINGLE SOURCE OF TRUTH
 *  Edit everything about your portfolio here. No component changes
 *  are needed — sections read their content from this file.
 * ────────────────────────────────────────────────────────────────
 */

export const profile = {
  name: 'Lynxx',
  githubUsername: 'Lynxx-eth',
  // Rotating titles shown in the hero typewriter.
  titles: [
    'Full Stack Web Developer',
    'Blockchain Developer',
    'Smart Contract Developer',
    'Web3 Engineer',
  ],
  tagline:
    'I build fast, secure and scalable applications — from polished frontends and robust backends to audited smart contracts and Web3 integrations.',
  email: 'cryptolynxx228@gmail.com',
  location: 'Remote · Worldwide',
  resumeUrl: '/resume.pdf', // drop a resume.pdf into /public to enable
  availableForWork: true,
}

export const socials = [
  { label: 'GitHub', url: 'https://github.com/Lynxx-eth', icon: 'Github' },
  { label: 'LinkedIn', url: 'https://linkedin.com/in/yourusername', icon: 'Linkedin' },
  { label: 'X / Twitter', url: 'https://x.com/yourusername', icon: 'Twitter' },
  { label: 'Email', url: 'mailto:cryptolynxx228@gmail.com', icon: 'Mail' },
]

/**
 * Live GitHub integration. The Projects section fetches your public repos
 * from the GitHub API so every repo you push automatically appears.
 *  - exclude:      repo names to hide (e.g. this portfolio repo itself)
 *  - pinned:       repo names to show first and mark as "Featured"
 *  - includeForks: set true to also show repos you've forked
 * The static `projects` array below is used as a fallback if the API is
 * unreachable or rate-limited.
 */
export const github = {
  username: 'Lynxx-eth',
  exclude: ['portfolio'],
  pinned: [
    'image-generator',
    'gaming-app',
    'payback-protocol',
    'monstajam-music-hub',
    'diamond-reserve-hub',
  ],
  includeForks: false,
}

export const about = {
  intro: [
    "I'm a full stack and blockchain developer who loves turning complex problems into clean, reliable products. Over the years I've shipped everything from data-heavy dashboards and REST/GraphQL APIs to decentralized applications and gas-optimized smart contracts.",
    'My sweet spot is the full lifecycle: designing the architecture, writing the code, deploying to the cloud, and keeping it secure and observable in production. On the Web3 side, I care deeply about correctness — every contract is testable, auditable, and built to protect user funds.',
  ],
  highlights: [
    { value: '50+', label: 'Projects shipped' },
    { value: '10+', label: 'Languages used' },
    { value: '5+', label: 'Years experience' },
    { value: '∞', label: 'Cups of coffee' },
  ],
}

/**
 * Skills grouped by category. `level` (0–100) drives the progress bars.
 */
export const skills = [
  {
    category: 'Frontend',
    icon: 'Layout',
    items: [
      { name: 'React / Next.js', level: 95 },
      { name: 'TypeScript', level: 92 },
      { name: 'Tailwind CSS', level: 94 },
      { name: 'Vue / Nuxt', level: 80 },
      { name: 'Framer Motion', level: 85 },
    ],
  },
  {
    category: 'Backend',
    icon: 'Server',
    items: [
      { name: 'Node.js / Express', level: 93 },
      { name: 'Python / FastAPI', level: 88 },
      { name: 'PHP / Laravel', level: 82 },
      { name: 'Go', level: 78 },
      { name: 'GraphQL / REST', level: 90 },
    ],
  },
  {
    category: 'Blockchain',
    icon: 'Boxes',
    items: [
      { name: 'Solidity / EVM', level: 92 },
      { name: 'Rust / Solana', level: 84 },
      { name: 'Hardhat / Foundry', level: 90 },
      { name: 'ethers.js / wagmi', level: 91 },
      { name: 'Smart Contract Security', level: 86 },
    ],
  },
  {
    category: 'Databases',
    icon: 'Database',
    items: [
      { name: 'PostgreSQL', level: 90 },
      { name: 'MongoDB', level: 86 },
      { name: 'Redis', level: 82 },
      { name: 'Prisma / Drizzle', level: 88 },
      { name: 'The Graph', level: 80 },
    ],
  },
  {
    category: 'DevOps & Cloud',
    icon: 'Cloud',
    items: [
      { name: 'Docker / K8s', level: 85 },
      { name: 'AWS / GCP', level: 84 },
      { name: 'CI/CD (GitHub Actions)', level: 88 },
      { name: 'Vercel / Netlify', level: 92 },
      { name: 'Terraform', level: 75 },
    ],
  },
  {
    category: 'Languages',
    icon: 'Code2',
    items: [
      { name: 'JavaScript', level: 96 },
      { name: 'TypeScript', level: 92 },
      { name: 'Python', level: 88 },
      { name: 'Solidity', level: 92 },
      { name: 'Rust', level: 82 },
      { name: 'Go', level: 78 },
      { name: 'Java', level: 76 },
      { name: 'C++', level: 74 },
      { name: 'PHP', level: 82 },
    ],
  },
]

export const projects = [
  {
    title: 'DeFi Yield Aggregator',
    description:
      'A non-custodial protocol that auto-compounds yield across multiple lending markets. Gas-optimized Solidity contracts with a real-time React dashboard.',
    tech: ['Solidity', 'Foundry', 'React', 'wagmi', 'The Graph'],
    github: 'https://github.com/yourusername/defi-aggregator',
    demo: 'https://demo.example.com',
    featured: true,
  },
  {
    title: 'NFT Marketplace',
    description:
      'Full-featured marketplace with lazy minting, royalties and on-chain auctions. Handles wallet auth, IPFS metadata and gasless listings.',
    tech: ['Next.js', 'Solidity', 'IPFS', 'ethers.js', 'PostgreSQL'],
    github: 'https://github.com/yourusername/nft-marketplace',
    demo: 'https://demo.example.com',
    featured: true,
  },
  {
    title: 'SaaS Analytics Platform',
    description:
      'Multi-tenant analytics SaaS with role-based access, event ingestion pipeline and interactive dashboards processing millions of events daily.',
    tech: ['React', 'FastAPI', 'PostgreSQL', 'Redis', 'AWS'],
    github: 'https://github.com/yourusername/saas-analytics',
    demo: 'https://demo.example.com',
    featured: false,
  },
  {
    title: 'Cross-Chain Bridge UI',
    description:
      'Unified interface for bridging assets across EVM chains and Solana, with live fee estimation and transaction status tracking.',
    tech: ['TypeScript', 'Rust', 'React', 'Solana', 'wagmi'],
    github: 'https://github.com/yourusername/bridge-ui',
    demo: 'https://demo.example.com',
    featured: false,
  },
  {
    title: 'Real-Time Chat & Collaboration',
    description:
      'Scalable WebSocket chat with presence, typing indicators and end-to-end encryption, backed by a Go microservice architecture.',
    tech: ['Go', 'WebSocket', 'React', 'Redis', 'Docker'],
    github: 'https://github.com/yourusername/realtime-chat',
    demo: 'https://demo.example.com',
    featured: false,
  },
  {
    title: 'DAO Governance Suite',
    description:
      'On-chain proposal creation, token-weighted voting and treasury management with a clean, accessible governance frontend.',
    tech: ['Solidity', 'Next.js', 'Hardhat', 'ethers.js'],
    github: 'https://github.com/yourusername/dao-governance',
    demo: 'https://demo.example.com',
    featured: false,
  },
]

export const experience = [
  {
    role: 'Senior Blockchain Engineer',
    company: 'Web3 Labs',
    period: '2023 — Present',
    description:
      'Lead smart contract development for DeFi products. Architected gas-optimized protocols, established testing/audit pipelines and mentored a team of 4 engineers.',
    tags: ['Solidity', 'Foundry', 'Security'],
  },
  {
    role: 'Full Stack Developer',
    company: 'Cloud Startups Inc.',
    period: '2021 — 2023',
    description:
      'Built and scaled multi-tenant SaaS platforms end-to-end. Owned frontend architecture, API design and AWS infrastructure with zero-downtime deployments.',
    tags: ['React', 'Node.js', 'AWS'],
  },
  {
    role: 'Backend Developer',
    company: 'Fintech Solutions',
    period: '2020 — 2021',
    description:
      'Developed secure payment APIs and data pipelines handling sensitive financial data, with a strong focus on reliability and compliance.',
    tags: ['Python', 'PostgreSQL', 'Docker'],
  },
  {
    role: 'Freelance Web Developer',
    company: 'Self-employed',
    period: '2019 — 2020',
    description:
      'Delivered responsive websites and web apps for clients across industries, handling everything from design to deployment.',
    tags: ['JavaScript', 'PHP', 'Laravel'],
  },
]

export const services = [
  {
    title: 'Web Development',
    icon: 'Globe',
    description:
      'Modern, responsive and performant web applications built with React, Next.js and battle-tested backends.',
    points: ['SPA & SSR apps', 'REST / GraphQL APIs', 'Performance & SEO'],
  },
  {
    title: 'Blockchain Development',
    icon: 'Boxes',
    description:
      'End-to-end decentralized applications across EVM chains and Solana, from protocol design to frontend.',
    points: ['dApp architecture', 'Tokenomics', 'On-chain data with The Graph'],
  },
  {
    title: 'Smart Contracts',
    icon: 'FileCode2',
    description:
      'Secure, gas-optimized and thoroughly tested smart contracts, written with auditability in mind.',
    points: ['Solidity & Rust', 'Full test coverage', 'Security best practices'],
  },
  {
    title: 'Web3 Integration',
    icon: 'Link2',
    description:
      'Connect your product to the blockchain: wallet auth, on-chain actions and seamless UX for non-crypto users.',
    points: ['Wallet connection', 'Gasless transactions', 'Multi-chain support'],
  },
]

export const testimonials = [
  {
    quote:
      'Delivered our DeFi protocol ahead of schedule and the code passed audit with flying colors. Rare combination of speed and rigor.',
    name: 'Alex Morgan',
    title: 'Founder, Web3 Labs',
  },
  {
    quote:
      'Took our messy MVP and turned it into a scalable platform. Communication was clear and the quality was outstanding throughout.',
    name: 'Priya Sharma',
    title: 'CTO, Cloud Startups Inc.',
  },
  {
    quote:
      'One of the few developers who is equally strong on frontend, backend and smart contracts. A genuine full stack Web3 engineer.',
    name: 'Daniel Chen',
    title: 'Product Lead, Fintech Solutions',
  },
]

// Section ids used by the navbar and scroll-spy. Keep in sync with sections.
export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
]
