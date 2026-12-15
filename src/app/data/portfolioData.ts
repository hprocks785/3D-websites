export interface ProfileInfo {
  name: string;
  tagline: string;
  roleBadge: string;
  location: string;
  phone: string;
  email: string;
  linkedinUrl: string;
  githubUrl: string;
  summary: string;
}

export interface TelemetryStat {
  label: string;
  value: string;
  detail: string;
}

export interface EducationInfo {
  institution: string;
  degree: string;
  period: string;
  location: string;
  cgpa: string;
  coursework: string[];
  schooling: { label: string; score: string }[];
}

export interface ExperienceItem {
  role: string;
  organization: string;
  department: string;
  period: string;
  location: string;
  mentor: string;
  highlights: string[];
  tags: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'AI & APIs' | 'Web & Cyber';
  stack: string[];
  highlights: string[];
  architectureSummary: string;
  deliverables: string[];
}

export interface SkillCategory {
  id: string;
  name: string;
  items: string[];
}

export interface LeadershipItem {
  organization: string;
  role: string;
  domain: string;
  description: string;
}

export const PROFILE: ProfileInfo = {
  name: 'Harsh Pal',
  tagline: 'CSE UNDERGRADUATE · ML RESEARCHER · DEVELOPER',
  roleBadge: 'OPEN TO SWE ROLES',
  location: 'Bhubaneswar, India',
  phone: '+91-8731941211',
  email: 'palharsh0705@gmail.com',
  linkedinUrl: 'https://www.linkedin.com',
  githubUrl: 'https://github.com',
  summary:
    'Third-year B.Tech Computer Science student at KIIT (CGPA 9.21/10) with a machine learning research internship at IIT (BHU), Varanasi, and hands-on experience in Java, Python and web development. Experienced in building technical projects and implementing research-oriented tasks. Seeking software engineering roles through campus placements.',
};

export const TELEMETRY_STATS: TelemetryStat[] = [
  { label: 'Academic Index', value: '9.21 / 10', detail: 'B.Tech CSE · KIIT' },
  { label: 'Research Lab', value: 'IIT (BHU)', detail: 'ML Intern · Summer 2025' },
  { label: 'Core Languages', value: '06', detail: 'Java, Python, C/C++, SQL, JS' },
  { label: 'Campus Orgs', value: '05', detail: 'GFG, IoT Labs, MLSA, CPC, NSS' },
];

export const EDUCATION: EducationInfo = {
  institution: 'Kalinga Institute of Industrial Technology (KIIT)',
  degree: 'B.Tech, Computer Science & Engineering',
  period: '2024 – 2028 (Expected)',
  location: 'Bhubaneswar, India',
  cgpa: '9.21 / 10',
  coursework: [
    'Data Structures & Algorithms',
    'Operating Systems',
    'DBMS',
    'Object-Oriented Programming (Java)',
    'Python & SQL',
  ],
  schooling: [
    { label: 'Class XII', score: '90%' },
    { label: 'Class X', score: '97%' },
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Machine Learning Intern',
    organization: 'Indian Institute of Technology (BHU)',
    department: 'Dept. of Computer Science & Engineering',
    period: 'June 2025 – July 2025',
    location: 'Varanasi, India',
    mentor: 'Dr. Bidyut Kumar Patra (Associate Professor, CSE)',
    highlights: [
      'Completed a 6-week research internship under Dr. Bidyut Kumar Patra covering neural networks, deep learning, CNNs and Transformers.',
      'Implemented hands-on experiments and research-oriented tasks, working alongside PhD scholars and fellow interns in a lab environment.',
    ],
    tags: ['Neural Networks', 'Deep Learning', 'CNNs', 'Transformers', 'Research'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'academic-literature-pipeline',
    title: 'Academic Literature Synthesis Pipeline',
    subtitle: 'UN SDG 5 & 10 Research Automation',
    category: 'AI & APIs',
    stack: ['Crossref API', 'Semantic Scholar API', 'Python', '.docx / PDF'],
    highlights: [
      'Automated retrieval of verifiable peer-reviewed papers via structured API queries on Gender Equality (SDG 5) and Reduced Inequalities (SDG 10).',
      'Synthesised selected papers into formatted research documents delivered as .docx and PDF.',
    ],
    architectureSummary:
      'Queries Crossref and Semantic Scholar endpoints with structured SDG 5 & 10 descriptors, deduplicates and verifies peer-reviewed metadata, and compiles formatted synthesis reports into .docx and PDF deliverables.',
    deliverables: ['Verified Peer-Reviewed Corpus', 'Formatted .docx Report', 'Publication-Ready PDF'],
  },
  {
    id: 'mlsa-cyber-project',
    title: 'MLSA Project Wing 2026: Cyber Domain',
    subtitle: 'Microsoft Learn Student Ambassadors',
    category: 'Web & Cyber',
    stack: ['HTML', 'CSS', 'Git'],
    highlights: [
      'Developed a web project as part of the Microsoft Learn Student Ambassadors Project Wing (Cyber domain).',
    ],
    architectureSummary:
      'Built and version-controlled a clean, responsive web interface under the MLSA Project Wing Cyber domain track using semantic HTML, modular CSS, and Git collaboration workflows.',
    deliverables: ['Responsive Web Interface', 'Git Versioned Repository', 'Cyber Domain Showcase'],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    name: 'Languages',
    items: ['Java', 'Python', 'C', 'C++', 'SQL', 'JavaScript'],
  },
  {
    id: 'web-db',
    name: 'Web & Databases',
    items: ['HTML', 'CSS', 'JavaScript', 'MySQL', 'MongoDB', 'Oracle DB'],
  },
  {
    id: 'fundamentals',
    name: 'CS Fundamentals',
    items: [
      'Data Structures & Algorithms',
      'OOP',
      'Operating Systems',
      'DBMS',
      'Computer Networks (HTTP)',
    ],
  },
  {
    id: 'ai-ml',
    name: 'AI / ML',
    items: ['Neural Networks', 'Deep Learning', 'CNN', 'Transformers'],
  },
  {
    id: 'tools',
    name: 'Tools',
    items: ['Git', 'GitHub', 'Linux (Ubuntu)', 'VS Code'],
  },
];

export const LEADERSHIP: LeadershipItem[] = [
  {
    organization: 'GeeksforGeeks Student Chapter, KIIT',
    role: 'Co-Lead',
    domain: 'Sponsorship Domain',
    description: 'Co-led sponsorship initiatives and helped organize multiple technical events.',
  },
  {
    organization: 'IoT Labs, KIIT',
    role: 'Point of Contact (POC)',
    domain: 'Administration Domain',
    description: 'Served as administrative POC and assisted in planning and executing major events.',
  },
  {
    organization: 'Microsoft Learn Student Ambassadors (MLSA)',
    role: 'Team & Organizing Member',
    domain: 'Cyber Security',
    description: 'Cyber Security Team member and organizing committee member for a technical event.',
  },
  {
    organization: 'Cyber Peace Corps (CPC)',
    role: 'Team Member',
    domain: 'Web Development',
    description: 'Contributed to web development initiatives within the Cyber Peace Corps chapter.',
  },
  {
    organization: 'National Service Scheme (NSS)',
    role: 'Active Volunteer',
    domain: 'Community Service',
    description: 'Active volunteer in community service and outreach initiatives.',
  },
];
