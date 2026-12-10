export interface Role {
  title: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
}

export const experience: Role[] = [
  {
    title: "Python Full Stack Developer",
    company: "GEOSYS IT SOLUTIONS",
    location: "Trivandrum",
    period: "Feb 2026 – Present",
    bullets: [
      "Own 8 projects at GEOSYS end to end \u2014 both new builds from scratch and existing projects (Payroll, CRM, Inventory, Billing, Attendance, Workforce Management domains) \u2014 handling client requirements, architecture, development, deployment and production support, using Python, Django, DRF and React, in an Agile team.",
      "Handle live production debugging and issue resolution: analyze server and application logs, reproduce and fix production bugs, and maintain stability and reliability.",      "Mentor junior developers through code reviews, technical guidance, task breakdowns and debugging help.",
      "Design and build RESTful APIs with JWT authentication, RBAC and permission-based access, enabling secure integration with React frontends and third-party services.",
      "Integrate Razorpay and Easebuzz payment gateways: payment initiation, verification and transaction status handling.",
      "Optimize database and API performance across multiple RDBMS by eliminating N+1 queries (select_related, prefetch_related), adding indexes and tuning queries.",
      "Administer Linux/Ubuntu production servers and NGINX-served backend services; manage deployments and releases through GitHub Actions CI/CD.",
      "Monitor production applications, analyze server and backend logs, and troubleshoot live frontend and backend issues to maintain stability and reliability.",
      "Use AI coding agents (Claude, Google Antigravity, OpenCode) to accelerate development, debugging and refactoring, reviewing and testing all generated code before release.",
    ],
  },
  {
    title: "Freelance Full Stack Developer",
    company: "Remote, collaborating with HybriXSolutions",
    location: "Remote",
    period: "Mar 2025 – Jan 2026",
    bullets: [
      "Architected and delivered custom end-to-end full-stack applications for clients using Python, Django, DRF, FastAPI and React, with a focus on modular design, security and responsive UI.",
      "Engineered microservices with FastAPI, deployed on GCP Cloud Run and AWS ECS.",
      "Integrated the Google Gemini API and LangChain to build RAG-based document processing features.",
      "Owned the full project lifecycle: requirements analysis, architecture, client communication, development, testing, debugging and production deployment.",
    ],
  },
  {
    title: "Full Stack Developer Intern",
    company: "Febno Technologies",
    location: "Calicut",
    period: "Sep 2024 – Mar 2025",
    bullets: [
      "Developed and deployed web applications using Python, DRF, React and PostgreSQL, building REST APIs and real-time features with Django Channels and WebSockets.",
      "Integrated the Razorpay payment gateway into application workflows.",
      "Completed structured technical training with assessments and practical coding evaluations, receiving regular code reviews and mentorship from senior developers.",
    ],
  },
];
