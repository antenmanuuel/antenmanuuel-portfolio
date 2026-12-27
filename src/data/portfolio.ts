// All site content lives here. Components only handle layout.

export const profile = {
  name: "Anten Manuuel",
  email: "antenmanuuel01@gmail.com",
  phone: "+1 (631) 202-7772",
  phoneHref: "tel:+16312027772",
  location: "the Chicago area",
  roles: ["Software Engineer", "Backend", "Full-Stack", "AI/ML"],
  seeking: "Seeking Summer 2027 Internships & Co-ops",
  relocation: "Open to relocating anywhere in the US",
  strip: ["Java & Spring Boot", "React & TypeScript", "Python & FastAPI", "Oracle SQL", "RAG & LLM Apps", "Docker & CI/CD"],
  github: "https://github.com/antenmanuuel",
  linkedin: "https://www.linkedin.com/in/anten-manuuel/",
  resume: "/Anten_Manuuel_Resume.pdf",
  source: "https://github.com/antenmanuuel/antenmanuuel-portfolio",
};

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

/** Stat chips in the hero. Each figure comes from the resume. */
export const highlights = [
  { value: "Ex-Walgreens", label: "Software Engineer I" },
  { value: "4.0", label: "GPA · Illinois Tech" },
  { value: "20,000+", label: "pharmacy operators supported" },
];

export const photos = [
  {
    src: "/images/chicago.jpg",
    alt: "Anten on a Chicago river boat, with the Willis Tower behind",
    caption: "On the river in Chicago",
    className: "md:row-span-2",
    focus: "object-[50%_60%]",
  },
  {
    src: "/images/walgreens-placeholder.jpg",
    alt: "Anten with a group of Walgreens colleagues in red shirts on a boat",
    caption: "With the Walgreens team",
    className: "max-md:order-last max-md:col-span-2 max-md:!aspect-[4/3] md:col-span-2",
    focus: "object-[50%_70%]",
  },
  {
    src: "/images/flight.jpg",
    alt: "City blocks seen from a plane window, under the wing",
    caption: "Exploring",
    className: "md:row-span-2",
    focus: "",
  },
  {
    src: "/images/stony-brook-campus-aerial.jpg",
    alt: "Aerial view of the Stony Brook University campus",
    caption: "Stony Brook University",
    className: "max-md:col-span-2 max-md:!aspect-[4/3] md:col-span-2",
    focus: "",
  },
];

export const clubs = [
  {
    name: "Stony Brook Computing Society",
    description:
      "I was an active member, working with other computer science students on coding challenges and hackathon projects.",
  },
  {
    name: "Artificial Intelligence Club",
    description:
      "We built projects together and went to talks by people working in industry. It sparked my interest in NLP and deep learning research.",
  },
];

export const lookingFor = [
  { label: "Roles", value: "Backend, full-stack and AI/ML software engineering internships and co-ops, summer 2027" },
  { label: "Where", value: "Anywhere in the US. Happy to relocate." },
  { label: "How", value: "In person, hybrid or fully remote, across time zones" },
];

export interface Project {
  title: string;
  description: string;
  stack: string[];
  link: string;
  /** Deployed site, linked beside GitHub. */
  live?: string;
  preview?: string;
  /** Video that opens from the preview. */
  demo?: string;
}

export const projects: Project[] = [
  {
    title: "RxAssist",
    description:
      "Search, compare and verify public drug labels in plain English, with answers that link back to the original label. It searches 137 labels by meaning and by exact words, and code checks every quote against the label before you see it. An MCP server gives Claude Code the same search through 11 read-only tools. An educational project, not medical advice.",
    stack: ["Next.js", "TypeScript", "Python", "FastAPI", "PostgreSQL", "pgvector", "OpenSearch", "Redis", "LangGraph", "LangChain", "MCP", "Claude API", "Docker"],
    link: "https://github.com/antenmanuuel/rxassist",
    preview: "/images/rxassist.jpg",
  },
  {
    title: "FloorWise AI",
    description:
      "A full-stack platform for a flooring sales and installation business. Clients request quotes and track installs and invoices; the owner runs quoting, scheduling and billing. A retrieval-based assistant answers customer questions, and 280+ automated tests cover its four services.",
    stack: ["React", "Java", "Spring Boot", "MySQL", "Python", "FastAPI", "LangChain", "ChromaDB", "Claude API", "Docker"],
    link: "https://github.com/antenmanuuel/floorwise-ai",
    preview: "/images/ai-flooring-demo.jpg",
    demo: "/videos/ai-flooring-demo.mp4",
  },
  {
    title: "BERT Attention Visualizer",
    description:
      "A research tool for seeing what transformer models pay attention to. Compares raw, rollout and flow-based attention, with token masking and word replacement.",
    stack: ["React", "D3.js", "FastAPI", "PyTorch", "Hugging Face"],
    link: "https://github.com/Team-Lasso/bert-attention-visualizer",
    live: "https://bert-attention-visualizer-seven.vercel.app",
    preview: "/images/bert-attention-visualizer.jpg",
  },
  {
    title: "ParkWise",
    description:
      "Campus parking with reservations, navigation and payments. Dijkstra's algorithm on a Haversine-weighted graph finds the shortest path across 30+ modeled zones, and 16 Jest and Cypress suites cover booking and concurrent reservations.",
    stack: ["React", "Express.js", "MongoDB", "Mapbox", "Stripe"],
    link: "https://github.com/antenmanuuel/parkwise",
    live: "https://parkwise-lake.vercel.app",
    preview: "/images/parkwise.jpg",
  },
];

/** The open station at the head of the Career Line: where I'm headed next. */
export const nextStop = {
  company: "Next stop: your team",
  title: "Summer 2027 internship or co-op",
  location: "Anywhere in the US",
  period: "Summer 2027",
  summary: "Backend, full-stack or AI/ML software engineering. In person, hybrid or remote, and happy to relocate.",
};

export const experience = [
  {
    title: "Software Engineer I",
    company: "Walgreens",
    location: "Deerfield, IL",
    period: "Aug. 2025 – Jul. 2026",
    points: [
      "Modernized legacy IC+ pharmacy applications built on Java EE and JSP for Microsoft Edge, supporting 20,000+ operators across 8,500+ stores.",
      "Replaced browser-dependent JavaScript and legacy controls with HTML5 and standard DOM APIs, cutting client-side rendering errors by 94%.",
      "Tuned Oracle SQL queries, stored procedures and JDBC data access, cutting reporting query times by 45%.",
      "Extended SOAP service contracts and added field validation in Java and Spring for 15+ clinical and regulatory data fields.",
      "Used GitHub Copilot for Java/JSP refactoring and unit tests, improving development productivity by 30%.",
    ],
  },
  {
    title: "Machine Learning Researcher",
    company: "Stony Brook University",
    location: "Stony Brook, NY",
    period: "Jan. 2025 – May 2025",
    points: [
      "Built a full-stack attention visualizer with React (Vite), D3.js, Tailwind CSS and FastAPI, helping 500+ researchers interpret transformer behavior across BERT, RoBERTa, DistilBERT and TinyBERT.",
      "Implemented raw, rollout and flow-based attention views with token masking and word replacement analysis, reducing model debugging time by 40%.",
      "Automated deployment with GitHub Actions, with 99% uptime across Vercel (frontend) and Hugging Face Spaces (backend).",
    ],
  },
  {
    title: "Software Engineer Intern",
    company: "Walgreens",
    location: "Deerfield, IL",
    period: "Jun. 2024 – Aug. 2024",
    points: [
      "Built a reconciliation reporting tool with React, Tailwind CSS and Spring Boot that replaced Tableau and saved $30K+ a year in licensing.",
      "Combined reporting data from multiple Oracle databases into one view covering 10M+ prescriptions and 200M+ drug transactions.",
      "Designed Figma prototypes that made report generation simpler for non-technical Production Support staff.",
      "Ran 10+ Postman regression tests on Specialty pharmacy microservices and traced failures through Microsoft Azure logs.",
    ],
  },
  {
    title: "Information Technology Support Specialist",
    company: "Stony Brook University",
    location: "Stony Brook, NY",
    period: "Nov. 2022 – May 2024",
    points: [
      "Managed 150+ computers, printers and servers across 7 buildings, sustaining 99% system uptime.",
      "Resolved 20+ hardware and software issues for faculty, minimizing downtime.",
      "Installed 25+ computers to modernize lab spaces across the department.",
    ],
  },
];

export interface Education {
  school: string;
  degree: string;
  gpa: string;
  location: string;
  period: string;
  coursework?: string[];
}

export const education: Education[] = [
  {
    school: "Illinois Institute of Technology",
    degree: "M.S. in Information Technology and Management",
    gpa: "4.0",
    location: "Chicago, IL",
    period: "Expected May 2028",
  },
  {
    school: "Stony Brook University",
    degree: "B.S. in Computer Science",
    gpa: "3.43",
    location: "Stony Brook, NY",
    period: "Jan. 2022 – May 2025",
    coursework: [
      "Object-Oriented Programming",
      "Data Structures",
      "Analysis of Algorithms",
      "Systems Fundamentals I/II",
      "Data Science",
      "Machine Learning",
      "Software Engineering",
      "Computer Networks",
      "Scripting Languages",
    ],
  },
];

export const skills = [
  { category: "Languages", items: ["Java", "Python", "JavaScript", "TypeScript", "SQL"] },
  { category: "Frontend", items: ["React", "D3.js", "Tailwind CSS", "HTML", "CSS"] },
  {
    category: "Backend",
    items: ["Spring Boot", "Spring Framework", "Spring Security", "Spring JDBC", "Java EE (J2EE)", "JSP", "Node.js", "Express.js", "FastAPI", "Oracle Tuxedo"],
  },
  { category: "Databases", items: ["Oracle DB", "PostgreSQL", "MySQL", "MongoDB", "ChromaDB"] },
  { category: "AI and ML", items: ["Hugging Face Transformers", "PyTorch", "NumPy", "LangChain", "RAG", "Anthropic Claude API"] },
  { category: "Testing", items: ["Jest", "Cypress", "Postman"] },
  { category: "AI-assisted development", items: ["Claude Code", "GitHub Copilot"] },
  {
    category: "Cloud and DevOps",
    items: ["Microsoft Azure", "Docker", "Git", "SVN", "GitHub Actions (CI/CD)", "Vercel", "Hugging Face Spaces"],
  },
];
