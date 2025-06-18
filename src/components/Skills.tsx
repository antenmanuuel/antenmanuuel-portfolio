const Skills = () => {
  const skills = [
    { 
      category: "Programming Languages", 
      items: ["C", "C++", "Python", "Java", "HTML", "CSS3", "JavaScript", "TypeScript", "SQL"],
      icon: "💻"
    },
    { 
      category: "Frameworks/Libraries", 
      items: ["React.js", "Node.js", "Express.js", "Spring Boot", "FastAPI"],
      icon: "⚛️"
    },
    { 
      category: "Tools", 
      items: ["Git", "Docker", "Postman", "Heroku", "Monday.com", "Microsoft Azure", "Google Cloud Platform", "Vercel"],
      icon: "🛠️"
    },
    { 
      category: "Database", 
      items: ["MongoDB", "Oracle DB", "PostgreSQL"],
      icon: "🗄️"
    },
    { 
      category: "Machine Learning", 
      items: ["Pytorch", "Numpy", "Pandas", "Scikit-learn", "Transformers", "Hugging Face"],
      icon: "🤖"
    },
    { 
      category: "Other", 
      items: ["D3.js", "Mapbox API", "Stripe API", "Socket.io", "GitHub Actions", "Tailwind CSS", "Material-UI"],
      icon: "🚀"
    }
  ];

  return (
    <section id="skills" className="section-padding relative">
      <div className="absolute inset-0 grid-pattern opacity-20" />
      
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-20 fade-in-up">
          <h2 className="text-4xl md:text-6xl font-bold gradient-text mb-6">
            Technical Skills
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skillGroup, index) => (
            <div
              key={index}
              className={`card p-8 spotlight card-hover fade-in-up stagger-${index + 1}`}
            >
              <div className="text-center mb-6">
                <div className="text-4xl mb-4">{skillGroup.icon}</div>
                <h3 className="text-xl font-bold text-primary mb-6">
                  {skillGroup.category}
                </h3>
              </div>

              <div className="space-y-3">
                {skillGroup.items.map((skill, skillIndex) => (
                  <div
                    key={skillIndex}
                    className="flex items-center gap-3 p-3 rounded-xl bg-background/30 hover:bg-background/50 transition-all duration-300 group"
                  >
                    <div className="w-2 h-2 rounded-full bg-primary/70 group-hover:bg-primary transition-colors" />
                    <span className="text-foreground/80 group-hover:text-foreground transition-colors">
                      {skill}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;