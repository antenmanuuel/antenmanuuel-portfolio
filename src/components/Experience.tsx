const Experience = () => {
  const education = [
    {
      degree: "Bachelor of Science in Computer Science",
      institution: "Stony Brook University",
      period: "Spring 2022 - May 2025",
      specialization: "Artificial Intelligence and Data Science",
      logo: "/images/stony-brook-logo.png", // Optional university logo
      logoFallback: "🎓", // Fallback emoji if logo fails to load
      coursework: [
        "System Fundamentals I",
        "System Fundamentals II", 
        "Object-Oriented Programming",
        "Data Structures and Algorithms",
        "Machine Learning",
        "Analysis of Algorithms",
        "Software Engineering",
        "Computer Networks",
        "Scripting Languages",
        "Intro to Data Science"
      ],
    }
  ];

  const workExperience = [
    {
      title: "Software Engineer 1",
      company: "Walgreens",
      period: "August 2025 - Present",
      logo: "/images/walgreens-logo.png", // Add logo path
      logoFallback: "💊", // Fallback emoji if logo fails to load
      achievements: [
        "Enhanced legacy pharmacy applications, including internal reporting and order processing tools, to improve data accuracy and usability across 8,700+ Walgreens stores, by adding new fields, upgrading existing functionalities, and integrating changes involving Tuxedo and WSDL services.",
        "Supported large-scale pharmacy operations, contributing to systems processing over 200M prescriptions annually, by maintaining and optimizing backend components within Intercom Plus (IC+) using Java, JSP, Spring Framework, and Oracle DB"
      ]
    },
    {
      title: "Machine Learning Researcher",
      company: "Stony Brook University",
      period: "January 2025 - May 2025",
      logo: "/images/stony-brook-logo.png", // Add logo path
      logoFallback: "🎓", // Fallback emoji if logo fails to load
      achievements: [
        "Built a full-stack attention visualizer using React (Vite), D3.js, Tailwind CSS, and FastAPI, empowering 500+ researchers to interpret transformer behavior across BERT, RoBERTa, DistilBERT, and TinyBERT.",
        "Implemented raw, rollout, and flow-based attention visualizations with token masking and word replacement analysis, reducing model debugging time by 40%.",
        "Automated deployment workflows with GitHub Actions, achieving 99% uptime across Vercel (frontend) and Hugging Face Spaces (backend) and cutting release time to zero."
      ]
    },
    {
      title: "Software Engineer Intern",
      company: "Walgreens",
      period: "June 2024 - August 2024",
      logo: "/images/walgreens-logo.png", // Add logo path
      logoFallback: "💊", // Fallback emoji if logo fails to load
      achievements: [
        "Developed a reconciliation reporting tool using React.js, Tailwind CSS, and Spring Boot, replacing Tableau and cutting $30K in licensing costs while streamlining Pharma reporting.",
        "Created a unified data view by consolidating IC+ and Promote Oracle databases, integrating 10M+ prescriptions and 200M+ drug transactions annually, enabling seamless access and improving reporting clarity.",
        "Tested Spring Boot microservices, executing 10+ regression tests in Postman and verifying logs in Microsoft Azure, ensuring accurate data exchange for 200M+ prescriptions processed annually."
      ]
    },
    {
      title: "Information Technology Support Specialist",
      company: "Stony Brook University",
      period: "November 2022 - May 2024",
      logo: "/images/stony-brook-logo.png", // Add logo path
      logoFallback: "🖥️", // Fallback emoji if logo fails to load
      achievements: [
        "Managed 150+ computers, printers, and servers across 7 buildings, sustaining 99% system uptime",
        "Resolved 20+ hardware/software issues for faculty, minimizing downtime and boosting productivity.",
        "Installed 25+ computers, modernizing lab spaces and ensuring seamless departmental integration"
      ]
    }
  ];

  return { education, workExperience };
};

export default Experience;