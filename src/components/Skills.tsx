import { Code, Database, Wrench, Brain, Globe, Layers } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    { 
      icon: Code,
      category: "Programming Languages", 
      items: ["C", "C++", "Python", "Java", "HTML", "CSS3", "JavaScript", "TypeScript", "SQL"],
      color: "from-blue-500/20 to-blue-600/20"
    },
    { 
      icon: Layers,
      category: "Frameworks/Libraries", 
      items: ["React.js", "Node.js", "Express.js", "Spring Boot", "FastAPI"],
      color: "from-green-500/20 to-green-600/20"
    },
    { 
      icon: Wrench,
      category: "Tools", 
      items: ["Git", "Docker", "Postman", "Heroku", "Monday.com", "Microsoft Azure", "Google Cloud Platform", "Vercel"],
      color: "from-purple-500/20 to-purple-600/20"
    },
    { 
      icon: Database,
      category: "Database", 
      items: ["MongoDB", "Oracle DB", "PostgreSQL"],
      color: "from-orange-500/20 to-orange-600/20"
    },
    { 
      icon: Brain,
      category: "Machine Learning", 
      items: ["Pytorch", "Numpy", "Pandas", "Scikit-learn", "Transformers", "Hugging Face"],
      color: "from-pink-500/20 to-pink-600/20"
    },
    { 
      icon: Globe,
      category: "Other", 
      items: ["D3.js", "Mapbox API", "Stripe API", "Socket.io", "GitHub Actions", "Tailwind CSS", "Material-UI"],
      color: "from-indigo-500/20 to-indigo-600/20"
    }
  ];

  return (
    <section id="skills" className="section-padding relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-primary/3 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-20 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Technical <span className="text-gradient">Skills</span>
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-primary to-primary/50 mx-auto rounded-full" />
          <p className="text-xl text-muted-foreground mt-6 max-w-2xl mx-auto">
            A comprehensive toolkit for building modern applications
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((skillGroup, index) => (
            <div
              key={index}
              className={`group glass rounded-2xl p-8 hover-lift hover-glow transition-all duration-500 animate-scale-in relative overflow-hidden`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${skillGroup.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="relative z-10">
                {/* Icon and Title */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-colors duration-300">
                    <skillGroup.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                    {skillGroup.category}
                  </h3>
                </div>

                {/* Skills Grid */}
                <div className="space-y-3">
                  {skillGroup.items.map((skill, skillIndex) => (
                    <div
                      key={skillIndex}
                      className={`flex items-center gap-3 text-muted-foreground group-hover:text-foreground transition-all duration-300 animate-fade-in-up`}
                      style={{ animationDelay: `${(index * 100) + (skillIndex * 50)}ms` }}
                    >
                      <div className="w-2 h-2 rounded-full bg-primary/70 group-hover:bg-primary transition-colors animate-pulse-slow" />
                      <span className="text-sm font-medium hover:text-primary transition-colors cursor-default">
                        {skill}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Skill Count Badge */}
                <div className="mt-6 inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                  {skillGroup.items.length} skills
                </div>
              </div>

              {/* Hover Effect Overlay */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>

        {/* Skills Summary */}
        <div className="mt-20 text-center animate-fade-in-up animate-delay-600">
          <div className="glass rounded-2xl p-8 max-w-3xl mx-auto">
            <h3 className="text-2xl font-semibold text-foreground mb-4">
              Continuous <span className="text-gradient">Learning</span>
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              I'm constantly expanding my skill set and staying up-to-date with the latest technologies. 
              Currently exploring advanced machine learning techniques, cloud architecture, and modern web frameworks.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;