/**
 * Professional experience — source of truth: cv.md.
 * Ailand internship, July – August 2026.
 */

export interface ExperienceItem {
  company: string;
  position: string;
  period: string;
  location?: string;
  project: string;
  projectTitle: string;
  summary: string;
  bullets: string[];
  tech: string[];
  sources: string[];
  /** Illustrative pipeline stages (NOT claimed to be the complete architecture). */
  pipeline: string[];
}

export const experiences: ExperienceItem[] = [
  {
    company: 'Ailand',
    position: 'Software Development / Data Engineering Intern',
    period: 'July – August 2026',
    project: 'SOLID',
    projectTitle: 'SOLID — Social Media Intelligence / Brand Monitoring',
    summary:
      'Contributed to SOLID, a brand-monitoring platform designed to centralize, automate, and analyze data from multiple online sources.',
    bullets: [
      'Designed and developed Python scrapers to collect reviews, content, and data from different platforms and websites.',
      'Used Playwright and BeautifulSoup for browser automation, dynamic-content extraction, and web parsing.',
      'Developed backend APIs and services with Python and FastAPI, handling extracted data in a structured architecture.',
      'Implemented data normalization and fuzzy matching mechanisms with RapidFuzz to improve matching and data quality.',
      'Containerized components with Docker and prepared application deployment in a Linux/VPS environment.',
      'Contributed to configuring Nginx reverse proxy, Docker networking, and frontend/backend services for deployment.',
    ],
    tech: ['Python', 'FastAPI', 'Playwright', 'BeautifulSoup', 'RapidFuzz', 'Docker', 'Nginx', 'Linux / VPS'],
    sources: [
      'Google Reviews',
      'Trustpilot',
      'G2',
      'Capterra',
      'Yelp',
      'TripAdvisor',
      'Amazon Reviews',
      'Booking.com',
      'App Store',
      'Google Play',
      'Hespress',
    ],
    // Illustrative data-collection flow requested for the visualization.
    pipeline: [
      'DATA SOURCES',
      'WEB SCRAPERS',
      'DATA EXTRACTION',
      'NORMALIZATION',
      'FUZZY MATCHING',
      'FASTAPI BACKEND',
    ],
  },
];
