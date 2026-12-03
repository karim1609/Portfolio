/**
 * Education, certifications, coursework — source of truth: cv.md.
 * No invented certifications or URLs.
 */

export const education = {
  school: 'National School of Applied Sciences of Al Hoceima (ENSAH)',
  schoolShort: 'ENSAH',
  program: 'Engineering Cycle in Computer Science',
  level: 'First Year',
  coursework: [
    'Advanced Database Administration',
    'Network and Systems Administration',
    'Introduction to Robotics',
    'Machine Learning and Deep Learning',
    'Python for Data Science',
    'Advanced Java Programming',
    'Cryptosystems and Information Security',
    'Project Management and Software Engineering',
    'Management and Entrepreneurship',
    'Spring Framework and Microservices',
    'Modern Web Applications',
    'Foreign Languages (French / English)',
  ],
};

export interface Certification {
  title: string;
  issuer?: string;
  detail?: string;
}

export const certifications: Certification[] = [
  {
    title: 'Oracle Cloud Infrastructure (OCI) Certified — Foundations / Associate',
    issuer: 'Oracle',
  },
  {
    title: 'Cloud Computing',
    detail: 'Compute, storage, networking, and security.',
  },
];
