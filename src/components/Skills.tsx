const Skills = () => {
  const skills = [
    { 
      category: "Programming Languages", 
      items: ["C", "C++", "Python", "Java", "HTML", "CSS3", "JavaScript", "TypeScript", "SQL"],
      icon: "💻",
      color: "from-blue-500/10 to-blue-600/10",
      level: "Intermediate to Advanced"
    },
    { 
      category: "Frameworks & Libraries", 
      items: ["React.js", "Node.js", "Express.js", "Spring Boot", "FastAPI"],
      icon: "⚛️",
      color: "from-green-500/10 to-green-600/10",
      level: "Hands-on Experience"
    },
    { 
      category: "Development Tools", 
      items: ["Git", "Docker", "Postman", "Heroku", "Monday.com", "Microsoft Azure", "Google Cloud Platform", "Vercel"],
      icon: "🛠️",
      color: "from-purple-500/10 to-purple-600/10",
      level: "Practical Knowledge"
    },
    { 
      category: "Databases", 
      items: ["MongoDB", "Oracle DB", "PostgreSQL"],
      icon: "🗄️",
      color: "from-orange-500/10 to-orange-600/10",
      level: "Academic & Project Use"
    },
    { 
      category: "Machine Learning", 
      items: ["Pytorch", "Numpy", "Pandas", "Scikit-learn", "Transformers", "Hugging Face"],
      icon: "🧠",
      color: "from-red-500/10 to-red-600/10",
      level: "Research & Projects"
    },
    { 
      category: "Additional Technologies", 
      items: ["D3.js", "Mapbox API", "Stripe API", "Socket.io", "GitHub Actions", "Tailwind CSS", "Material-UI"],
      icon: "🚀",
      color: "from-indigo-500/10 to-indigo-600/10",
      level: "Project Implementation"
    }
  ];

  return (
    <section id="skills" className="section-padding bg-gradient-to-b from-background to-muted/30">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Technical Skills
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Technologies I've learned and applied through coursework, projects, and internships
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skillGroup, index) => (
            <div
              key={index}
              className={`group animate-fade-in-up animate-delay-${(index + 1) * 100}`}
            >
              <div className="h-full p-8 rounded-3xl bg-card border border-border hover:border-primary/50 transition-all duration-500 hover-lift-gentle">
                {/* Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-16 h-16 rounded-3xl bg-gradient-to-br ${skillGroup.color} flex items-center justify-center text-2xl border border-border`}>
                    {skillGroup.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                      {skillGroup.category}
                    </h3>
                    <p className="text-sm text-muted-foreground">{skillGroup.level}</p>
                  </div>
                </div>

                {/* Skills List */}
                <div className="space-y-3 mb-6">
                  {skillGroup.items.map((skill, skillIndex) => (
                    <div
                      key={skillIndex}
                      className="flex items-center gap-3 p-4 rounded-2xl bg-muted/30 hover:bg-muted/50 transition-colors duration-300 border border-border/50"
                    >
                      <div className="w-2 h-2 rounded-full bg-primary" />
                      <span className="text-sm font-medium text-muted-foreground">{skill}</span>
                    </div>
                  ))}
                </div>

                {/* Skill Count Badge */}
                <div className="pt-4 border-t border-border/30">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Technologies</span>
                    <span className="px-3 py-1 text-xs font-semibold bg-primary/10 text-primary rounded-full border border-primary/20">
                      {skillGroup.items.length}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Learning Journey */}
        <div className="mt-20 text-center animate-fade-in-up animate-delay-700">
          <div className="max-w-4xl mx-auto p-8 rounded-3xl bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/20">
            <div className="flex items-center justify-center gap-4 mb-4">
              <span className="text-3xl">📚</span>
              <h3 className="text-2xl font-bold text-foreground">Continuous Learning</h3>
              <span className="text-3xl">🚀</span>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              As a recent graduate, I'm committed to continuous learning and staying updated with the latest technologies. 
              I'm always eager to expand my skill set and take on new challenges that push me to grow as a developer.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;