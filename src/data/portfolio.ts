// src/data/portfolio.ts
// Central single source of truth — edit this file to update portfolio content.

export const PERSONAL = {
  name: 'Rahul Raj Jaiswal',
  shortName: 'RRJ',
  role: 'Software Engineer – Core Team',
  company: 'StartIQOS AI',
  tagline: 'Machine Learning Developer | Full Stack Developer | Software Engineer',
  email: 'yashckp@gmail.com',
  github: 'https://github.com/Rahul130405',
  linkedin: 'https://www.linkedin.com/in/rahulrajjaiswal/',
  leetcode: 'https://leetcode.com/u/SShItZbD7e/',
  portfolio: 'https://rrj-portfolio.vercel.app/',
  location: 'Chandigarh, India',
  available: true,
  heroIntro:
    'I design and build AI-powered applications, computer vision models, reliable backend services, and scalable full-stack systems — focused on first-principles engineering and production-ready software.',
  bio: [
    "I'm a B.E. Computer Science & Engineering undergraduate at Chandigarh University (2024–2028) specializing in Machine Learning, Full Stack Development, Backend Engineering, and System Design. As part of the Core Team at StartIQOS AI, I contribute to architecting and shipping scalable features for an AI-powered Startup Operating System.",
    'My work spans Computer Vision, Document Intelligence, and Retrieval-Augmented Generation (RAG) applications using LangChain, FAISS, PyTorch, and modern web backends. I have published peer-reviewed research on Swin Transformer-based pneumonia detection in IEEE Xplore and presented at I2ITCON 2026 (IEEE Pune Section). Alongside engineering, I serve as Joint Secretary at TokenTitan Club, Chandigarh University, leading technical initiatives, workshops, and community operations.',
  ],
} as const

export const EDUCATION = [
  {
    institution: 'Chandigarh University',
    degree: 'B.E. Computer Science & Engineering',
    period: '2024 – 2028',
    desc: 'Focused on Machine Learning, Data Structures & Algorithms, Backend Engineering, System Design, and Full Stack Development.',
  },
  {
    institution: 'Kendriya Vidyalaya',
    degree: 'Senior Secondary (Class XII) — CBSE',
    period: '2023',
    desc: 'Science stream (Physics, Chemistry, Mathematics).',
  },
  {
    institution: 'Kendriya Vidyalaya',
    degree: 'Secondary (Class X) — CBSE',
    period: '2021',
    desc: 'Foundational secondary education under the CBSE curriculum.',
  },
] as const

export type Certification = {
  name: string
  issuer: string
  period?: string
  link?: string
}

export const CERTIFICATIONS: Certification[] = [
  {
    name: 'Python for Data Science, AI & Development',
    issuer: 'IBM (Coursera)',
    period: 'Sep 2024',
    link: 'https://drive.google.com/file/d/1jaLT7d__IQ8z1v9dEL0ayrFCY3MRxIN6/view?usp=sharing',
  },
  {
    name: 'Python Data Analytics',
    issuer: 'Meta (Coursera)',
    period: 'Sep 2025',
    link: 'https://drive.google.com/file/d/1s4BvrKhH8oW4NELMQz4FO99dxoJr0hQS/view?usp=sharing',
  },
  {
    name: 'Gen AI & Prompt Engineering',
    issuer: 'Chandigarh University',
    period: 'Dec 2025',
    link: 'https://drive.google.com/file/d/113dP3VPVFT227As8EMxWcnfouKSQkz_u/view?usp=sharing',
  },
  {
    name: 'Solutions Architecture',
    issuer: 'Forage',
    period: 'Jan 2026',
    link: 'https://drive.google.com/file/d/1R6qlandpkpf23Me14V-NHJZoMXiBora3/view?usp=sharing',
  },
  {
    name: 'DevOps, Cloud & Agile Foundations',
    issuer: 'IBM',
    link: 'https://drive.google.com/file/d/1X3vkwqIWIYBXOem87k8w1RIKTJ6k8BTw/view?usp=sharing',
  },
  {
    name: 'AI Agents and Agentic AI in Python',
    issuer: 'Vanderbilt University',
    link: 'https://drive.google.com/file/d/18QL9_-IsRLBKOGPXihGjKiRgrTh3o-j3/view?usp=sharing',
  },
  {
    name: 'Research Paper Presentation',
    issuer: 'I2ITCON 2026',
    period: 'Jul 2026',
    link: 'https://drive.google.com/file/d/1mKXQ0OzG7nmhpzVZ2wAmfc5LKlfULUQv/view?usp=sharing',
  },
]

export const TYPING_PHRASES = [
  'Machine Learning Developer',
  'Full Stack Developer',
  'Software Engineer',
  'RAG & Computer Vision Systems',
  'Backend & System Design',
]

export const STATS = [
  { num: '7', label: 'Projects' },
  { num: '1', label: 'IEEE Paper' },
  { num: '217+', label: 'LeetCode' },
]

export type SkillCategory = {
  title: string
  color: 'purple' | 'blue' | 'teal' | 'red'
  icon: string
  badges: string[]
}

export const SKILLS: SkillCategory[] = [
  {
    title: 'Languages',
    color: 'purple',
    icon: '💻',
    badges: ['Python', 'C', 'C++', 'Java', 'JavaScript', 'TypeScript'],
  },
  {
    title: 'Frontend',
    color: 'blue',
    icon: '🎨',
    badges: ['React', 'Next.js', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    title: 'Backend',
    color: 'teal',
    icon: '⚙️',
    badges: ['Node.js', 'Express.js', 'Django', 'FastAPI', 'REST APIs'],
  },
  {
    title: 'AI / ML',
    color: 'blue',
    icon: '🤖',
    badges: [
      'PyTorch',
      'TensorFlow',
      'Scikit-learn',
      'OpenCV',
      'Transformers',
      'NLP',
      'RAG',
      'LangChain',
      'FAISS',
      'Computer Vision',
    ],
  },
  {
    title: 'Databases',
    color: 'teal',
    icon: '🗄️',
    badges: ['MongoDB', 'MySQL', 'PostgreSQL', 'SQL'],
  },
  {
    title: 'DevOps & Tools',
    color: 'red',
    icon: '🛠️',
    badges: ['Git', 'GitHub', 'Linux', 'Docker', 'Jupyter', 'Google Colab', 'Postman'],
  },
  {
    title: 'Cybersecurity',
    color: 'red',
    icon: '🛡️',
    badges: ['Ethical Hacking', 'Network Security', 'Penetration Testing', 'Kali Linux'],
  },
  {
    title: 'Core CS',
    color: 'purple',
    icon: '🧠',
    badges: ['DSA', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks'],
  },
  {
    title: 'System Design',
    color: 'blue',
    icon: '🏗️',
    badges: ['Scalable Architecture', 'API Design', 'Database Design', 'Software Architecture'],
  },
  {
    title: 'Interpersonal',
    color: 'teal',
    icon: '🤝',
    badges: ['Team Collaboration', 'Communication', 'Leadership', 'Adaptability'],
  },
]

export type Project = {
  id: number
  category: string
  title: string
  desc: string
  tech: string[]
  gradient: string
  emoji: string
  github?: string
  demo?: string
  paper?: string
  highlight?: string
}

export const PROJECTS: Project[] = [
  {
    id: 1,
    category: 'AI / EdTech',
    title: 'EduBits',
    desc: 'Student learning platform integrating previous year questions, quizzes, notes, and academic tools into a centralized study workspace.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'AI / LLM'],
    gradient: 'linear-gradient(135deg, #1e3a8a, #4338ca, #6366f1)',
    emoji: '🎓',
    demo: 'https://edubits0.vercel.app/',
    highlight: 'Academic Platform',
  },
  {
    id: 2,
    category: 'Security',
    title: 'Koot-Niti',
    desc: 'Cryptographic risk and quantum-readiness platform for detecting vulnerable primitives, classifying risk, and guiding post-quantum migration planning.',
    tech: ['Go', 'Cryptography', 'SARIF', 'CBOM', 'Quantum Readiness', 'Risk Analysis'],
    gradient: 'linear-gradient(135deg, #1e1b4b, #312e81, #4f46e5)',
    emoji: '🔐',
    github: 'https://github.com/Rahul130405/Koot-Niti',
    demo: 'https://koot-niti.vercel.app/',
    highlight: 'Quantum Readiness',
  },
  {
    id: 3,
    category: 'Medical AI',
    title: 'SwinPneumonia-Net',
    desc: 'Swin Transformer-based pneumonia detection system for chest X-ray imagery achieving 95.83% test accuracy, published in IEEE Xplore and presented at I2ITCON 2026.',
    tech: ['Python', 'PyTorch', 'Swin Transformer', 'Computer Vision', 'Medical AI'],
    gradient: 'linear-gradient(135deg, #312e81, #4338ca, #6366f1)',
    emoji: '🫁',
    github: 'https://github.com/Rahul130405/-SWINPNEUMONIA-NET',
    paper: 'https://ieeexplore.ieee.org/document/11747181',
    highlight: '95.83% Accuracy · IEEE',
  },
  {
    id: 4,
    category: 'Blockchain / Security',
    title: 'ChainVote',
    desc: 'Secure voting system built with blockchain-inspired architecture, AES-256 encryption, and SHA-256 hashing for tamper-resistant vote integrity.',
    tech: ['Django', 'Python', 'Blockchain', 'Cryptography', 'AES-256', 'SHA-256'],
    gradient: 'linear-gradient(135deg, #1e1b4b, #312e81, #4338ca)',
    emoji: '🗳️',
    github: 'https://github.com/Rahul130405/ChainVote',
    demo: 'https://chainvote-rrj.vercel.app/',
    highlight: 'Tamper-Resistant',
  },
  {
    id: 5,
    category: 'Full Stack',
    title: 'Developer Portfolio',
    desc: 'Personal developer portfolio built with Next.js App Router, TypeScript, and Tailwind CSS, engineered with validated Server Actions, rate limiting, security headers, structured logging, and automated tests.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Resend'],
    gradient: 'linear-gradient(135deg, #0f172a, #1e293b, #334155)',
    emoji: '🌐',
    github: 'https://github.com/Rahul130405/PORTFOLIO',
    demo: 'https://rrj-portfolio.vercel.app/',
    highlight: 'Full Stack App',
  },
  {
    id: 6,
    category: 'AI / Document Intelligence',
    title: 'InsightPDF',
    desc: 'AI document intelligence and RAG system enabling users to upload PDFs and ask context-aware questions using retrieval-augmented generation.',
    tech: ['TypeScript', 'LLM', 'RAG', 'LangChain', 'FAISS'],
    gradient: 'linear-gradient(135deg, #1e3a8a, #3b82f6, #60a5fa)',
    emoji: '📄',
    github: 'https://github.com/Rahul130405/GUI-PDF-WEB',
    highlight: 'RAG Document QA',
  },
  {
    id: 7,
    category: 'AI / Water Intelligence',
    title: 'JALNITI',
    desc: 'AI-based multilingual water intelligence assistant powered by DeepSeek-R1, real-time weather integration, and hydrological data visualization for sustainable agriculture.',
    tech: ['Flask', 'DeepSeek-R1', 'PyTorch', 'Whisper', 'Kokoro'],
    gradient: 'linear-gradient(135deg, #0f766e, #0d9488, #2dd4bf)',
    emoji: '💧',
    github: 'https://github.com/Rahul130405/JALNITI',
    highlight: 'DeepSeek-R1 LLM',
  },
]

export type Achievement = {
  year: string
  title: string
  desc: string
  badge: string
  link?: string
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    year: '2026',
    title: 'IEEE Xplore Published Research',
    desc: 'Published peer-reviewed research on Swin Transformer-based pneumonia detection from chest X-rays achieving 95.83% test accuracy.',
    badge: '📄 IEEE Xplore',
    link: 'https://ieeexplore.ieee.org/document/11747181',
  },
  {
    year: '2026',
    title: 'I2ITCON 2026 Paper Presentation',
    desc: 'Presented research findings at I2ITCON 2026, organized under the IEEE Pune Section.',
    badge: '🎤 IEEE Pune Section',
    link: 'https://drive.google.com/file/d/1mKXQ0OzG7nmhpzVZ2wAmfc5LKlfULUQv/view?usp=sharing',
  },
  {
    year: '2026',
    title: 'IIT Roorkee National Social Summit — Rank 6',
    desc: 'Secured Rank 6 at the IIT Roorkee National Social Summit 2026 among national-level participants.',
    badge: '🏅 Rank 6 National',
  },
  {
    year: '2025',
    title: 'Tekathon 4.0 — Winner',
    desc: 'Winner of Tekathon 4.0 for engineering a practical real-world solution under strict hackathon constraints.',
    badge: '🥇 Winner',
  },
  {
    year: '2026',
    title: 'LeetCode Problem Solving',
    desc: 'Solved 217+ data structures and algorithms problems on LeetCode spanning graphs, dynamic programming, trees, and greedy algorithms.',
    badge: '🧠 217+ Solved',
    link: 'https://leetcode.com/u/SShItZbD7e/',
  },
]

export type ExperienceItem = {
  icon: string
  title: string
  org: string
  period: string
  desc: string
  progression?: string
  highlights?: string[]
  tags: string[]
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    icon: '🧠',
    title: 'Software Engineer – Core Team',
    org: 'StartIQOS AI',
    period: 'Aug 2026 – Dec 2026',
    progression: 'Promoted from Full Stack Development Intern',
    desc: 'Contributed to the development and enhancement of an AI-powered Startup Operating System in close collaboration with founders and engineering peers.',
    highlights: [
      'Designed and developed scalable full-stack features using React, TypeScript, Node.js, and modern web technologies.',
      'Participated in technical planning, architecture discussions, and end-to-end feature implementation.',
      'Collaborated with founders and engineering teams to deliver production-ready solutions.',
    ],
    tags: ['React', 'TypeScript', 'Node.js', 'System Design', 'AI'],
  },
  {
    icon: '⚡',
    title: 'Full Stack Development Intern',
    org: 'StartIQOS AI',
    period: 'Jun 2026 – Aug 2026',
    desc: 'Developed frontend and backend features for an AI-powered Startup Operating System, establishing modular code patterns and API integrations.',
    highlights: [
      'Built reusable frontend modules and integrated backend services and REST APIs.',
      'Worked across React, TypeScript, Tailwind CSS, Node.js, and Express.js.',
    ],
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express.js'],
  },
  {
    icon: '⛓',
    title: 'Joint Secretary',
    org: 'TokenTitan Club, Chandigarh University',
    period: 'Jan 2026 – Present',
    progression: 'Promoted from Club Manager',
    desc: 'Leading strategic initiatives, club governance, and cross-team coordination across technical workshops, hackathons, and student community engagement.',
    highlights: [
      'Direct strategic planning, event management, and operational execution across student teams.',
      'Foster developer community engagement through recurring technical workshops and hackathons.',
    ],
    tags: ['Leadership', 'Strategy', 'Event Management', 'Community'],
  },
  {
    icon: '⛓',
    title: 'Club Manager',
    org: 'TokenTitan Club, Chandigarh University',
    period: 'Oct 2025 – Jan 2026',
    desc: 'Coordinated club operations, team scheduling, and execution of technical workshops, hackathons, and community engagement events.',
    highlights: [
      'Managed event logistics, speaker coordination, and cross-functional volunteer teams.',
      'Supported student participation across workshops, hackathons, and community outreach.',
    ],
    tags: ['Event Management', 'Team Coordination', 'Hackathons', 'Community'],
  },
]
