export type ProjectCategory = "AI" | "ML" | "Full-stack" | "Backend";
export type ProjectVisual = "agent" | "model" | "board" | "portal";

export interface Project {
  number: string;
  name: string;
  eyebrow: string;
  category: ProjectCategory;
  summary: string;
  detail: string;
  highlights: string[];
  stack: string[];
  repository: string;
  visual: ProjectVisual;
  featured?: boolean;
}

// Every public repository on the profile, excluding this portfolio itself.
export const projects: Project[] = [
  {
    number: "01",
    name: "MediSense Pro",
    eyebrow: "AI health · VIT capstone",
    category: "AI",
    summary: "An AI-assisted health platform bringing condition screening, health records, and a conversational guide into one experience.",
    detail: "Built as a multi-disease screening and health-management capstone, with five screening flows, health-trend views, family records, and an AI doctor chat concept.",
    highlights: ["Five disease-screening flows", "Scikit-learn models with Groq Llama and Gemini Vision integrations", "Health trends and family record workflows"],
    stack: ["Python", "scikit-learn", "Groq Llama", "Gemini Vision", "AI"],
    repository: "https://github.com/divyarvit/MediSense-Pro",
    visual: "agent",
    featured: true,
  },
  {
    number: "02",
    name: "E-commerce AI Agent",
    eyebrow: "AI systems · business intelligence",
    category: "AI",
    summary: "Ask business questions in plain language and explore sales and advertising data through an AI-assisted analytics workflow.",
    detail: "A Flask service connects Gemini-powered question processing to PostgreSQL, translates questions into SQL, and returns business-focused results and visualizations.",
    highlights: ["Works across datasets totalling about 8,779 rows", "Question-to-SQL analytics flow", "Streaming responses and interactive charts"],
    stack: ["Python", "Flask", "PostgreSQL", "Gemini", "Plotly"],
    repository: "https://github.com/divyarvit/ecommerce-ai-agent",
    visual: "agent",
    featured: true,
  },
  {
    number: "03",
    name: "ChurnGuard AI",
    eyebrow: "Machine learning · explainability",
    category: "ML",
    summary: "A customer churn analysis app pairing risk prediction with model comparisons and explanations of the factors behind a score.",
    detail: "The Streamlit workflow applies feature engineering and imbalance handling, compares candidate models, and uses SHAP to make customer risk easier to inspect.",
    highlights: ["Explores a dataset of more than 17,000 records", "Automatic model comparison and risk segments", "SHAP feature explanations"],
    stack: ["Python", "XGBoost", "scikit-learn", "SHAP", "Streamlit"],
    repository: "https://github.com/divyarvit/churnguard-ai",
    visual: "model",
  },
  {
    number: "04",
    name: "TaskFlow Enterprise",
    eyebrow: "Full-stack · collaborative systems",
    category: "Full-stack",
    summary: "A project and task platform with role-based workflows, live collaboration, analytics, and AI-assisted task breakdown.",
    detail: "The React and TypeScript client connects to a Node and Express API, with MySQL, Redis, Socket.io, and Claude-assisted planning supporting the product workflow.",
    highlights: ["Kanban boards, notifications, and audit history", "Attachments and project analytics", "AI-assisted task breakdown"],
    stack: ["React", "TypeScript", "Node.js", "MySQL", "Redis", "Socket.io"],
    repository: "https://github.com/divyarvit/taskflow-enterprise",
    visual: "board",
    featured: true,
  },
  {
    number: "05",
    name: "Hostel Helpline",
    eyebrow: "Full-stack · service design",
    category: "Full-stack",
    summary: "A complaint-management system that helps students, administrators, and repair teams move issues through resolution.",
    detail: "The service supports separate student, admin, and worker roles, with complaint assignment, status updates, live communication, and student ratings.",
    highlights: ["Three role-based experiences", "20+ API endpoints and eight database tables", "Complaint lifecycle from submission to rating"],
    stack: ["React", "Node.js", "Express", "MySQL", "Socket.io", "JWT"],
    repository: "https://github.com/divyarvit/hostel-helpline-management-system",
    visual: "portal",
  },
  {
    number: "06",
    name: "BankGuard",
    eyebrow: "Fintech · fraud analytics",
    category: "Full-stack",
    summary: "A full-stack fraud-monitoring dashboard for transaction review, alerts, and operational reporting.",
    detail: "The product combines authenticated access and a custom fraud-scoring workflow with live transaction feeds, charted activity, and report exports.",
    highlights: ["Fraud alerts and transaction review", "Role-aware access and dashboard analytics", "Exportable reports"],
    stack: ["React", "Node.js", "Express", "JWT", "Recharts"],
    repository: "https://github.com/divyarvit/BankGuard-Full-stack-Fraud-Detection-System",
    visual: "portal",
  },
  {
    number: "07",
    name: "Breast Cancer ML Prediction",
    eyebrow: "Machine learning · model evaluation",
    category: "ML",
    summary: "A model-comparison workflow for breast-cancer diagnosis using the Wisconsin diagnostic dataset.",
    detail: "The project explores preprocessing, feature selection, tuning, and stratified validation, then makes the prediction workflow available through a Streamlit interface.",
    highlights: ["Compares nine base models and two ensembles", "Feature selection and hyperparameter tuning", "Streamlit prediction interface"],
    stack: ["Python", "scikit-learn", "Pandas", "Streamlit", "GridSearchCV"],
    repository: "https://github.com/divyarvit/breast-cancer-ml-prediction",
    visual: "model",
  },
  {
    number: "08",
    name: "Samsung Review Sentiment",
    eyebrow: "NLP · product reviews",
    category: "ML",
    summary: "A sentiment-classification project that turns Flipkart Samsung phone reviews into positive or negative labels.",
    detail: "The workflow cleans review text, creates TF-IDF features, compares several classifiers, and exposes the prediction flow through Flask.",
    highlights: ["Compares four classification approaches", "TF-IDF text features", "Flask interface for review prediction"],
    stack: ["Python", "scikit-learn", "TF-IDF", "Pandas", "Flask"],
    repository: "https://github.com/divyarvit/Sentiment-Analysis-on-Product-Reviews-Flipkart",
    visual: "model",
  },
  {
    number: "09",
    name: "Internship Task Manager",
    eyebrow: "Full-stack · authentication",
    category: "Full-stack",
    summary: "A two-part task application with account flows and a protected dashboard for managing work.",
    detail: "The repository pairs a React client with an Express API, MongoDB models, and JWT-based route protection for users and tasks.",
    highlights: ["Login and registration flows", "JWT-protected task routes", "Separate frontend and backend apps"],
    stack: ["React", "Express", "MongoDB", "Mongoose", "JWT"],
    repository: "https://github.com/divyarvit/internship-task",
    visual: "board",
  },
  {
    number: "10",
    name: "JPMorgan Midas Core",
    eyebrow: "Forage simulation · transaction systems",
    category: "Backend",
    summary: "A Java and Spring Boot starter project for JPMorgan Chase’s Advanced Software Engineering Forage program.",
    detail: "The repository explores a transaction-core domain with user and transaction records, balance concepts, and a structured Java service foundation.",
    highlights: ["Java 17 and Spring Boot 3", "Transaction and balance domain types", "Completed as a Forage software-engineering simulation"],
    stack: ["Java", "Spring Boot", "Maven"],
    repository: "https://github.com/divyarvit/forage-midas",
    visual: "portal",
  },
  {
    number: "11",
    name: "Flask Notes CRUD",
    eyebrow: "Backend · fundamentals",
    category: "Backend",
    summary: "A compact notes app demonstrating the create, read, update, and delete cycle in Flask.",
    detail: "A small Python web application backed by SQLite, focused on the fundamentals of routing, persistence, and editing records.",
    highlights: ["Create, view, edit, and delete notes", "Flask routes with SQLite persistence", "A focused backend fundamentals build"],
    stack: ["Python", "Flask", "SQLite"],
    repository: "https://github.com/divyarvit/crud-flask",
    visual: "portal",
  },
];

export const skillGroups = [
  {
    label: "Software development",
    title: "Software development",
    description: "Interfaces, APIs, and the engineering behind a complete product.",
    clusters: [
      { label: "Frontend", skills: ["React", "TypeScript", "JavaScript", "HTML / CSS"] },
      { label: "Backend", skills: ["Python", "Node.js", "Express", "Flask", "REST APIs"] },
      { label: "Engineering", skills: ["Java", "Git", "Testing", "Application design"] },
    ],
  },
  {
    label: "Data & AI",
    title: "Data & AI",
    description: "Building with data and learning to bring AI into useful experiences.",
    clusters: [
      { label: "Machine learning", skills: ["scikit-learn", "XGBoost", "SHAP", "TF-IDF"] },
      { label: "Data & apps", skills: ["Pandas", "NumPy", "Streamlit", "Plotly"] },
      { label: "Generative AI", skills: ["Gemini", "Groq / Llama", "Azure AI"] },
    ],
  },
  {
    label: "Computer science",
    title: "Computer science",
    description: "Core concepts and data foundations used across my software projects.",
    clusters: [
      { label: "Foundations", skills: ["Data structures & algorithms", "OOP", "Problem solving"] },
      { label: "Databases & systems", skills: ["DBMS", "SQL", "MySQL", "PostgreSQL", "MongoDB", "Redis"] },
    ],
  },
  {
    label: "DevOps & SRE",
    title: "DevOps & SRE",
    description: "Exploring reliable delivery, automation, and the systems behind software.",
    clusters: [
      { label: "Tools", skills: ["Docker", "GitHub Actions", "Git", "CI / CD"] },
      { label: "Areas of focus", skills: ["Reliability", "Automation", "Observability", "Service operations"] },
    ],
  },
  {
    label: "Consulting & management",
    title: "Consulting & management",
    description: "Growing the skills to connect technical choices with user and business needs.",
    clusters: [
      { label: "Exploring", skills: ["Technology consulting", "Product management", "Requirements framing"] },
      { label: "Ways of working", skills: ["Data-informed decisions", "Communication", "Collaboration"] },
    ],
  },
];

export const certificates = [
  { title: "Data Analytics Job Simulation", issuer: "Deloitte · Forage · Virtual experience", date: "28 Apr 2025", mark: "D", file: "certificates/deloitte-data-analytics.pdf" },
  { title: "Exploratory Data Analysis", issuer: "Infosys Springboard · Course completion", date: "09 Oct 2024", mark: "IX", file: "certificates/infosys-certificate.pdf" },
  { title: "Azure AI Fundamentals · AI-900", issuer: "Microsoft Certified", date: "24 Jul 2024", mark: "AI", file: "certificates/azure-ai-certificate.pdf" },
  { title: "Java Programming for Complete Beginners", issuer: "Udemy · in28Minutes Official · 33.5 hours", date: "27 Mar 2023", mark: "J", file: "certificates/java-certificate.pdf" },
];

