export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  stack: string[];
  highlights: string[];
  /** TODO: set when the live demo is back online. Button renders only when set. */
  liveUrl?: string;
  /** TODO: exact repo URL for SentinelDocs / IUML (none existed in old code). */
  githubUrl: string;
  /** Cover screenshot. Omit to fall back to the SVG architecture diagram (SentinelDocs has no screenshot yet — TODO). */
  coverImage?: string;
  accent: string;
  architecture: { label: string; sub: string }[];
  caseStudy: { problem: string; architecture: string; role: string; challenges: string; tech: string };
}

export const projects: Project[] = [
  {
    slug: "sentineldocs",
    title: "SentinelDocs",
    subtitle: "AI Document Intelligence",
    stack: ["FastAPI", "Django REST Framework", "React", "LangChain", "Gemini API", "PostgreSQL (pgvector)", "GCP"],
    highlights: [
      "Microservices-based RAG pipeline with FastAPI and LangChain, using Google Gemini for document question answering.",
      "Vector search and embedding storage in PostgreSQL with pgvector.",
      "Deployed on Google Cloud Run with Cloud SQL.",
    ],
    // liveUrl intentionally unset — demo is offline (see brief). TODO: add when back online.
    githubUrl: "https://github.com/adhilna", // TODO: exact SentinelDocs repo URL
    accent: "from-violet-500/30 to-cyan-500/20",
    architecture: [
      { label: "React UI", sub: "Document Q&A" },
      { label: "FastAPI", sub: "Microservices · RAG" },
      { label: "LangChain + Gemini", sub: "Embeddings & answers" },
      { label: "PostgreSQL pgvector", sub: "Vector search" },
      { label: "GCP Cloud Run", sub: "Cloud SQL" },
    ],
    caseStudy: {
      problem: "TODO: problem statement not provided in CV/brief — to be filled by Adhil.",
      architecture: "Microservices-based RAG pipeline: FastAPI services with LangChain orchestrate document ingestion and retrieval; embeddings and vector search live in PostgreSQL with the pgvector extension; Google Gemini answers questions over retrieved context. Services deploy on GCP Cloud Run backed by Cloud SQL.",
      role: "TODO: exact role breakdown not provided — architected and built the pipeline end to end (inferred from CV wording; confirm before publishing).",
      challenges: "TODO: key challenges not provided. Known from CV: combining FastAPI microservices with pgvector-backed retrieval on Cloud Run / Cloud SQL.",
      tech: "FastAPI, Django REST Framework, React, LangChain, Gemini API, PostgreSQL (pgvector), GCP Cloud Run, Cloud SQL",
    },
  },
  {
    slug: "skillconnect",
    title: "SkillConnect",
    subtitle: "Freelancing Marketplace",
    stack: ["Django", "DRF", "React", "Redis", "Celery", "WebSockets", "Razorpay", "AWS"],
    highlights: [
      "Full-stack marketplace with JWT authentication, RBAC and real-time chat via Django Channels and Redis.",
      "Razorpay integration for secure escrow-based transactions.",
      "Deployed on AWS (EC2, RDS for PostgreSQL, S3) with Celery for background tasks.",
    ],
    githubUrl: "https://github.com/adhilna/skillconnect",
    coverImage: "/projects/skillconnect.webp",
    accent: "from-cyan-500/30 to-emerald-500/20",
    architecture: [
      { label: "React Frontend", sub: "JWT auth · RBAC" },
      { label: "Django + DRF", sub: "REST APIs" },
      { label: "Channels + Redis", sub: "Real-time chat" },
      { label: "Celery", sub: "Background tasks" },
      { label: "AWS EC2 · RDS · S3", sub: "Razorpay escrow" },
    ],
    caseStudy: {
      problem: "TODO: problem statement not provided in CV/brief — to be filled by Adhil.",
      architecture: "Django/DRF API layer with JWT authentication and RBAC serves the React frontend. Django Channels over Redis powers real-time chat, Celery handles background work, and Razorpay secures escrow-based transactions. Deployed on AWS EC2 with RDS for PostgreSQL and S3.",
      role: "TODO: exact role breakdown not provided — developed the full-stack marketplace (confirm scope split before publishing).",
      challenges: "TODO: key challenges not provided. Known from CV: real-time chat, escrow payments and background task processing in one stack.",
      tech: "Django, Django REST Framework, React, Redis, Celery, WebSockets, Razorpay, AWS (EC2, RDS, S3)",
    },
  },
  {
    slug: "iuml",
    title: "IUML",
    subtitle: "Event Registration System",
    stack: ["Django", "PostgreSQL", "React (TypeScript)", "Vite", "Tailwind CSS", "AWS", "GitHub Actions"],
    highlights: [
      "High-traffic event registration platform serving 2,000+ concurrent users, with automated personalized poster generation.",
      "Admin dashboard with Excel export and optimized pagination for large datasets.",
      "Deployed on AWS with automated CI/CD via GitHub Actions.",
    ],
    githubUrl: "https://github.com/adhilna", // TODO: exact IUML repo URL
    coverImage: "/projects/iuml.webp",
    accent: "from-emerald-500/30 to-violet-500/20",
    architecture: [
      { label: "React + TypeScript", sub: "Vite · Tailwind CSS" },
      { label: "Django", sub: "Registration platform" },
      { label: "PostgreSQL", sub: "Optimized pagination" },
      { label: "Poster generation", sub: "Automated, personalized" },
      { label: "AWS + GitHub Actions", sub: "CI/CD deployment" },
    ],
    caseStudy: {
      problem: "TODO: problem statement not provided in CV/brief — to be filled by Adhil.",
      architecture: "Django backend on PostgreSQL serves a React (TypeScript, Vite, Tailwind) frontend. The platform handles high-traffic registration (2,000+ concurrent users), automated personalized poster generation, and an admin dashboard with Excel export and optimized pagination. Deployed on AWS with GitHub Actions CI/CD.",
      role: "TODO: exact role breakdown not provided — built the platform end to end (confirm before publishing).",
      challenges: "TODO: key challenges not provided. Known from CV: sustaining 2,000+ concurrent users and keeping large-dataset admin views responsive via pagination.",
      tech: "Django, PostgreSQL, React (TypeScript), Vite, Tailwind CSS, AWS, GitHub Actions",
    },
  },
  {
    slug: "portfolio",
    title: "AI-Integrated Interactive Portfolio",
    subtitle: "This site",
    stack: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "Gemini API"],
    highlights: [
      "Single-page app with an AI assistant for interactive project exploration, backed by a secure serverless proxy with rate limiting to protect the API key.",
    ],
    liveUrl: "https://adhil-s-portfolio.vercel.app",
    githubUrl: "https://github.com/adhilna", // TODO: exact portfolio repo URL
    coverImage: "/projects/portfolio.webp",
    accent: "from-fuchsia-500/30 to-cyan-500/20",
    architecture: [
      { label: "React SPA", sub: "This portfolio" },
      { label: "Vercel Functions", sub: "Rate-limited proxy" },
      { label: "Gemini API", sub: "Server-side key only" },
    ],
    caseStudy: {
      problem: "A portfolio recruiters can interrogate: let visitors ask questions about projects and experience instead of only reading static pages — without ever exposing the Gemini API key in the browser.",
      architecture: "React + TypeScript SPA talks to Vercel serverless functions (/api/generate, /api/refine), which hold GOOGLE_API_KEY server-side, validate input and rate-limit by IP before calling Gemini.",
      role: "Designed and built the site end to end: content model, UI redesign, serverless proxy and AI assistant context.",
      challenges: "Keeping the API key server-side, rate limiting abuse, and giving the assistant accurate, on-topic context from a single typed data source.",
      tech: "React, TypeScript, Tailwind CSS, Framer Motion, Gemini API, Vercel serverless functions",
    },
  },
];
