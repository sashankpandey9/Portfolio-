import type { ProjectItem } from '../types/portfolio';

export const PROJECTS: ProjectItem[] = [
  {
    id: 'nirmansetu',
    title: 'NirmanSetu',
    tagline: 'AI-Powered MSME Compliance Assistant',
    eventOrContext: 'VITISH 2026 · Smart India Hackathon Internal',
    ownershipLabel: 'Flagship Hackathon Architecture',
    description:
      'An AI-powered compliance assistant designed to guide Indian MSMEs field by field through complex statutory filings across Labour Laws, Taxation, Environment, and MCA regulations.',
    problemSolved:
      'Indian MSMEs struggle with fragmented regulatory portals, dense statutory terminology, and frequent filing errors—often leading to penalties or missed compliance deadlines.',
    contributions: [
      'Designed a conversational, field-by-field compliance guidance workflow inside a Chrome Manifest V3 Side Panel extension.',
      'Built a Hybrid GraphRAG pipeline combining regulatory knowledge graphs with PgVector (all-MiniLM-L6-v2 embeddings, cosine similarity) for verified legal citations and minimal hallucination.',
      'Engineered an async FastAPI backend using Pydantic v2, SQLAlchemy 2.0, and asyncpg with dual-LLM routing: LLaMA 3.3 70B for compliance reasoning and LLaMA 3.1 8B for low-latency intent detection.',
      'Architected for portal resilience and data privacy with MutationObserver DOM adapters, encrypted local storage, and zero-retention API policies.',
    ],
    stack: [
      'Python',
      'FastAPI',
      'PostgreSQL',
      'PgVector',
      'Groq (LLaMA 3.3 70B / 3.1 8B)',
      'Chrome Extension MV3',
      'SQLAlchemy 2.0',
    ],
    visualType: 'nirmansetu',
    featured: true,
  },
  {
    id: 'floatchat',
    title: 'FloatChat',
    tagline: 'AI-Powered Ocean Data Discovery & Visualization',
    eventOrContext: 'Smart India Hackathon 2025 Internal · Team Tek-Tonics',
    ownershipLabel: 'Team Hackathon Build',
    description:
      'An AI chatbot and visual analytics workspace enabling researchers and students to explore multi-dimensional ARGO oceanographic datasets through natural-language queries.',
    problemSolved:
      'ARGO ocean float datasets are stored in specialized NetCDF scientific formats that require domain scripting to parse, creating a steep barrier for rapid exploratory analysis.',
    contributions: [
      'Built an NLP-driven query layer translating plain-language oceanographic questions into structured NetCDF dataset filters.',
      'Developed interactive time-series line charts and geospatial ocean maps with dynamic filtering across region, time, temperature, and salinity.',
      'Implemented automated data validation and quality-control checks to preserve scientific accuracy before rendering outputs.',
    ],
    stack: [
      'Python',
      'NLP',
      'React',
      'Node.js',
      'NetCDF',
      'Data Visualization',
    ],
    visualType: 'floatchat',
    featured: true,
  },
  {
    id: 'ecoaudit',
    title: 'EcoAudit',
    tagline: 'Community Waste Logger with GPS Verification',
    eventOrContext: 'Full-Stack Web Application · Open Source',
    ownershipLabel: 'Original Personal Project',
    description:
      'A community waste reporting platform that captures GPS-verified submissions via the Browser Geolocation API, persists logs in Firebase Firestore, and visualizes live metrics on an interactive map.',
    problemSolved:
      'Community cleanup drives often lack verifiable location-stamped waste records and real-time breakdowns by waste stream (Plastic, Organic, E-Waste) to coordinate local action.',
    contributions: [
      'Implemented GPS-verified waste submission flows using the Browser Geolocation API with client-side validation and toast feedback.',
      'Integrated Firebase Firestore to store timestamped waste logs and power live aggregated statistics across Plastic, Organic, and E-Waste categories.',
      'Built an interactive React Leaflet map centered on India displaying verified community log markers alongside loading, empty, and error states.',
    ],
    stack: [
      'React 19',
      'Vite',
      'JavaScript',
      'Tailwind CSS v4',
      'Firebase Firestore',
      'React Leaflet',
    ],
    githubUrl: 'https://github.com/sashankpandey9/ecoaudit',
    liveUrl: 'https://ecoaudit-blush.vercel.app/',
    visualType: 'ecoaudit',
    featured: true,
  },
  {
    id: 'eqwell',
    title: 'EqWell (MoodMate)',
    tagline: 'AI-Based Student Wellbeing Platform',
    eventOrContext: 'SolvaThon · Collaborative Team Build',
    ownershipLabel: 'Collaborative Project',
    isCollaborativeFork: true,
    forkSourceLabel: 'Forked from gorantlasadwik/EqWell',
    description:
      'A privacy-first student wellbeing platform combining daily mood tracking, multi-signal stress analytics, role-based dashboards, and AI-assisted counselling workflows.',
    problemSolved:
      'Students often face academic stress without timely, stigma-free early support, while campus counsellors and wardens lack unified, consent-first risk visibility.',
    contributions: [
      'Contributed to designing the privacy-first architecture for daily mood tracking, stress analytics, and real-time wellbeing monitoring workflows.',
      'Collaborated across role-based interfaces supporting student, parent, counsellor, warden, developer, and proctor journeys.',
      'Integrated consent-first Chrome MV3 extension signals, optional Google Fit activity/sleep context, and Hugging Face + Groq inference pipelines.',
    ],
    stack: [
      'Python',
      'Flask',
      'FastAPI',
      'Hugging Face',
      'Groq',
      'Chrome Extension MV3',
      'JavaScript',
    ],
    githubUrl: 'https://github.com/sashankpandey9/EqWell',
    liveUrl: 'https://eq-well.vercel.app/',
    visualType: 'eqwell',
    featured: true,
  },
];
