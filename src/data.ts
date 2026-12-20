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
    label: "Software engineering",
    title: "Software Engineering & Full-Stack Development",
    description: "Designing and building complete software applications, from interface to backend.",
    signal: "DESIGN → BUILD → SHIP",
    popupLabel: "APPLICATIONS / 01",
    note: "From interface design and API development to system design and software architecture, this is the engineering toolkit behind complete applications.",
    clusters: [
      { label: "Frontend + UI/UX", skills: ["React", "TypeScript", "JavaScript", "HTML / CSS", "Figma · UI design"] },
      { label: "Backend + APIs", skills: ["Java", "Spring Boot", "Python", "Node.js", "Express", "Flask", "REST APIs"] },
      { label: "Architecture + engineering", skills: ["System design", "Software architecture", "OOAD", "SDLC", "Software configuration management", "Git", "Software testing"] },
    ],
  },
  {
    label: "Data, machine learning + AI",
    title: "Data Analytics, Machine Learning & AI",
    description: "Turning data into analysis, models, and AI-enabled workflows.",
    signal: "DATA → MODELS → AI",
    popupLabel: "INTELLIGENCE / 02",
    note: "This area brings together analytics, machine learning, retrieval-augmented generation, and AI workflow automation, including production MLOps work with Dataiku.",
    clusters: [
      { label: "Analytics + big data", skills: ["Data analytics", "Big data analytics", "Exploratory data analysis", "Python", "Pandas", "NumPy", "Excel", "Power BI", "Tableau"] },
      { label: "Machine learning + GenAI", skills: ["scikit-learn", "XGBoost", "SHAP", "TF-IDF", "RAG", "Gemini", "Groq / Llama", "Azure AI"] },
      { label: "AI workflows + MLOps", skills: ["n8n", "AI workflows", "AI automation", "Dataiku MLOps", "Streamlit", "Plotly"] },
    ],
  },
  {
    label: "Computer science + systems",
    title: "Computer Science & Systems Foundations",
    description: "Core ideas behind software, operating systems, networks, and data systems.",
    signal: "FOUNDATIONS / SYSTEMS",
    popupLabel: "CORE CONCEPTS / 03",
    note: "These foundations support the way I approach application design, data handling, system behavior, and technical problem solving.",
    clusters: [
      { label: "Computer science", skills: ["Data structures & algorithms", "OOP", "Problem solving"] },
      { label: "Systems + security", skills: ["Operating systems", "Computer networks", "IT security"] },
      { label: "Database systems", skills: ["DBMS", "SQL", "MySQL", "PostgreSQL", "MongoDB", "Redis"] },
    ],
  },
  {
    label: "SRE, DevOps + cloud",
    title: "SRE, DevOps & Cloud Platforms",
    description: "Supporting production releases and helping keep platforms dependable.",
    signal: "IFMHUB / PRODUCTION",
    popupLabel: "RELIABILITY / 04",
    note: "Production work includes IFMHub releases and monitoring, platform and infrastructure health checks, outage troubleshooting, operational automation, and proofs of concept.",
    clusters: [
      { label: "Production reliability", skills: ["Release support", "Post-release monitoring", "Platform health", "Outage troubleshooting"] },
      { label: "Cloud + infrastructure", skills: ["AWS", "Azure", "Terraform · IaC", "Docker", "Kubernetes"] },
      { label: "Delivery + monitoring", skills: ["CI / CD", "GitHub Actions", "Datadog", "Automation", "Proofs of concept"] },
    ],
  },
  {
    label: "Consulting, product + management",
    title: "Technology Consulting, Product & Project Management",
    description: "Connecting technical work with business needs, people, and delivery plans.",
    signal: "BUSINESS × DELIVERY",
    popupLabel: "GROWING FOCUS / 05",
    note: "I’m building toward technology consulting and product management, with a focus on clear requirements, practical planning, data-informed decisions, and productive cross-team collaboration.",
    clusters: [
      { label: "Project delivery", skills: ["Software project management", "Requirements framing", "Planning"] },
      { label: "Consulting + product", skills: ["Technology consulting", "Product thinking", "Data-informed decisions"] },
      { label: "Collaboration", skills: ["Cross-team planning", "Communication", "Collaboration"] },
    ],
  },
];

export const certificates = [
  { title: "Data Analytics Job Simulation", issuer: "Deloitte · Forage · Virtual experience", date: "28 Apr 2025", mark: "D", file: "certificates/deloitte-data-analytics.pdf" },
  { title: "Exploratory Data Analysis", issuer: "Infosys Springboard · Course completion", date: "09 Oct 2024", mark: "IX", file: "certificates/infosys-certificate.pdf" },
  { title: "Azure AI Fundamentals · AI-900", issuer: "Microsoft Certified", date: "24 Jul 2024", mark: "AI", file: "certificates/azure-ai-certificate.pdf" },
  { title: "Java Programming for Complete Beginners", issuer: "Udemy · in28Minutes Official · 33.5 hours", date: "27 Mar 2023", mark: "J", file: "certificates/java-certificate.pdf" },
];

