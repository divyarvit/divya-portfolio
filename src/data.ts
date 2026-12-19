export type ProjectCategory = "AI" | "ML" | "Full-stack";
export type ProjectVisual = "agent" | "model" | "board" | "portal";

export interface Project {
  number: string;
  name: string;
  eyebrow: string;
  category: ProjectCategory;
  summary: string;
  detail: string;
  stack: string[];
  repository: string;
  visual: ProjectVisual;
}

export const projects: Project[] = [
  {
    number: "01",
    name: "E-commerce AI Agent",
    eyebrow: "AI systems · business intelligence",
    category: "AI",
    summary: "Ask questions in plain language and explore sales and advertising data through an AI-assisted analytics workflow.",
    detail: "The application connects a Flask service, PostgreSQL data, and Gemini-powered question processing. It generates SQL, runs the query, then returns business-focused results and visualizations.",
    stack: ["Python", "Flask", "PostgreSQL", "Gemini AI"],
    repository: "https://github.com/divyarvit/ecommerce-ai-agent",
    visual: "agent",
  },
  {
    number: "02",
    name: "ChurnGuard AI",
    eyebrow: "Machine learning · explainability",
    category: "ML",
    summary: "A customer churn analysis app that pairs prediction with model comparisons and explanations of the factors behind a risk score.",
    detail: "Built around a Python and Streamlit workflow with XGBoost, scikit-learn, SHAP, and interactive charts for exploring customer risk and model behavior.",
    stack: ["Python", "XGBoost", "SHAP", "Streamlit"],
    repository: "https://github.com/divyarvit/churnguard-ai",
    visual: "model",
  },
  {
    number: "03",
    name: "TaskFlow Enterprise",
    eyebrow: "Full-stack · collaborative systems",
    category: "Full-stack",
    summary: "A project and task management platform with role-based workflows, real-time collaboration, and AI-assisted task breakdown.",
    detail: "The product connects a React and TypeScript interface to a Node.js backend, with MySQL, Redis, and Socket.io supporting the application workflow.",
    stack: ["React", "TypeScript", "Node.js", "MySQL", "Socket.io"],
    repository: "https://github.com/divyarvit/taskflow-enterprise",
    visual: "board",
  },
  {
    number: "04",
    name: "Hostel Helpline",
    eyebrow: "Full-stack · service design",
    category: "Full-stack",
    summary: "A complaint management system that helps students, administrators, and repair teams track issues through resolution.",
    detail: "The app is organized around role-based access, complaint status updates, assignment workflows, notifications, and a React, Node.js, and MySQL stack.",
    stack: ["React", "Node.js", "Express", "MySQL", "Socket.io"],
    repository: "https://github.com/divyarvit/hostel-helpline-management-system",
    visual: "portal",
  },
];

export const certificates = [
  {
    title: "Azure AI Fundamentals",
    issuer: "Microsoft · AI-900",
    file: "certificates/azure-ai-certificate.pdf",
  },
  {
    title: "Exploratory Data Analysis",
    issuer: "Infosys Springboard",
    file: "certificates/infosys-certificate.pdf",
  },
  {
    title: "Data Analytics Job Simulation",
    issuer: "Deloitte · Forage",
    file: "certificates/deloitte-data-analytics.pdf",
  },
  {
    title: "Java Programming",
    issuer: "Java certification",
    file: "certificates/java-certificate.pdf",
  },
];

