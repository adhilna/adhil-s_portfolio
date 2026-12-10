export const profile = {
  name: "Adhil NA",
  title: "Python Full Stack Developer",
  tagline: "Django · FastAPI · React · REST APIs · AWS · DevOps",
  location: "Pattambi, Kerala, India",
  locationNote: "Currently working in Trivandrum",
  email: "adhilchy11@gmail.com",
  phone: "+91 9539672487",
  portfolioUrl: "https://adhil-s-portfolio.vercel.app",
  linkedinUrl: "https://linkedin.com/in/adhil-na-a83154339",
  githubUrl: "https://github.com/adhilna",
  resumeUrl: "/Adhil_NA_Resume.pdf",
  headline: "I build and ship production-grade SaaS products, from API to deployment.",
  subline:
    "Python Full Stack Developer working with Django, FastAPI and React. I own projects end to end, mentor junior developers, and keep production running.",
  summary:
    "Python Full Stack Developer with 2+ years of combined hands-on experience across an internship, freelance projects and full-time employment. Currently building multi-tenant SaaS products at GEOSYS IT Solutions (Payroll, CRM, Inventory, Billing, Attendance and Workforce Management domains) with Django, Django REST Framework and React — 8 projects in total there, both end-to-end (from scratch) and existing projects, handling client requirements, development, deployment and live production debugging. I mentor junior developers. Experienced in payment gateway integration (Razorpay, Easebuzz), secure API development (JWT, RBAC), multi-database design and optimization (RDBMS, Redis, vector databases), and AWS/GCP deployments with NGINX and GitHub Actions CI/CD. I handle Linux production servers, log analysis and live production issue resolution. I use AI coding agents (Claude, Google Antigravity, OpenCode) to accelerate development, reviewing and testing all generated code before release.",  dayToDay: [
    { title: "Own end to end", text: "Requirements and architecture through development, deployment and production support for multi-tenant SaaS." },
    { title: "Secure APIs", text: "RESTful APIs with JWT authentication, RBAC and permission-based access for React frontends and third parties." },
    { title: "Payments", text: "Razorpay and Easebuzz integration — initiation, verification and transaction status handling." },
    { title: "Performance", text: "Eliminating N+1 queries with select_related / prefetch_related, indexes and query tuning across RDBMS." },
    { title: "Production & servers", text: "Linux/Ubuntu servers, NGINX services, GitHub Actions CI/CD, log analysis and live issue resolution." },
    { title: "Mentoring", text: "Code reviews, technical guidance, task breakdowns and debugging help for junior developers." },
  ],
} as const;

export interface Stat { value: number | null; suffix: string; label: string; detail: string }
export const stats: Stat[] = [
  { value: 2, suffix: "+", label: "Years of experience", detail: "Internship, freelance and full-time combined" },
  { value: 8, suffix: "", label: "Projects at GEOSYS", detail: "End-to-end builds and existing projects · client requirements · live debugging" },
  { value: 6, suffix: "", label: "SaaS product domains", detail: "Payroll · CRM · Inventory · Billing · Attendance · Workforce" },  { value: 2, suffix: "", label: "Payment gateways integrated", detail: "Razorpay and Easebuzz" },
  { value: 2000, suffix: "+", label: "Concurrent users supported", detail: "IUML event registration platform" },
  { value: null, suffix: "", label: "AWS and GCP deployments", detail: "EC2, RDS, S3, ECS, Cloud Run, Cloud SQL" },
];

export const marqueeItems = [
  "Python", "Django", "Django REST Framework", "FastAPI", "React", "TypeScript",
  "PostgreSQL", "Redis", "Celery", "Razorpay", "AWS", "GCP", "NGINX", "GitHub Actions", "LangChain", "pgvector",
];
