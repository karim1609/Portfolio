/**
 * Core identity + professional profile.
 * Source of truth: cv.md. Nothing here is invented.
 */

export interface ContactInfo {
  name: string;
  email: string;
  phone: string;
  phoneHref: string;
  location: string;
  city: string;
}

export const contact: ContactInfo = {
  name: 'Karim Erradi',
  email: 'erradi.karim@etu.uae.ac.ma',
  phone: '+212 612 471 542',
  phoneHref: '+212612471542',
  location: 'Morocco',
  city: 'Taza – Tahla, Morocco',
};

export const identity = {
  name: 'Karim Erradi',
  monogram: 'KE',
  heroLabel: 'SOFTWARE ENGINEER / CREATIVE DEVELOPER',
  role: 'Software Engineering Student · ENSAH',
  tagline:
    'Building intelligent software, exploring AI, and engineering systems that solve real-world problems.',
  location: 'Morocco',
  school: 'ENSAH — Computer Science Engineering Student',
  schoolFull: 'National School of Applied Sciences of Al Hoceima (ENSAH)',
  program: 'Engineering Cycle in Computer Science — First Year',
};

/** About section — editorial introduction. */
export const profileSummary = `First-year engineering-cycle student in Computer Science at the National School of Applied Sciences of Al Hoceima (ENSAH). Interested in software development, artificial intelligence, data engineering, Linux systems, and cybersecurity. Practical experience in backend and frontend development, automated data collection, AI model integration, and containerized application deployment. Particularly interested in modern architectures, distributed systems, and scalable software solutions.`;

/** About — highlighted focus areas (drawn directly from the CV). */
export const focusAreas = [
  'Software Engineering',
  'Backend Development',
  'Artificial Intelligence',
  'Computer Vision',
  'Data Engineering',
  'Linux & Infrastructure',
  'Cybersecurity',
] as const;

/** "How I think about engineering" — three principles (as specified). */
export interface Principle {
  index: string;
  title: string;
  body: string;
}

export const principles: Principle[] = [
  {
    index: '01',
    title: 'Understand the problem before choosing the technology.',
    body: 'Requirements, constraints, and trade-offs come first. The right tool is whatever serves a clear understanding of the problem.',
  },
  {
    index: '02',
    title: 'Build maintainable systems with clear architecture.',
    body: 'Separate concerns, keep boundaries explicit, and favor designs the next engineer can read and safely change.',
  },
  {
    index: '03',
    title: 'Continuously learn, experiment, and improve.',
    body: 'Ship, measure, iterate. Stay curious about new tools while keeping fundamentals solid.',
  },
];

export const languages = [
  { name: 'Arabic', level: 'Native' },
  { name: 'French', level: 'Very good' },
  { name: 'English', level: 'Good' },
] as const;

export const interests = [
  'Software development',
  'Artificial intelligence',
  'Data engineering',
  'Cybersecurity',
  'Linux systems',
  'Cloud computing',
  'Open-source software',
] as const;
