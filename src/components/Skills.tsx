const Skills = () => {
  const skills = [
    { 
      category: "Programming Languages", 
      items: ["C", "C++", "Python", "Java", "HTML", "CSS3", "JavaScript", "TypeScript", "SQL"],
      icon: "💻",
      color: "from-blue-500/10 to-blue-600/10"
    },
    { 
      category: "Frameworks/Libraries", 
      items: ["React.js", "Node.js", "Express.js", "Spring Boot", "FastAPI"],
      icon: "⚛️",
      color: "from-green-500/10 to-green-600/10"
    },
    { 
      category: "Tools", 
      items: ["Git", "Docker", "Postman", "Heroku", "Monday.com", "Microsoft Azure", "Google Cloud Platform", "Vercel"],
      icon: "🛠️",
      color: "from-purple-500/10 to-purple-600/10"
    },
    { 
      category: "Database", 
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
      category: "Other", 
      items: ["D3.js", "Mapbox API", "Stripe API", "Socket.io", "GitHub Actions", "Tailwind CSS", "Material-UI"],
      icon: "🚀",
      color: "from-indigo-500/10 to-indigo-600/10"
    }
  ];

  return (
    <section id="skills" className="py-24 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Technical Skills
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            A comprehensive toolkit for building modern, scalable applications
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skillGroup, index) => (
            <div
              key={index}
              className={`group animate-fade-in animate-delay-${(index + 1) * 100}`}
            >
              <div className="h-full p-8 rounded-3xl bg-gradient-to-br from-background to-background/50 border border-border/50 hover:border-border transition-all duration-500 hover:shadow-lg hover:-translate-y-1">
                {/* Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${skillGroup.color} flex items-center justify-center text-2xl`}>
                    {skillGroup.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-foreground group-hover:text-foreground/80 transition-colors">
                    {skillGroup.category}
                  </h3>
                </div>

                {/* Skills List */}
                <div className="space-y-3">
                  {skillGroup.items.map((skill, skillIndex) => (
                    <div
                      key={skillIndex}
                      className="flex items-center gap-3 p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors duration-300"
                    >
                      <div className="w-2 h-2 rounded-full bg-foreground/60" />
                      <span className="text-sm font-medium text-muted-foreground">{skill}</span>
                    </div>
                  ))}
                </div>

                {/* Skill Count Badge */}
                <div className="mt-6 pt-4 border-t border-border/30">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Skills</span>
                    <span className="px-3 py-1 text-xs font-semibold bg-foreground/10 text-foreground rounded-full">
                      {skillGroup.items.length}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center animate-fade-in animate-delay-700">
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-background border border-border">
            <span className="text-sm text-muted-foreground">Always learning and exploring new technologies</span>
            <span className="text-lg">📚</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;