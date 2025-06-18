const Skills = () => {
  const skills = [
    { 
      category: "Programming Languages", 
      items: ["C", "C++", "Python", "Java", "HTML", "CSS3", "JavaScript", "TypeScript", "SQL"]
    },
    { 
      category: "Frameworks/Libraries", 
      items: ["React.js", "Node.js", "Express.js", "Spring Boot", "FastAPI"]
    },
    { 
      category: "Tools", 
      items: ["Git", "Docker", "Postman", "Heroku", "Monday.com", "Microsoft Azure", "Google Cloud Platform", "Vercel"]
    },
    { 
      category: "Database", 
      items: ["MongoDB", "Oracle DB", "PostgreSQL"]
    },
    { 
      category: "Machine Learning", 
      items: ["Pytorch", "Numpy", "Pandas", "Scikit-learn", "Transformers", "Hugging Face"]
    },
    { 
      category: "Other", 
      items: ["D3.js", "Mapbox API", "Stripe API", "Socket.io", "GitHub Actions", "Tailwind CSS", "Material-UI"]
    }
  ];

  return (
    <section id="skills" className="section-padding">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Technical Skills
          </h2>
          <div className="w-16 h-1 bg-foreground mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skillGroup, index) => (
            <div
              key={index}
              className={`p-6 bg-card rounded-lg border border-border hover-lift animate-fade-in animate-delay-${(index + 1) * 100}`}
            >
              <h3 className="text-lg font-semibold mb-4 text-foreground">
                {skillGroup.category}
              </h3>

              <div className="space-y-2">
                {skillGroup.items.map((skill, skillIndex) => (
                  <div
                    key={skillIndex}
                    className="flex items-center gap-2 text-muted-foreground"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-foreground" />
                    <span className="text-sm">{skill}</span>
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