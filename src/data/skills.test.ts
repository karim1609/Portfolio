import { describe, expect, it } from 'vitest';
import { skillCategories } from './skills';

const REQUIRED: Record<string, string[]> = {
  Programming: ['C', 'C++', 'Java', 'Python', 'PHP', 'TypeScript'],
  'Web Development': ['HTML', 'CSS', 'JavaScript', 'React', 'Laravel', 'Bootstrap', 'Tailwind CSS', 'FastAPI', 'Django REST Framework', 'Spring Framework'],
  'Backend & Architecture': ['REST APIs', 'Spring Boot', 'FastAPI', 'Django', 'Microservices', 'OOP'],
  'AI & Computer Vision': ['DINOv2', 'Machine Learning', 'Deep Learning', 'Computer Vision', 'Embeddings', 'Similarity Search'],
  'Data Engineering': ['Playwright', 'BeautifulSoup', 'RapidFuzz', 'Web Scraping', 'Data Extraction'],
  Databases: ['PostgreSQL', 'MySQL', 'SQLite', 'MongoDB', 'Redis', 'Qdrant', 'Neo4j', 'FAISS'],
  'Systems & Networking': ['Linux', 'TCP/IP', 'Network Administration', 'System Administration'],
  'DevOps & Cloud': ['Docker', 'Docker Compose', 'Nginx', 'OCI', 'CI/CD'],
  Monitoring: ['Zabbix', 'Datadog'],
  Cybersecurity: ['Cryptosystems', 'AES', 'OpenSSL'],
};

describe('skills data', () => {
  it('contains every required category with every required item', () => {
    for (const [label, items] of Object.entries(REQUIRED)) {
      const cat = skillCategories.find((c) => c.label === label);
      expect(cat, `missing category ${label}`).toBeDefined();
      for (const item of items) expect(cat!.items, `${label} missing ${item}`).toContain(item);
    }
  });

  it('has no proficiency ratings or percentages', () => {
    const json = JSON.stringify(skillCategories);
    expect(json).not.toMatch(/%/);
  });
});
