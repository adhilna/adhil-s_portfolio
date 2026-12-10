export interface SkillGroup {
  title: string;
  icon: string; // key resolved in SkillsSection against lucide icons
  items: string[];
  span?: boolean;
}

export const skillGroups: SkillGroup[] = [
  { title: "Backend", icon: "server", items: ["Python", "Django", "Django REST Framework", "FastAPI", "Django Channels (WebSockets)", "Celery", "REST API Development", "GraphQL"] },
  { title: "Frontend", icon: "layout", items: ["React.js", "TypeScript", "JavaScript (ES6+)", "Vite", "Shadcn UI", "Tailwind CSS", "Framer Motion", "HTML5", "CSS3", "Responsive UI"] },
  { title: "Databases", icon: "database", items: ["RDBMS (PostgreSQL, MySQL, SQLite)", "Vector DB (pgvector)", "Redis", "Django ORM", "Database Design", "Query Optimization", "Indexing"] },
  { title: "Payments & integrations", icon: "creditCard", items: ["Razorpay", "Easebuzz", "Third-Party API Integration"] },
  { title: "Cloud & DevOps", icon: "cloud", span: true, items: ["AWS (EC2, S3, RDS, Route 53, ECS)", "GCP (Cloud Run, Cloud SQL)", "GitHub Actions CI/CD", "NGINX", "Apache", "Linux (Ubuntu)", "Server Administration", "Production Debugging", "Git", "GitHub"] },
  { title: "Security", icon: "shield", items: ["JWT Authentication", "RBAC", "Authentication and Authorization", "API Permissions", "Input Validation", "Secure API Development"] },
  { title: "AI & LLM", icon: "brain", items: ["Google Gemini API", "LangChain", "RAG", "Vector Search"] },
  { title: "AI-assisted development", icon: "sparkles", items: ["Claude", "Google Antigravity", "OpenCode"] },
  { title: "Languages", icon: "languages", span: true, items: ["Malayalam (Native)", "English (Professional)", "Hindi (Professional)"] },
];

export const education = [
  {
    title: "Bachelor of Computer Applications (BCA)",
    org: "Spurthy College of Management and Science, Bangalore University",
    period: "July 2021 – Sept 2024",
  },
  {
    title: "Pre-University Course (PUC) in Computer Science",
    org: "Kerala State Board",
    period: "",
  },
];

export const certifications = [
  {
    title: "Keltron Certification in Artificial Intelligence",
    detail: "6-month add-on during UG — Python, Data Analysis, ML Fundamentals",
  },
  {
    title: "Full Stack Development Internship Certification",
    detail: "Febno Technologies, Sep 2024 – Mar 2025",
  },
];
