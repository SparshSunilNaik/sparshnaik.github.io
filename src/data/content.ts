import type { Project, FocusArea } from '../types'

export const projects: Project[] = [
  {
    id: 'egonav',
    title: 'EgoNav',
    summary: 'Vision-language navigation system for indoor autonomous agents.',
    tags: ['Vision-Language Models', 'Robotics', 'Computer Vision', 'Navigation'],
    problem: 'Enable autonomous navigation through natural language instructions.',
    approach: 'Combine vision-language understanding with navigation policies.',
    outcome: 'Demonstrated language-guided navigation capabilities.',
    githubUrl: 'https://github.com/SparshSunilNaik/EgoNav.git',
  },
  {
    id: 'synapse',
    title: 'Synapse AI Tutor',
    summary: 'GraphRAG-powered adaptive learning platform.',
    tags: ['GraphRAG', 'LLMs', 'FAISS', 'Knowledge Graphs', 'Streamlit'],
    problem: 'Personalized learning often lacks contextual retrieval and adaptation.',
    approach: 'Built GraphRAG retrieval with adaptive assessments and knowledge visualization.',
    outcome: 'Created an intelligent tutoring platform with topic-aware learning support.',
    githubUrl: 'https://github.com/Gen-AI-Hackathon-2026/Team-A2.git',
  },
  {
    id: 'profit-rl',
    title: 'Profit Optimized Reinforcement Learning',
    summary: 'Reinforcement learning system focused on profit-aware decision optimization.',
    tags: ['Reinforcement Learning', 'Optimization', 'Machine Learning', 'Python'],
    problem: 'Traditional policies optimize reward without practical business objectives.',
    approach: 'Designed learning strategies around profit-oriented optimization.',
    outcome: 'Improved decision quality under profit-focused objectives.',
    githubUrl: 'https://github.com/sparshnaik/profit-rl',
  },
  {
    id: 'domain-gen',
    title: 'Domain Generalization Research',
    summary: 'Research project investigating robustness across unseen domains.',
    tags: ['Research', 'Deep Learning', 'PyTorch', 'Generalization'],
    problem: 'Models often fail when deployed outside training distributions.',
    approach: 'Studied techniques for learning domain-invariant representations.',
    outcome: 'Improved cross-domain robustness and generalization behavior.',
    githubUrl: 'https://github.com/SparshSunilNaik/domain-bed.git',
  },
  {
    id: 'cloud-5g',
    title: 'Cloud / 5G Infrastructure Projects',
    summary: 'Systems engineering projects involving cloud, networking, and 5G infrastructure.',
    tags: ['Docker', 'Kubernetes', 'Open5GS', 'srsRAN', 'Cloud'],
    problem: 'Modern intelligent systems require scalable infrastructure.',
    approach: 'Worked with cloud-native and telecom technologies.',
    outcome: 'Built practical understanding of distributed systems and networking.',
    githubUrl: 'https://github.com/sparshnaik/cloud-5g-infra',
  },
]

export const focusAreas: FocusArea[] = [
  {
    title: 'Intelligent AI Systems',
    description: 'Building systems that reason, adapt, and act autonomously.',
  },
  {
    title: 'Vision-Language Navigation',
    description: 'Connecting language understanding with spatial reasoning.',
  },
  {
    title: 'Edge AI Deployment',
    description: 'Bringing intelligence to resource-constrained environments.',
  },
  {
    title: 'Robotics & Physical AI',
    description: 'Engineering agents that operate in the physical world.',
  },
  {
    title: 'Cloud Infrastructure',
    description: 'Designing scalable, resilient compute platforms.',
  },
  {
    title: 'Distributed Systems',
    description: 'Architecting systems that operate reliably at scale.',
  },
  {
    title: 'Research-driven Engineering',
    description: 'Translating research insights into production systems.',
  },
  {
    title: 'AI Infrastructure',
    description: 'Building the tooling and systems around intelligent applications.',
  },
]

export interface TimelineEntryRich {
  year: string
  milestone: string
  details: string[]
}

export const timeline: TimelineEntryRich[] = [
  {
    year: '2024',
    milestone: 'Started building AI and machine learning systems.',
    details: [
      'Explored foundational ML, deep learning architectures, and Python tooling.',
      'Built early projects around data pipelines and model experimentation.',
    ],
  },
  {
    year: '2025',
    milestone: 'Worked on navigation systems, research projects, and applied deep learning.',
    details: [
      'Developed reinforcement learning strategies for profit-aware optimization.',
      'Began investigating domain generalization and cross-distribution robustness.',
    ],
  },
  {
    year: '2026',
    milestone: 'Built GraphRAG systems, explored domain generalization, cloud/5G infrastructure, and led engineering projects.',
    details: [
      'Designed vision-language navigation for indoor autonomous agents.',
      'Worked with Kubernetes, Open5GS, and cloud-native distributed systems.',
    ],
  },
]

export const links = {
  email: 'mailto:ssn7406n@gmail.com',
  github: 'https://github.com/SparshSunilNaik',
  linkedin: 'https://www.linkedin.com/in/sparsh-naik-032362267',
  resume: 'https://drive.google.com/file/d/1dQ53elmsHMWTLve4BrA4KNFZOZWW7K4l/view?usp=drive_link',
}

export const interests = [
  'AI Systems',
  'Robotics',
  'Edge Computing',
  'Cloud Infrastructure',
  'Research',
]

export const technologies = [
  'PyTorch',
  'Docker',
  'Kubernetes',
  'Open5GS',
  'FAISS',
  'Ollama',
  'Python',
  'TypeScript',
]

export const currentlyBuilding = [
  { label: 'EgoNav', targetId: 'egonav' },
]
