/**
 * Projects — source of truth: cv.md.
 * No invented URLs, screenshots, metrics, or achievements.
 * Neo4j is explicitly "explored / planned", not a completed feature.
 */

export type ProjectKind =
  | 'smartrecruit'
  | 'cbir'
  | 'tawkit'
  | 'zabbix'
  | 'wireshark'
  | 'sultan'
  | 'student';

export interface ArchitectureNode {
  label: string;
  note?: string;
  tone?: 'default' | 'accent' | 'muted';
}

export interface ArchitectureGroup {
  title: string;
  flow: ArchitectureNode[];
  note?: string;
}

export interface FlagshipProject {
  number: string;
  slug: ProjectKind;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  purpose: string;
  role: string;
  challenge: string;
  tech: string[];
  features: string[];
  contributions: string[];
  /** Short "main technical challenge" line. */
  kind: ProjectKind;
  /** Architecture / workflow visualization data. */
  architecture?: ArchitectureGroup[];
  workflow?: string[];
  disclaimer?: string;
  /** Extra note, e.g. team-built. */
  note?: string;
  url?: string; // only set when a verified URL exists — currently none
}

export interface SecondaryProject {
  number: string;
  slug: ProjectKind;
  title: string;
  subtitle: string;
  category: string;
  filterGroup: 'systems' | 'web-desktop';
  description: string;
  purpose: string;
  role: string;
  contributions: string[];
  tech: string[];
  kind: ProjectKind;
  note?: string;
  url?: string;
}

/* ------------------------------------------------------------------ */
/* Flagship projects                                                  */
/* ------------------------------------------------------------------ */

export const flagshipProjects: FlagshipProject[] = [
  {
    number: '01',
    slug: 'smartrecruit',
    title: 'SmartRecruit',
    subtitle: 'Intelligent Recruitment Platform',
    category: 'AI / Backend Engineering / Intelligent Recruitment',
    kind: 'smartrecruit',
    description:
      'An intelligent recruitment platform for managing CVs, job offers, and applications, with semantic matching between candidates and job requirements.',
    purpose:
      'Streamline CV, job offer, and application management while identifying relevant candidates through semantic vector similarity instead of rigid keyword matching.',
    role: 'End-to-end system design — FastAPI REST APIs, Qdrant vector search, MongoDB & Redis persistence, JWT auth, React / Vite frontend, and Docker Compose orchestration.',
    challenge:
      'Match candidates to job requirements semantically — not by keyword — while keeping application data, search, caching, and authentication consistent across a multi-container service.',
    tech: [
      'React',
      'Vite',
      'FastAPI',
      'Python',
      'MongoDB',
      'Redis',
      'Qdrant',
      'Neo4j',
      'Docker Compose',
      'JWT',
    ],
    features: [
      'CV and job offer management',
      'Semantic matching',
      'Vector similarity search',
      'Candidate ranking',
      'Redis caching',
      'Role-based authentication',
      'Multi-container architecture',
    ],
    contributions: [
      'Designed and developed a recruitment platform for managing CVs, job offers, and applications.',
      'Integrated semantic search and vector-similarity techniques with Qdrant to identify candidates relevant to job offers.',
      'Used MongoDB for application data and Redis for caching search results.',
      'Explored Neo4j for modeling professional relationships (explored / planned integration).',
      'Developed REST APIs with FastAPI and the user interface with React / Vite.',
      'Implemented JWT authentication with candidate and recruiter roles.',
      'Containerized and orchestrated services using Docker Compose in a multi-container architecture.',
    ],
    architecture: [
      {
        title: 'Application data',
        flow: [
          { label: 'React Frontend', note: 'Candidate & recruiter UI built with React and Vite.' },
          { label: 'FastAPI Backend', note: 'REST APIs and JWT role-based authentication.' },
          { label: 'MongoDB', note: 'Stores CVs, job offers, and application records.' },
        ],
      },
      {
        title: 'Embedding / matching pipeline',
        flow: [
          { label: 'FastAPI', note: 'Coordinates query and document processing.' },
          { label: 'Embedding / Matching Pipeline', tone: 'accent', note: 'Generates vector representations for semantic comparison.' },
          { label: 'Qdrant', tone: 'accent', note: 'Performs vector similarity search to match candidates to job offers.' },
        ],
      },
      {
        title: 'Caching',
        flow: [
          { label: 'FastAPI' },
          { label: 'Redis Cache', tone: 'accent', note: 'Caches search results for faster repeated queries.' },
        ],
      },
      {
        title: 'Relationships',
        flow: [
          { label: 'FastAPI' },
          { label: 'Neo4j', tone: 'muted', note: 'Explored / planned integration for modeling professional relationships.' },
        ],
        note: 'Neo4j is labeled as an explored or planned integration, not a completed feature.',
      },
    ],
    disclaimer: 'No matching-accuracy or performance statistics are claimed.',
  },
  {
    number: '02',
    slug: 'cbir',
    title: 'CBIR E-Commerce',
    subtitle: 'Content-Based Image Retrieval',
    category: 'Artificial Intelligence / Computer Vision / E-Commerce',
    kind: 'cbir',
    description:
      'An e-commerce platform integrating Content-Based Image Retrieval to search for visually similar products using image embeddings.',
    purpose:
      'Allow shoppers to upload a query image and retrieve visually similar products directly from the catalog based on visual features rather than text keywords.',
    role: 'Full-stack & computer vision engineering — OpenCV preprocessing, DINOv2 embedding extraction, FAISS vector search, Django REST backend, React UI, and Docker Compose.',
    challenge:
      'Turn a product image into a vector embedding and retrieve the visually closest products with FAISS, while keeping preprocessing, model inference, and catalog storage cleanly separated.',
    tech: ['DINOv2', 'Python', 'FAISS', 'OpenCV', 'Django REST Framework', 'React', 'Vite', 'PostgreSQL', 'Docker Compose'],
    features: [
      'Image preprocessing',
      'DINOv2 feature extraction',
      'Image embeddings',
      'FAISS similarity search',
      'Visual product retrieval',
      'Product catalog (initially populated from DummyJSON)',
    ],
    contributions: [
      'Designed an e-commerce platform incorporating visual product search based on image content.',
      'Integrated the pretrained DINOv2 model to extract vector representations (embeddings) from product images.',
      'Designed a visual-similarity search engine to retrieve products whose visual characteristics are closest to a query image.',
      'Used FAISS for efficient similarity search over vectors and OpenCV for image processing.',
      'Developed the backend with Django REST Framework, the frontend with React / Vite, and data storage with PostgreSQL.',
      'Containerized the application with Docker Compose and integrated a product catalog initially populated from DummyJSON.',
    ],
    workflow: [
      'USER QUERY IMAGE',
      'IMAGE PREPROCESSING',
      'DINOv2 FEATURE EXTRACTION',
      'IMAGE EMBEDDING',
      'FAISS SIMILARITY SEARCH',
      'RETRIEVED PRODUCTS',
      'ECOMMERCE INTERFACE',
    ],
    note: 'A pretrained DINOv2 model extracts vector representations from product images; FAISS performs efficient similarity search over vectors; OpenCV handles image processing.',
    disclaimer: 'No fabricated product screenshots or model-accuracy statistics. Catalog initially populated from DummyJSON.',
  },
  {
    number: '03',
    slug: 'tawkit',
    title: 'Tawkit',
    subtitle: 'Prayer-Time Display System',
    category: 'Java / Desktop Engineering / Offline Systems',
    kind: 'tawkit',
    description:
      'A team-built Java 21/Swing prayer-time kiosk for mosques and homes, combining offline astronomical calculations, adhan and iqama scheduling, multilingual content, local settings, and optional weather and location services.',
    purpose:
      'Deliver an intuitive, reliable desktop display for mosques and homes that computes daily prayer times offline and schedules Adhan and Iqama announcements.',
    role: 'Team member — Java 21 / Swing UI design, offline astronomical calculation integration, Adhan/Iqama scheduling, and local configuration.',
    challenge:
      'Compute five daily prayer times fully offline with astronomical calculations, schedule adhan and iqama reliably, and present a calm, readable kiosk display that works without a permanent internet connection.',
    tech: ['Java 21', 'Java Swing', 'Astronomical calculations', 'Desktop application architecture'],
    features: [
      'Offline prayer-time calculations',
      'Five daily prayer times',
      'Adhan and Iqama scheduling',
      'Multilingual interface',
      'Local configuration',
      'Optional weather and location services',
    ],
    contributions: [
      'Team-developed desktop application for mosques and homes to display prayer times.',
      'Designed a Java 21 / Swing graphical interface featuring a clock, date, and the five daily prayer times.',
      'Integrated offline astronomical calculations to determine prayer times without requiring a permanent internet connection.',
      'Designed scheduling for Adhan announcements and Iqama times with configurable settings.',
      'Supports multilingual content, local settings, and optional weather and geolocation services.',
    ],
    note: 'Team-built. Offline prayer-time calculations require no permanent internet connection; optional weather and geolocation use external services when available.',
    disclaimer: 'Tawkit is one engineering project among several; the portfolio itself is not religious-themed.',
  },
];

/* ------------------------------------------------------------------ */
/* Secondary projects                                                 */
/* ------------------------------------------------------------------ */

export const secondaryProjects: SecondaryProject[] = [
  {
    number: '04',
    slug: 'zabbix',
    title: 'Zabbix Monitoring System',
    subtitle: 'Linux Infrastructure Monitoring',
    category: 'Infrastructure & Monitoring',
    filterGroup: 'systems',
    kind: 'zabbix',
    description:
      'Deployed and configured a monitoring infrastructure with Zabbix on Linux servers. Installed and administered Zabbix agents to monitor CPU, memory, disk, and network usage. Created custom dashboards and configured email alerts for incidents and threshold breaches.',
    purpose:
      'Provide centralized observability across Linux servers with custom metric dashboards and automated threshold alerting.',
    role: 'Infrastructure deployment, Zabbix agent administration, dashboard visualization, and incident alerting.',
    contributions: [
      'Deployed and configured a monitoring infrastructure with Zabbix on Linux servers.',
      'Installed and administered Zabbix agents to monitor CPU, memory, disk, and network usage.',
      'Created custom dashboards to visualize metrics and performance graphs.',
      'Configured email alerts for incidents and threshold breaches.',
    ],
    tech: ['Zabbix', 'Linux', 'Monitoring', 'Email alerts', 'Dashboards'],
  },
  {
    number: '05',
    slug: 'wireshark',
    title: 'Wireshark Clone',
    subtitle: 'Network Packet Analyzer',
    category: 'Systems & Networking',
    filterGroup: 'systems',
    kind: 'wireshark',
    description:
      'A Wireshark-inspired network packet analyzer to capture and analyze network traffic in real time on Windows and Linux. MVC architecture with a Qt interface, TCP/UDP/ICMP/HTTP header decoding, advanced filters, network statistics, real-time graphs, and CSV/JSON export.',
    purpose:
      'Inspect live network traffic across Windows and Linux with protocol header decoding, filtering, real-time graphs, and structured export.',
    role: 'Cross-platform C++17 & Qt application engineering using an MVC architecture.',
    contributions: [
      'Developed a Wireshark-inspired tool to capture and analyze network traffic in real time on Windows and Linux.',
      'Implemented an MVC architecture with a Qt interface for interactive packet visualization.',
      'Supported TCP, UDP, ICMP, and HTTP packet-header decoding and data analysis.',
      'Implemented advanced filters, network statistics, real-time graphs, and CSV/JSON export.',
    ],
    tech: ['C++17', 'Qt', 'MVC', 'TCP/IP', 'Network analysis'],
  },
  {
    number: '06',
    slug: 'sultan',
    title: 'Sultan Morocco',
    subtitle: 'Intelligent Tourism Web Application',
    category: 'Full-Stack Web',
    filterGroup: 'web-desktop',
    kind: 'sultan',
    description:
      'An intelligent tourism web application for discovering hotels and tourist destinations in Morocco. Dynamic interfaces, external hotel API integration, authentication, user management, and an extensible Laravel application architecture.',
    purpose:
      'Help travelers explore Moroccan tourist destinations and browse real-time hotel data through a responsive, extensible web platform.',
    role: 'Full-stack Laravel & Tailwind CSS web application development and external API integration.',
    contributions: [
      'Designed and developed a platform for discovering hotels and tourist destinations in Morocco.',
      'Created dynamic interfaces with Tailwind CSS and JavaScript.',
      'Integrated external hotel APIs to display real-time data.',
      'Developed authentication, user management, and an extensible application architecture with Laravel.',
    ],
    tech: ['Laravel', 'JavaScript', 'Tailwind CSS', 'REST APIs'],
  },
  {
    number: '07',
    slug: 'student',
    title: 'Student Management System',
    subtitle: 'Encrypted Desktop Application',
    category: 'Desktop & Security',
    filterGroup: 'web-desktop',
    kind: 'student',
    description:
      'A C application with a GTK3 graphical interface to manage students and grades. Stored data is protected using AES-256 encryption.',
    purpose:
      'Provide a lightweight native desktop tool for managing student records and grades while securing stored data with AES-256 encryption.',
    role: 'Native C & GTK3 interface development with OpenSSL AES-256 encryption.',
    contributions: [
      'Developed a C application with a GTK3 graphical interface to manage students and grades.',
      'Protected stored data using AES-256 encryption.',
    ],
    tech: ['C', 'GTK3', 'OpenSSL', 'AES-256'],
  },
];
