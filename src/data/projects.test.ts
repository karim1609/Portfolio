import { describe, expect, it } from 'vitest';
import { flagshipProjects, secondaryProjects } from './projects';

describe('projects data integrity', () => {
  it('has exactly three flagship projects in order', () => {
    expect(flagshipProjects.map((p) => p.title)).toEqual(['SmartRecruit', 'CBIR E-Commerce', 'Tawkit']);
    expect(flagshipProjects.map((p) => p.number)).toEqual(['01', '02', '03']);
  });

  it('has the four secondary projects', () => {
    expect(secondaryProjects.map((p) => p.title)).toEqual([
      'Zabbix Monitoring System',
      'Wireshark Clone',
      'Sultan Morocco',
      'Student Management System',
    ]);
  });

  it('never fabricates project URLs', () => {
    for (const p of flagshipProjects) expect(p.url).toBeUndefined();
  });

  it('labels Neo4j as explored/planned, not completed', () => {
    const smart = flagshipProjects.find((p) => p.slug === 'smartrecruit')!;
    const neo = smart.architecture?.flatMap((g) => g.flow).find((n) => n.label === 'Neo4j');
    expect(neo?.note ?? '').toMatch(/explored|planned/i);
  });

  it('SmartRecruit uses required technologies', () => {
    const smart = flagshipProjects.find((p) => p.slug === 'smartrecruit')!;
    for (const t of ['React', 'Vite', 'FastAPI', 'Python', 'MongoDB', 'Redis', 'Qdrant', 'Docker Compose', 'JWT']) {
      expect(smart.tech).toContain(t);
    }
  });
});
