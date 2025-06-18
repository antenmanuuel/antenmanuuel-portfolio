import { ExternalLink, Github } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "P4SBU Parking System",
      description: "University parking management system with Dijkstra's algorithm optimization and real-time navigation.",
      technologies: ["React.js", "Express.js", "MongoDB", "Mapbox API", "Stripe API"],
      link: "https://github.com/antenmanuuel/p4sbu-sbu11",
      liveLink: "https://p4sbu-parking-app-8897a44819c2.herokuapp.com/",
      icon: "🚗",
      color: "from-blue-500/10 to-blue-600/10"
    },
    {
      title: "BERT Attention Visualizer",
      description: "Web-based tool to visualize attention patterns in BERT and RoBERTa models for ML research.",
      technologies: ["React.js", "FastAPI", "D3.js", "Python", "PyTorch", "Hugging Face"],
      link: "https://github.com/Team-Lasso/bert-attention-visualizer",
      liveLink: "https://bert-attention-visualizer.vercel.app/",
      icon: "🧠",
      color: "from-purple-500/10 to-purple-600/10"
    },
    {
      title: "Medical360",
      description: "Hospital management tool for real-time resource tracking and staff coordination with Socket.IO and CI/CD pipelines.",
      technologies: ["React.js", "Express.js", "MongoDB", "Node.js", "Socket.io", "Heroku"],
      link: "https://github.com/antenmanuuel/Medical360",
      liveLink: "https://medical360-d65d823d7d75.herokuapp.com/",
      icon: "🏥",
      color: "from-green-500/10 to-green-600/10"
    },
    {
      title: "Dev Collab Net",
      description: "StackOverflow-inspired platform with reputation scoring, user profiles, and community engagement features.",
      technologies: ["React.js", "Express.js", "MongoDB", "Node.js", "Tailwind CSS"],
      link: "https://github.com/antenmanuuel/DevCollabNet",
      icon: "💬",
      color: "from-orange-500/10 to-orange-600/10"
    }
  ];

  return (
    <section id="projects" className="section-padding">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Projects
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Academic and personal projects showcasing my learning journey and technical growth
          </p>
        </div>

        {/* Projects Grid - 4 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`group animate-fade-in-up animate-delay-${(index + 1) * 100}`}
            >
              <div className="h-full p-8 rounded-3xl bg-card border border-border hover:border-primary/50 transition-all duration-500 hover-lift-gentle flex flex-col">
                {/* Project Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-16 h-16 rounded-3xl bg-gradient-to-br ${project.color} flex items-center justify-center text-2xl border border-border`}>
                    {project.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors leading-tight">
                      {project.title}
                    </h3>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-muted-foreground leading-relaxed mb-6 flex-grow">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mb-6">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 text-xs bg-muted/50 text-muted-foreground rounded-lg border border-border/50 hover:bg-muted/70 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Links */}
                <div className="flex items-center gap-3 pt-4 border-t border-border/30">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 p-3 rounded-xl border border-border hover:border-primary hover:bg-primary/5 transition-all duration-300 group/link"
                    title="View Code"
                  >
                    <Github className="w-4 h-4 text-muted-foreground group-hover/link:text-primary transition-colors" />
                    <span className="text-sm font-medium text-muted-foreground group-hover/link:text-primary transition-colors">Code</span>
                  </a>
                  {project.liveLink && (
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 p-3 rounded-xl bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 hover:from-primary/20 hover:to-accent/20 transition-all duration-300 group/link"
                      title="Live Demo"
                    >
                      <ExternalLink className="w-4 h-4 text-primary group-hover/link:scale-110 transition-transform" />
                      <span className="text-sm font-medium text-primary">Live</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center animate-fade-in-up animate-delay-700">
          <div className="max-w-4xl mx-auto p-8 rounded-3xl bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/20">
            <div className="flex items-center justify-center gap-4 mb-6">
              <span className="text-3xl">🚀</span>
              <h3 className="text-2xl font-bold text-foreground">Ready to Build More</h3>
              <span className="text-3xl">💡</span>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-6">
              These projects represent my journey as a computer science student and my eagerness to apply 
              theoretical knowledge to real-world problems. I'm excited to contribute to new projects and 
              continue learning in a professional environment.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-2xl hover:shadow-lg transition-all duration-300 hover-lift-gentle font-semibold"
            >
              Let's Collaborate
              <ExternalLink className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;