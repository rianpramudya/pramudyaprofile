// src/content/skills.ts
import type { Skill, Experience } from "@/types";

// A level of 0 marks a CV skill that has not been rated. Existing ratings are retained.
export const skills: Skill[] = [
  {
    "name": "Laravel",
    "icon": "devicon-laravel-plain colored",
    "level": 95,
    "category": "backend"
  },
  {
    "name": "PHP",
    "icon": "devicon-php-plain colored",
    "level": 90,
    "category": "backend"
  },
  {
    "name": "Go",
    "icon": "devicon-go-plain colored",
    "level": 75,
    "category": "backend"
  },
  {
    "name": "Python",
    "icon": "devicon-python-plain colored",
    "level": 90,
    "category": "backend"
  },
  {
    "name": "MySQL",
    "icon": "devicon-mysql-plain colored",
    "level": 88,
    "category": "backend"
  },
  {
    "name": "REST API",
    "icon": "devicon-fastapi-plain colored",
    "level": 92,
    "category": "backend"
  },
  {
    "name": "FastAPI",
    "icon": "devicon-fastapi-plain colored",
    "level": 80,
    "category": "backend"
  },
  {
    "name": "PostgreSQL",
    "icon": "devicon-postgresql-plain colored",
    "level": 78,
    "category": "backend"
  },
  {
    "name": "SQL",
    "icon": "devicon-azuresqldatabase-plain colored",
    "level": 0,
    "category": "backend"
  },
  {
    "name": "SQLite",
    "icon": "devicon-sqlite-plain colored",
    "level": 0,
    "category": "backend"
  },
  {
    "name": "SQLAlchemy",
    "icon": "devicon-sqlalchemy-plain",
    "level": 0,
    "category": "backend"
  },
  {
    "name": "Tailwind CSS",
    "icon": "devicon-tailwindcss-plain colored",
    "level": 95,
    "category": "frontend"
  },
  {
    "name": "HTML5 & CSS3",
    "icon": "devicon-html5-plain colored",
    "level": 95,
    "category": "frontend"
  },
  {
    "name": "JavaScript",
    "icon": "devicon-javascript-plain colored",
    "level": 92,
    "category": "frontend"
  },
  {
    "name": "SvelteKit",
    "icon": "devicon-svelte-plain colored",
    "level": 75,
    "category": "frontend"
  },
  {
    "name": "Three.js",
    "icon": "devicon-threejs-original",
    "level": 70,
    "category": "frontend"
  },
  {
    "name": "Streamlit",
    "icon": "devicon-python-plain colored",
    "level": 80,
    "category": "frontend"
  },
  {
    "name": "Next.js",
    "icon": "devicon-nextjs-plain",
    "level": 0,
    "category": "frontend"
  },
  {
    "name": "TypeScript",
    "icon": "devicon-typescript-plain colored",
    "level": 0,
    "category": "frontend"
  },
  {
    "name": "Chart.js",
    "icon": "devicon-chartjs-plain colored",
    "level": 0,
    "category": "frontend"
  },
  {
    "name": "Plotly",
    "icon": "devicon-plotly-plain colored",
    "level": 0,
    "category": "frontend"
  },
  {
    "name": "Machine Learning",
    "icon": "devicon-tensorflow-original colored",
    "level": 85,
    "category": "ai-ml"
  },
  {
    "name": "Computer Vision",
    "icon": "devicon-opencv-plain colored",
    "level": 82,
    "category": "ai-ml"
  },
  {
    "name": "Ultralytics YOLO",
    "icon": "devicon-pytorch-plain colored",
    "level": 80,
    "category": "ai-ml"
  },
  {
    "name": "Data Science",
    "icon": "devicon-pandas-plain colored",
    "level": 78,
    "category": "ai-ml"
  },
  {
    "name": "PyTorch",
    "icon": "devicon-pytorch-plain colored",
    "level": 0,
    "category": "ai-ml"
  },
  {
    "name": "scikit-learn",
    "icon": "devicon-scikitlearn-plain colored",
    "level": 0,
    "category": "ai-ml"
  },
  {
    "name": "Deep Learning",
    "icon": "devicon-python-plain colored",
    "level": 0,
    "category": "ai-ml"
  },
  {
    "name": "Object Detection",
    "icon": "devicon-python-plain colored",
    "level": 0,
    "category": "ai-ml"
  },
  {
    "name": "Data Preprocessing",
    "icon": "devicon-python-plain colored",
    "level": 0,
    "category": "ai-ml"
  },
  {
    "name": "Dimensionality Reduction",
    "icon": "devicon-python-plain colored",
    "level": 0,
    "category": "ai-ml"
  },
  {
    "name": "Clustering",
    "icon": "devicon-python-plain colored",
    "level": 0,
    "category": "ai-ml"
  },
  {
    "name": "Model Training & Evaluation",
    "icon": "devicon-python-plain colored",
    "level": 0,
    "category": "ai-ml"
  },
  {
    "name": "Git & GitHub",
    "icon": "devicon-git-plain colored",
    "level": 92,
    "category": "tools"
  },
  {
    "name": "Microsoft Office",
    "icon": "devicon-windows11-original colored",
    "level": 0,
    "category": "tools"
  },
  {
    "name": "System Architecture",
    "icon": "devicon-fastapi-plain colored",
    "level": 0,
    "category": "tools"
  },
  {
    "name": "Multi-tenant CMS",
    "icon": "devicon-laravel-plain colored",
    "level": 0,
    "category": "tools"
  },
  {
    "name": "Figma",
    "icon": "devicon-figma-plain colored",
    "level": 90,
    "category": "design"
  }
];

// Experience keys untuk i18n — description diambil dari dictionary via key
export const experiences: Experience[] = [
  {
    titleKey: "timeline.job1.title",
    companyKey: "timeline.job1.company",
    periodKey: "timeline.job1.period",
    type: "work",
    descKeys: [
      "timeline.job1.desc1",
      "timeline.job1.desc2",
      "timeline.job1.desc3",
    ],
  },
  {
    titleKey: "timeline.org1.title",
    companyKey: "timeline.org1.company",
    periodKey: "timeline.org1.period",
    type: "organization",
    descKeys: [
      "timeline.org1.desc1",
      "timeline.org1.desc2",
      "timeline.org1.desc3",
    ],
  },
  {
    titleKey: "timeline.edu1.title",
    companyKey: "timeline.edu1.company",
    periodKey: "timeline.edu1.period",
    type: "education",
    descKeys: [
      "timeline.edu1.desc1",
      "timeline.edu1.desc2",
      "timeline.edu1.desc3",
    ],
  },
  {
    "type": "education",
    "titleKey": "timeline.training1.title",
    "companyKey": "timeline.training1.company",
    "periodKey": "timeline.training1.period",
    "descKeys": [
      "timeline.training1.desc1",
      "timeline.training1.desc2",
      "timeline.training1.desc3"
    ]
  },
  {
    "type": "education",
    "titleKey": "timeline.language1.title",
    "companyKey": "timeline.language1.company",
    "periodKey": "timeline.language1.period",
    "descKeys": [
      "timeline.language1.desc1",
      "timeline.language1.desc2"
    ]
  },

];

// Skill categories dengan i18n keys
export const skillCategories = [
  { id: "backend", labelKey: "skills.filter.backend", icon: "server" },
  { id: "frontend", labelKey: "skills.filter.frontend", icon: "layout" },
  { id: "ai-ml", labelKey: "skills.filter.ai-ml", icon: "brain" },
  { id: "tools", labelKey: "skills.filter.tools", icon: "wrench" },
  { id: "design", labelKey: "skills.filter.design", icon: "palette" },
];
