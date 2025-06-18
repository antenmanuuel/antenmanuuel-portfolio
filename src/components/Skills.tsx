const Skills = () => {
  const skills = [
    { 
      category: "Programming Languages", 
      items: ["C", "C++", "Python", "Java", "HTML", "CSS3", "JavaScript", "TypeScript", "SQL"],
      icon: "💻",
      color: "from-blue-500/10 to-blue-600/10"
    },
    { 
      category: "Frameworks & Libraries", 
      items: ["React.js", "Node.js", "Express.js", "Spring Boot", "FastAPI"],
      icon: "⚛️",
      color: "from-green-500/10 to-green-600/10"
    },
    { 
      category: "Development Tools", 
      items: ["Git", "Docker", "Postman", "Heroku", "Monday.com", "Microsoft Azure", "Google Cloud Platform", "Vercel"],
      icon: "🛠️",
      color: "from-purple-500/10 to-purple-600/10"
    },
    { 
      category: "Databases", 
      items: ["MongoDB", "Oracle DB", "PostgreSQL"],
      icon: "🗄️",
      color: "from-orange-500/10 to-orange-600/10"
    },
    { 
      category: "Machine Learning", 
      items: ["Pytorch", "Numpy", "Pandas", "Scikit-learn", "Transformers", "Hugging Face"],
      icon: "🧠",
      color: "from-red-500/10 to-red-600/10"
    },
    { 
      category: "Additional Technologies", 
      items: ["D3.js", "Mapbox API", "Stripe API", "Socket.io", "GitHub Actions", "Tailwind CSS", "Material-UI"],
      icon: "🚀",
      color: "from-indigo-500/10 to-indigo-600/10"
    }
  ];

  return (
    <section id="skills" className="section-padding bg-gradient-to-b from-background to-muted/30">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Technical Skills
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Technologies I've learned and applied through coursework, projects, and internships
          </p>
        </div>

        {/* Skills Grid - More Compact */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skillGroup, index) => (
            <div
              key={index}
              className={`group animate-fade-in-up animate-delay-${(index + 1) * 100}`}
            >
              <div className="h-full p-6 rounded-3xl bg-card border border-border hover:border-primary/50 transition-all duration-500 hover-lift-gentle">
                {/* Compact Header */}
                <div className="flex items-center gap-3 mb-5">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${skillGroup.color} flex items-center justify-center text-xl border border-border`}>
                    {skillGroup.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors leading-tight">
                      {skillGroup.category}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="px-2 py-1 text-xs font-semibold bg-primary/10 text-primary rounded-full border border-primary/20">
                        {skillGroup.items.length} skills
                      </span>
                    </div>
                  </div>
                </div>

                {/* Compact Skills Tags */}
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-3 py-1.5 text-xs font-medium bg-muted/50 text-muted-foreground rounded-xl border border-border/50 hover:bg-muted/70 hover:text-foreground transition-all duration-300 cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Compact Learning Journey */}
        <div className="mt-16 text-center animate-fade-in-up animate-delay-700">
          <div className="max-w-4xl mx-auto p-6 rounded-3xl bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/20">
            <div className="flex items-center justify-center gap-3 mb-3">
              <span className="text-2xl">📚</span>
              <h3 className="text-xl font-bold text-foreground">Continuous Learning</h3>
              <span className="text-2xl">🚀</span>
            </div>
            <p className="text-muted-foreground leading-relaxed text-sm">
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