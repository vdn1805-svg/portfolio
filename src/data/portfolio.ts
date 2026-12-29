import type { SceneShape } from "@/lib/mlScene";

/**
 * All the text and links on the site live in this file.
 * Edit the words here; you do not need to touch the components.
 */

// ---------- Types: they make the editor warn you about typos ----------

export type BadgeColor = "indigo" | "green" | "amber";
export type ProjectTag = "llm" | "ml" | "team" | "research";
export type FilterValue = "all" | ProjectTag;

/** "download" is the file name a visitor gets, for example for the résumé. */
export type LinkItem = { label: string; href: string; download?: string };
export type BadgeItem = { label: string; color: BadgeColor };
export type Stat = { value: string; label: string };

export type Project = {
  slug: string;
  title: string;
  description: string;
  tech?: string;
  note?: string;
  badges: BadgeItem[];
  tags: ProjectTag[];
  links: LinkItem[];
  image?: { src: string; alt: string; width: number; height: number };
  size: "normal" | "full";
};

export type AgentStep = { name: string; explanation: string };

export type SearchResult = {
  label: string;
  solved: number;
  total: number;
  tokens: number;
  highlight: boolean;
};

// ---------- Links ----------

export const links = {
  github: "https://github.com/vdn1805-svg",
  linkedin: "https://www.linkedin.com/in/vaishnavi-nanaware-4b98082b0/",
  email: "mailto:vdnanaware18@gmail.com",
  resume: "/Vaishnavi_Nanaware_AIML_Engineer_Resume.pdf",
  insightAgentCode: "https://github.com/vdn1805-svg/insightagent",
  insightAgentDemo:
    "https://drive.google.com/file/d/1FIWOz3uJ1PNoFFXeUbry0Wbk54YM9vBp/view?usp=sharing",
  oncoSenseCode: "https://github.com/kenzo0p/oncosense",
  scrutanCode: "https://github.com/vdn1805-svg/ideaforge",
  scrutanLive: "https://ideaforge-2e1m.onrender.com/",
  logicLoop: "https://hackbriven.com/event/logic-loop",
  paper: "https://ijirt.org/article?manuscript=189966",
} as const;

// ---------- Shared ----------

export const profile = {
  name: "Vaishnavi Nanaware",
  role: "AI/ML Engineer",
  email: "vdnanaware18@gmail.com",
  logo: { name: "vaishnavi", suffix: ".ai" },
  metaDescription:
    "Portfolio of Vaishnavi Nanaware, a final-year IT student in Pune building LLM agents, text-to-SQL and forecasting projects.",
};

export const navLinks: LinkItem[] = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "InsightAgent", href: "/insightagent" },
  { label: "About", href: "/about" },
];

export const contactLink: LinkItem = {
  label: "Contact",
  href: "/about#contact",
};

export const notFoundPage = {
  title: "Page not found",
  text: "This page does not exist or has moved.",
  buttons: [
    { label: "Go to Home", href: "/" },
    { label: "See projects", href: "/projects" },
  ] satisfies LinkItem[],
};

// ---------- Home ----------

export const home = {
  hero: {
    label: "AI/ML ENGINEER · PUNE",
    heading: "Hi, I'm Vaishnavi. I build AI that",
    highlight: "works with data.", // shown in the light indigo colour
    line: "LLM agents, text-to-SQL and forecasting, tested with real benchmarks.",
    buttons: [
      { label: "See my projects", href: "/projects" },
      { label: "GitHub", href: links.github },
      { label: "LinkedIn", href: links.linkedin },
    ] satisfies LinkItem[],
    // The 3D pictures. Each "shape" is drawn in src/lib/mlScene.ts.
    scenes: [
      {
        shape: "network",
        label: "Neural network",
        caption: "Signals move through the layers of a neural network.",
      },
      {
        shape: "embeddings",
        label: "Embeddings",
        caption:
          "A query finds its closest points. This is how RAG picks context.",
      },
      {
        shape: "descent",
        label: "Gradient descent",
        caption: "Training: a model rolls downhill to a lower error.",
      },
    ] satisfies { shape: SceneShape; label: string; caption: string }[],
  },
  photo: { src: "/photo.jpg", alt: "Portrait of Vaishnavi Nanaware" },
  featured: {
    badge: { label: "FEATURED PROJECT", color: "indigo" } satisfies BadgeItem,
    title: "InsightAgent",
    summary:
      "Ask a question in plain English and get an answer from your data.",
    href: "/insightagent",
    linkLabel: "Read the case study",
    stats: [
      { value: "82.5%", label: "Spider sample" },
      { value: "13/15", label: "60-table search" },
      { value: "180+", label: "automated tests" },
    ] satisfies Stat[],
  },
  rightNow: {
    title: "Right now",
    items: [
      "Final-year B.E. IT at Zeal College, Pune.",
      "Building OncoSense, a lung cancer risk model, with my team.",
    ],
    linkLabel: "See projects",
    href: "/projects",
  },
  openTo: {
    text: "Open to AI/ML and data roles",
    linkLabel: "Contact me",
    href: "/about#contact",
  },
  skills: [
    "Python",
    "SQL",
    "LangGraph",
    "RAG",
    "Scikit-learn",
    "XGBoost",
    "FastAPI",
    "React",
    "Docker",
  ],
  allSkills: { label: "All skills", href: "/about" } satisfies LinkItem,
};

// ---------- Projects ----------

export const projectsPage = {
  title: "Projects",
  subtitle: "What I built, what it does, and how well it works.",
  metaDescription:
    "Projects by Vaishnavi Nanaware: InsightAgent, OncoSense, Scrutan and a published survey paper.",
};

export const projectFilters: { label: string; value: FilterValue }[] = [
  { label: "All", value: "all" },
  { label: "LLM and agents", value: "llm" },
  { label: "Machine learning", value: "ml" },
  { label: "Team work", value: "team" },
  { label: "Research", value: "research" },
];

export const projects: Project[] = [
  {
    slug: "insightagent",
    title: "InsightAgent",
    description:
      "A data analyst agent that turns plain-English questions into SQL, fixes its own failed queries and forecasts sales.",
    tech: "Python, LangGraph, ChromaDB, FastAPI, React, XGBoost, Prophet, Docker",
    badges: [
      { label: "Solo", color: "indigo" },
      { label: "Complete", color: "green" },
    ],
    tags: ["llm", "ml"],
    links: [
      { label: "Case study", href: "/insightagent" },
      { label: "Code", href: links.insightAgentCode },
      { label: "Demo video", href: links.insightAgentDemo },
    ],
    image: {
      src: "/insightagent.png",
      alt: "InsightAgent answering “Which 5 customers spent the most?” with a short summary and a bar chart.",
      width: 1920,
      height: 1200,
    },
    size: "full",
  },
  {
    slug: "oncosense",
    title: "OncoSense",
    description:
      "Our final-year project: a system that predicts lung cancer risk level from inputs such as age, smoking history and symptoms.",
    tech: "Python, Pandas, Scikit-learn, Next.js",
    badges: [
      { label: "Team of 4", color: "indigo" },
      { label: "In progress", color: "amber" },
    ],
    tags: ["ml", "team"],
    links: [{ label: "Code", href: links.oncoSenseCode }],
    size: "normal",
  },
  {
    slug: "scrutan",
    title: "Scrutan",
    description:
      "An LLM web app that checks an idea against live web sources and turns it into a project plan. Built by our team for the Logic Loop Hackathon 2026. My part: data handling and API integration.",
    note: "The live app can take about a minute to wake up.",
    badges: [{ label: "Hackathon team", color: "indigo" }],
    tags: ["llm", "team"],
    links: [
      { label: "Code", href: links.scrutanCode },
      { label: "Live app", href: links.scrutanLive },
      { label: "Hackathon", href: links.logicLoop },
    ],
    size: "normal",
  },
  {
    slug: "research",
    title: "Topological Qubits and Majorana 1: A Survey of Recent Developments",
    description:
      "Survey paper published in IJIRT, Vol. 12, Issue 8, January 2026.",
    badges: [{ label: "Research paper", color: "indigo" }],
    tags: ["research"],
    links: [{ label: "Read the paper", href: links.paper }],
    size: "full",
  },
];

// ---------- InsightAgent case study ----------

/** One example run, replayed at the top of the case study. */
export type AgentRun = {
  title: string;
  question: string;
  steps: [string, string, string, string];
  sql: string;
  rows: { label: string; value: number }[];
  summary: string; // read by screen readers instead of the animation
};

export const insightAgent = {
  title: "InsightAgent",
  summary:
    "An agent that answers plain-English questions about a database, and shows the SQL behind every answer.",
  backLink: { label: "All projects", href: "/projects" } satisfies LinkItem,
  buttons: [
    { label: "View code", href: links.insightAgentCode },
    { label: "Watch 2-min demo", href: links.insightAgentDemo },
  ] satisfies LinkItem[],
  // The answer is from a real run on the sample music store data.
  run: {
    title: "Example run",
    question: "Which 5 customers spent the most?",
    steps: ["get_schema", "generate_sql", "validate_sql", "execute_sql"],
    sql: `SELECT c.FirstName || ' ' || c.LastName AS customer,
       ROUND(SUM(i.Total), 2) AS spent
FROM Invoice i
JOIN Customer c ON c.CustomerId = i.CustomerId
GROUP BY c.CustomerId
ORDER BY spent DESC
LIMIT 5;`,
    rows: [
      { label: "Helena Holý", value: 49.62 },
      { label: "Richard Cunningham", value: 47.62 },
      { label: "Luis Rojas", value: 46.62 },
      { label: "Ladislav Kovács", value: 45.62 },
      { label: "Hugh O'Reilly", value: 45.62 },
    ],
    summary:
      "Example: asked which 5 customers spent the most, the agent reads the schema, writes SQL, checks it, runs it and shows a bar chart. Helena Holý is first with $49.62.",
  } satisfies AgentRun as AgentRun,
  problem: {
    title: "The problem",
    text: "Many people have questions about their data but do not write SQL. An LLM can write it for them, but it can also pick the wrong table or produce a query that fails.",
  },
  idea: {
    title: "The idea",
    text: "Let an agent write the SQL, check it before running it, and fix it when it fails. Then show the query with the answer, so the result can be checked.",
  },
  howItWorks: {
    title: "How the agent works",
    hint: "Choose a step to see what it does.",
    defaultStep: 2, // counting starts at 0, so 2 is step 3
    steps: [
      {
        name: "choose_path",
        explanation:
          "Decides if the question needs SQL, a forecast or a search for unusual rows.",
      },
      {
        name: "get_schema",
        explanation:
          "Reads tables, columns and 3 sample rows. With more than 20 tables, RAG picks the 5 closest plus linked tables.",
      },
      {
        name: "generate_sql",
        explanation:
          "The LLM writes one SQL query. It sees category values, so it does not guess spellings.",
      },
      {
        name: "validate_sql",
        explanation: "sqlglot checks it is a single SELECT on allowed tables.",
      },
      {
        name: "execute_sql",
        explanation:
          "Runs on a read-only connection with time and size limits.",
      },
      {
        name: "fix_sql",
        explanation:
          "On error, the LLM rewrites the query, up to 3 tries in total.",
      },
      {
        name: "answer",
        explanation:
          "Gives a summary, key facts, chart, table and SQL. Forecasts come from XGBoost, Prophet or a baseline, with SHAP reasons.",
      },
    ] satisfies AgentStep[],
  },
  spider: {
    title: "Spider benchmark",
    subtitle: "Text-to-SQL questions answered correctly",
    score: "33 / 40",
    rows: [
      { label: "Easy", value: "6 of 7" },
      { label: "Medium", value: "18 of 21" },
      { label: "Hard", value: "5 of 8" },
      { label: "Extra hard", value: "4 of 4" },
    ],
    note: "First prompt version, 40-question sample, openai/gpt-oss-120b.",
  },
  tableSearch: {
    title: "Table search (RAG)",
    subtitle: "Questions solved on a 60-table database",
    results: [
      {
        label: "All 60 tables",
        solved: 15,
        total: 15,
        tokens: 4531,
        highlight: false,
      },
      {
        label: "Keyword search",
        solved: 6,
        total: 15,
        tokens: 346,
        highlight: false,
      },
      {
        label: "Table search + links (used)",
        solved: 13,
        total: 15,
        tokens: 867,
        highlight: true,
      },
    ] satisfies SearchResult[],
    note: "15 test questions on a made-up database. Token counts are estimates.",
  },
  forecasting: {
    title: "Forecasting",
    subtitle: "Lowest error wins",
    rows: [
      { period: "30 days", model: "XGBoost", error: "39.5%" },
      { period: "8 weeks", model: "Baseline", error: "17.9%" },
      { period: "3 months", model: "Prophet", error: "10.8%" },
    ],
    note: "Scores are on a made-up sample file.",
  },
  safety: {
    title: "Safety",
    items: [
      {
        title: "SQL parser",
        text: "Only a single SELECT on allowed tables can run.",
      },
      {
        title: "Read-only connection",
        text: "Queries run on a connection that cannot change the data.",
      },
      {
        title: "Limits",
        text: "Every query has a time limit and a size limit.",
      },
      {
        title: "Privacy",
        text: "Emails, phone numbers and other personal data are hidden from the LLM.",
      },
    ],
  },
  builtWith: {
    title: "Built with",
    tools: [
      "Python",
      "LangGraph",
      "ChromaDB",
      "FastAPI",
      "SQLite",
      "React",
      "XGBoost",
      "Prophet",
      "SHAP",
      "Docker",
      "MLflow",
      "GitHub Actions",
    ],
    note: "180+ Pytest tests run on every push.",
  },
};

// ---------- About ----------

export const about = {
  label: "ABOUT ME",
  heading: "I like AI that can show its work.",
  paragraph:
    "I am a final-year IT student in Pune working on machine learning, LLM applications and data analysis. In InsightAgent, every answer comes with the SQL behind it, and I measured the results on a benchmark sample. I am now building OncoSense with my team.",
  education: {
    label: "EDUCATION",
    degree: "B.E. Information Technology",
    college: "Zeal College of Engineering and Research, Pune",
    stats: [
      { value: "8.07", label: "CGPA" },
      { value: "2027", label: "graduating" },
    ] satisfies Stat[],
  },
  skillGroups: [
    {
      title: "Generative AI",
      skills: [
        "LangGraph",
        "LangChain",
        "RAG",
        "Embeddings",
        "ChromaDB",
        "Prompt Engineering",
        "Text-to-SQL",
        "LLM Evaluation",
      ],
    },
    {
      title: "Machine learning",
      skills: [
        "Scikit-learn",
        "XGBoost",
        "Prophet",
        "SHAP",
        "Forecasting",
        "Anomaly Detection",
        "Feature Engineering",
      ],
    },
    {
      title: "Code and web",
      skills: [
        "Python",
        "SQL",
        "TypeScript",
        "JavaScript",
        "C++",
        "FastAPI",
        "React",
        "Next.js",
      ],
    },
    {
      title: "Data and MLOps",
      skills: [
        "Pandas",
        "NumPy",
        "SQLite",
        "MySQL",
        "MongoDB",
        "Docker",
        "MLflow",
        "GitHub Actions",
        "Pytest",
        "Power BI",
        "Tableau",
      ],
    },
  ],
  certificates: [
    {
      title: "Exploratory Data Analysis for Machine Learning",
      issuer: "IBM, on Coursera",
      date: "Dec 2025",
      href: "https://coursera.org/verify/MMNG9Y6QUHDW",
    },
    {
      title: "Power BI Training Program (30 hours)",
      issuer: "Rubicon Skill Development",
      date: "Dec 2025",
    },
    {
      title: "Use Generative AI for Software Development",
      issuer: "IBM SkillsBuild",
      date: "Feb 2025",
    },
    {
      title: "Foundation Course on IR4.0 Technologies",
      issuer: "TechSaksham (Microsoft and SAP)",
      date: "2024-25",
    },
  ] satisfies { title: string; issuer: string; date: string; href?: string }[],
  achievements: [
    {
      title: "Eureka! 2024 Zonalist, E-Cell IIT Bombay",
      detail: "Team ManuFlex: top 600 of 25,000 registrations.",
    },
    {
      title: "First place, Agriculture and Manufacturing category",
      detail: "Eureka! 2024 college round at Zeal, and 4th overall.",
    },
    {
      title: "Published survey paper in IJIRT",
      detail: "Topological Qubits and Majorana 1, January 2026.",
    },
    {
      title: "Led 20+ volunteers",
      detail: "Organised annual college events.",
    },
  ],
  contact: {
    heading: "Let's work together.",
    buttons: [
      { label: "Email", href: links.email },
      { label: "LinkedIn", href: links.linkedin },
      { label: "GitHub", href: links.github },
      {
        label: "Download résumé",
        href: links.resume,
        download: "Vaishnavi-Nanaware-Resume.pdf",
      },
    ] satisfies LinkItem[],
  },
};
