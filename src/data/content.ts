/**
 * Centralized portfolio content configuration.
 * Update project details, links and copy here — components read from this file.
 */

export const profile = {
  name: "Ningaraja G M",
  logo: "NINGARAJA G M",
  roles: ["PYTHON DEVELOPER", "BACKEND DEVELOPMENT", "AI / MACHINE LEARNING"],
  tagline:
    "Information Science and Engineering graduate with hands-on experience in Python development, backend engineering, and AI/ML application development.",
  email: "nn0856817@gmail.com",
  phone: "+91 8197595877",
  phoneHref: "+918197595877",
  location: "Harihar, India",
} as const;

export const socials = {
  github: "https://github.com/Ningaraj2004",
  linkedin: "https://www.linkedin.com/in/ningaraja-g-m/",
} as const;

export const resumeFile = "/Ningaraja_GM_Resume.pdf";

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
] as const;

export const aboutText = [
  "I am an Information Science and Engineering graduate from S.T.J. Institute of Technology with hands-on experience in Python development, backend engineering, and AI/ML application development through my internship and independent projects.",
  "My work spans building REST APIs with FastAPI and Django, engineering predictive models with Scikit-learn, TensorFlow and Keras, and shipping full-stack products end to end — from SQLAlchemy data layers to React frontends.",
  "Beyond traditional machine learning, I have developed foundational knowledge of NLP, Generative AI, LLMs, and Transformer architectures, with hands-on exposure to Hugging Face Transformers, prompt engineering, and LLM APIs.",
  "I learn by building: every project below was designed, engineered, tested and shipped independently — from a 7-page ML dashboard to a full-stack event management platform.",
] as const;

export const skillCategories = [
  {
    title: "Programming Languages",
    skills: ["Python", "C", "C++"],
  },
  {
    title: "Web & Backend Development",
    skills: ["Django", "FastAPI", "REST APIs", "React", "TypeScript"],
  },
  {
    title: "Databases",
    skills: ["SQL", "MySQL", "SQLite", "SQLAlchemy"],
  },
  {
    title: "Machine Learning & Deep Learning",
    skills: [
      "Scikit-learn",
      "TensorFlow",
      "Keras",
      "PyTorch",
      "Pandas",
      "NumPy",
      "Matplotlib",
    ],
  },
  {
    title: "NLP & Generative AI",
    skills: [
      "NLP",
      "LLM Fundamentals",
      "Transformer Architecture",
      "BERT",
      "GPT",
      "T5",
      "Prompt Engineering",
      "Fine-tuning",
      "RAG",
    ],
  },
  {
    title: "Tools & Libraries",
    skills: [
      "Hugging Face Transformers",
      "Google Colab",
      "Jupyter Notebook",
      "VS Code",
      "Git",
      "GitHub",
      "Streamlit",
      "Swagger UI",
    ],
  },
] as const;

export const experience = {
  role: "Machine Learning & Generative AI Intern",
  company: "Contriver",
  period: "January 2026 – May 2026",
  responsibilities: [
    "Developed machine learning solutions using Python and Scikit-learn, applying data preprocessing, feature engineering, and predictive modeling.",
    "Built a Customer Journey Mapping Simulator and contributed to a full-stack Event Management Platform using FastAPI, SQLAlchemy, and React.",
    "Gained foundational knowledge of Generative AI, LLMs, Transformer architectures, and prompt engineering, with exposure to Hugging Face Transformers and LLM APIs.",
  ],
} as const;

export type Project = {
  number: string;
  title: string;
  shortDescription: string;
  description: string;
  technologies: string[];
  achievements: string[];
  github: string;
  demo?: string;
  theme: "dark" | "light";
  mockup: "bitcoin" | "eventflow" | "journey";
};

export const projects: Project[] = [
  {
    number: "01",
    title: "Bitcoin Price Prediction System",
    shortDescription:
      "A machine learning and deep learning-based Bitcoin price prediction application featuring time-series feature engineering, forecasting models, and an interactive dashboard.",
    description:
      "A machine learning and deep learning-based Bitcoin price prediction application featuring time-series feature engineering, forecasting models, and an interactive dashboard.",
    technologies: ["Python", "Scikit-learn", "TensorFlow/Keras", "Streamlit"],
    achievements: [
      "Processed 4,421 Bitcoin records and engineered 22 time-series features using SMA, EMA, RSI, and MACD indicators.",
      "Implemented and evaluated seven ML/DL models, including Random Forest, XGBoost, and LSTM.",
      "Developed a seven-page Streamlit dashboard with interactive forecasting and market analysis.",
      "Implemented 73 automated tests across the application.",
    ],
    github: "https://github.com/Ningaraj2004/Bitcoin-Price-Prediction-System",
    demo: "https://bitcoin-price-prediction-system.streamlit.app/",
    theme: "dark",
    mockup: "bitcoin",
  },
  {
    number: "02",
    title: "EventFlow — Event Management Platform",
    shortDescription:
      "A full-stack event management platform featuring event discovery, bookings, authentication, ticketing, and feedback management.",
    description:
      "A full-stack event management platform featuring event discovery, bookings, authentication, ticketing, and feedback management.",
    technologies: ["Python", "FastAPI", "SQLAlchemy", "React", "TypeScript"],
    achievements: [
      "Developed event discovery and category-based search.",
      "Implemented organizer dashboards for event and attendee management.",
      "Engineered 20 REST API endpoints for authentication, event CRUD operations, bookings, and database management.",
      "Implemented authentication using JWT.",
      "Created QR-coded downloadable tickets with status tracking.",
      "Implemented booking and feedback management.",
    ],
    github: "https://github.com/Ningaraj2004/Event-Management-Platform",
    theme: "light",
    mockup: "eventflow",
  },
  {
    number: "03",
    title: "Customer Journey Mapping Simulator",
    shortDescription:
      "An interactive machine learning dashboard for customer behavior analysis, segmentation, and purchase prediction.",
    description:
      "An interactive machine learning dashboard for customer behavior analysis, segmentation, and purchase prediction.",
    technologies: ["Python", "Pandas", "Scikit-learn", "Streamlit", "Plotly"],
    achievements: [
      "Analyzed 10,000 Kaggle Amazon customer records.",
      "Applied K-Means clustering to identify three customer segments.",
      "Implemented Logistic Regression for purchase prediction.",
      "Used Random Forest for behavioral analysis.",
      "Achieved 68% accuracy on a 20% test split.",
      "Evaluated performance using precision, recall, F1-score, confusion matrix, and ROC-AUC.",
      "Developed an interactive dashboard with seven adjustable controls and Plotly visualizations.",
    ],
    github:
      "https://github.com/Ningaraj2004/Customer-journey-mapping-simulator-",
    demo: "https://customer-journey-mapping-simulator.netlify.app/",
    theme: "dark",
    mockup: "journey",
  },
];

export const education = {
  institution: "S.T.J. Institute of Technology, Ranebennur",
  degree: "B.E. in Information Science and Engineering",
  period: "2022 – 2026",
  cgpa: "7.68/10",
} as const;

export const certification = {
  title: "Learn to Code in Python 3: Programming Beginner to Advanced",
  platform: "Udemy",
} as const;
