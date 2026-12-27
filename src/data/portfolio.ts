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
    title: "RxAssist AI",
    description:
      "Search, compare and verify public drug labels in plain English, with answers that link back to the original label. It answered 60 of 61 held-out questions, each citing an expected label section. An agent with an 11-tool MCP server picked the right tools for 92% of a 24-question benchmark, and Redis caching cut p95 latency for repeated searches by 94% with 20 simulated users. An educational project, not medical advice.",
    stack: ["Next.js", "TypeScript", "Python", "FastAPI", "PostgreSQL", "pgvector", "OpenSearch", "Redis", "LangGraph", "LangChain", "MCP", "Claude API", "Docker"],
    link: "https://github.com/antenmanuuel/rxassist",
    preview: "/images/rxassist.jpg",
  },
  {
    title: "FloorWise AI",
    description:
      "A full-stack platform for a flooring sales and installation business. Clients request quotes and track installs and invoices; the owner runs quoting, scheduling and billing. A RAG assistant with hybrid search, reranking and grounding checks found the right source for all 40 evaluation questions, and structured price filters cut over-budget recommendations from 40% to 0%. 280+ automated tests cover its workflows.",
    stack: ["React", "Java", "Spring Boot", "MySQL", "Python", "FastAPI", "LangChain", "ChromaDB", "Claude API", "Docker"],
    link: "https://github.com/antenmanuuel/floorwise-ai",
    preview: "/images/ai-flooring-demo.jpg",
    demo: "/videos/ai-flooring-demo.mp4",
  },
  {
    title: "Transformer Attention Visualizer",
    description:
      "A research tool from Stony Brook for seeing what BERT, RoBERTa, DistilBERT and TinyBERT pay attention to, across up to 144 attention heads. Its max-flow attention algorithm raised correlation with gradient-based word importance by 85% over raw attention on a 300-sentence benchmark.",
    stack: ["React", "TypeScript", "D3.js", "Python", "FastAPI", "PyTorch", "SciPy", "Hugging Face", "Docker"],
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
      "Refactored IC+ pharmacy applications with Java EE, JSP, HTML5 and DOM APIs to support Microsoft Edge, cutting rendering errors by 94% across 8,500+ stores and 20,000+ operators.",
      "Extended SOAP service contracts and added field validation in Java and Spring for IC+ backend integrations, supporting 15+ clinical and regulatory data fields.",
      "Optimized Oracle SQL queries and stored procedures in Java/JDBC reporting, cutting query execution time by 45%.",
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
      "Developed a reconciliation tool with React, Tailwind CSS and Spring Boot that automated reporting and replaced Tableau, saving $30K+ a year in licensing.",
      "Unified data from multiple Oracle databases into a single reporting view, improving consistency across 10M+ prescriptions and 200M+ drug transactions.",
      "Ran 10+ regression tests with Postman and analyzed Microsoft Azure logs to verify Specialty pharmacy API responses and trace service failures.",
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
    period: "Aug. 2026 – May 2028 (Expected)",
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
  {
    category: "Languages",
    items: ["Java", "Python", "JavaScript", "TypeScript", "SQL"],
  },
  {
    category: "Frontend",
    items: ["React", "Next.js", "D3.js", "Tailwind CSS", "HTML", "CSS", "JSP"],
  },
  {
    category: "Backend",
    items: ["Spring Boot", "Spring Framework", "Spring JDBC", "Java EE (J2EE)", "Node.js", "Express.js", "FastAPI"],
  },
  {
    category: "Databases, search and caching",
    items: ["Oracle DB", "PostgreSQL", "MySQL", "MongoDB", "ChromaDB", "pgvector", "OpenSearch", "Redis"],
  },
  {
    category: "AI and ML",
    items: ["LangChain", "LangGraph", "Claude API", "RAG", "Model Context Protocol (MCP)", "Hugging Face Transformers", "PyTorch", "SciPy"],
  },
  {
    category: "Testing",
    items: ["Jest", "Cypress", "Postman"],
  },
  {
    category: "AI development tools",
    items: ["GitHub Copilot", "Claude Code"],
  },
  {
    category: "Cloud and developer tools",
    items: ["Microsoft Azure", "Docker", "Git", "GitHub Actions"],
  },
];
