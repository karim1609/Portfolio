/**
 * Technical skills — source of truth: cv.md + the requested categorization.
 * No arbitrary percentages or proficiency ratings.
 */

export interface SkillCategory {
  id: string;
  label: string;
  /** simple-icons slug-ish key for the category icon (lucide name used in UI). */
  icon: string;
  items: string[];
  /** Optional clarifications for individual items. */
  notes?: Record<string, string>;
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    label: 'Programming',
    icon: 'Terminal',
    items: ['C', 'C++', 'Java', 'Python', 'PHP', 'TypeScript'],
  },
  {
    id: 'web',
    label: 'Web Development',
    icon: 'Globe',
    items: [
      'HTML',
      'CSS',
      'JavaScript',
      'React',
      'Laravel',
      'Bootstrap',
      'Tailwind CSS',
      'FastAPI',
      'Django REST Framework',
      'Spring Framework',
    ],
  },
  {
    id: 'backend',
    label: 'Backend & Architecture',
    icon: 'Server',
    items: ['REST APIs', 'Spring Boot', 'FastAPI', 'Django', 'Microservices', 'OOP'],
  },
  {
    id: 'ai',
    label: 'AI & Computer Vision',
    icon: 'Cpu',
    items: ['DINOv2', 'Machine Learning', 'Deep Learning', 'Computer Vision', 'Embeddings', 'Similarity Search'],
  },
  {
    id: 'data-engineering',
    label: 'Data Engineering',
    icon: 'Workflow',
    items: ['Playwright', 'BeautifulSoup', 'RapidFuzz', 'Web Scraping', 'Data Extraction'],
  },
  {
    id: 'databases',
    label: 'Databases',
    icon: 'Database',
    items: ['PostgreSQL', 'MySQL', 'SQLite', 'MongoDB', 'Redis', 'Qdrant', 'Neo4j', 'FAISS'],
    notes: {
      Neo4j: 'Explored / planned integration',
    },
  },
  {
    id: 'systems',
    label: 'Systems & Networking',
    icon: 'Network',
    items: ['Linux', 'TCP/IP', 'Network Administration', 'System Administration'],
  },
  {
    id: 'devops',
    label: 'DevOps & Cloud',
    icon: 'Cloud',
    items: ['Docker', 'Docker Compose', 'Nginx', 'OCI', 'CI/CD'],
    notes: {
      OCI: 'Oracle Cloud Infrastructure',
    },
  },
  {
    id: 'monitoring',
    label: 'Monitoring',
    icon: 'Activity',
    items: ['Zabbix', 'Datadog'],
  },
  {
    id: 'cybersecurity',
    label: 'Cybersecurity',
    icon: 'ShieldCheck',
    items: ['Cryptosystems', 'AES', 'OpenSSL'],
  },
];
