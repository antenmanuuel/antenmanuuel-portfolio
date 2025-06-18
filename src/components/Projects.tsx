import { ExternalLink, Github, Calendar, Users, Star } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "Medical360",
      description: "A hospital management tool for real-time resource tracking and staff coordination. Features instant updates with Socket.IO, deployed on Heroku using CI/CD pipelines for seamless updates and high reliability.",
      technologies: ["React.js", "Express.js", "MongoDB", "Node.js", "Socket.io", "Heroku", "Github CI/CD", "Tailwind CSS", "JavaScript", "Material-UI"],
      link: "https://github.com/antenmanuuel/Medical360",
      liveLink: "https://medical360-d65d823d7d75.herokuapp.com/",
      featured: true,
      stats: { users: "500+", uptime: "99%" },
      category: "Full-Stack"
    },
    {
      title: "Bert Attention Visualizer",
      description: "A web-based tool designed to visualize attention patterns in BERT and RoBERTa models, helping users explore how these models process and interpret text.",
      technologies: ["React.js", "FastAPI", "D3.js", "Tailwind CSS", "Python", "JavaScript", "Vercel", "Hugging Face", "Pytorch", "Numpy", "Pandas", "Scikit-learn", "Docker", "Transformers"],
      link: "https://github.com/Team-Lasso/bert-attention-visualizer",
      liveLink: "https://bert-attention-visualizer.vercel.app/",
      featured: true,
      stats: { efficiency: "20%", models: "4+" },
      category: "Machine Learning"
    },
    {
      title: "Dev Collab Net",
      description: "A StackOverflow-inspired platform with reputation scoring, user profiles, tagging, and comments to foster community engagement. Features a scalable RESTful API for fast interactions and secure user authentication with bcrypt and custom middleware.",
      technologies: ["React.js", "Express.js", "MongoDB", "Node.js", "JavaScript", "Tailwind CSS", "Material-UI"],
      link: "https://github.com/antenmanuuel/DevCollabNet",
      stats: { features: "10+", security: "bcrypt" },
      category: "Web Platform"
    },
    {
      title: "P4SBU",
      description: "A full-stack parking management system for Stony Brook University, optimizing space allocation using Dijkstra's algorithm to reduce search time by 37%. Features real-time navigation with Google Maps API and secure payments via Stripe API, processing 200+ transactions monthly with a 98% success rate.",
      technologies: ["React.js", "Express.js", "MongoDB", "JavaScript", "Mapbox API", "Heroku", "GitHub Actions", "Stripe API"],
      link: "https://github.com/antenmanuuel/p4sbu-sbu11",
      liveLink: "https://p4sbu-parking-app-8897a44819c2.herokuapp.com/",
      stats: { efficiency: "37%", success: "98%" },
      category: "University System"
    }
  ];

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Full-Stack": return "🏥";
      case "Machine Learning": return "🧠";
      case "Web Platform": return "💬";
      case "University System": return "🅿️";
      default: return "💻";
    }
  };

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Featured Projects
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            A showcase of innovative solutions built with modern technologies
          </p>
        </div>

        {/* Projects Grid */}
        <div className="space-y-12">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`group animate-fade-in animate-delay-${(index + 1) * 100}`}
            >
              <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-br from-background to-muted/30 border border-border/50 hover:border-border transition-all duration-500 hover:shadow-xl ${
                project.featured ? 'lg:p-12 p-8' : 'p-8'
              }`}>
                {/* Featured Badge */}
                {project.featured && (
                  <div className="absolute top-6 right-6">
                    <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-foreground/10 border border-foreground/20">
                      <Star className="w-4 h-4 text-foreground" />
                      <span className="text-xs font-semibold text-foreground">Featured</span>
                    </div>
                  </div>
                )}

                <div className={`grid ${project.featured ? 'lg:grid-cols-3' : 'lg:grid-cols-5'} gap-8 items-start`}>
                  {/* Project Info */}
                  <div className={project.featured ? 'lg:col-span-2' : 'lg:col-span-3'}>
                    {/* Category & Title */}
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-foreground/10 to-foreground/5 flex items-center justify-center text-xl">
                        {getCategoryIcon(project.category)}
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground mb-1">{project.category}</div>
                        <h3 className="text-2xl font-bold text-foreground group-hover:text-foreground/80 transition-colors">
                          {project.title}
                        </h3>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {project.description}
                    </p>

                    {/* Stats */}
                    {project.stats && (
                      <div className="flex flex-wrap gap-4 mb-6">
                        {Object.entries(project.stats).map(([key, value]) => (
                          <div key={key} className="flex items-center gap-2 px-3 py-2 rounded-xl bg-muted/50">
                            <span className="text-xs text-muted-foreground capitalize">{key}:</span>
                            <span className="text-sm font-semibold text-foreground">{value}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Links */}
                    <div className="flex flex-wrap gap-3">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-border hover:border-foreground transition-all duration-300 hover:shadow-md group/link"
                      >
                        <Github className="w-4 h-4 group-hover/link:scale-110 transition-transform" />
                        <span className="font-medium">View Code</span>
                      </a>
                      {project.liveLink && (
                        <a
                          href={project.liveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-foreground text-background hover:bg-foreground/90 transition-all duration-300 hover:shadow-md group/link"
                        >
                          <ExternalLink className="w-4 h-4 group-hover/link:scale-110 transition-transform" />
                          <span className="font-medium">Live Demo</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Technologies */}
                  <div className={project.featured ? 'lg:col-span-1' : 'lg:col-span-2'}>
                    <div className="space-y-4">
                      <h4 className="text-sm font-semibold text-foreground mb-3">Technologies Used</h4>
                      <div className="space-y-2">
                        {project.technologies.slice(0, project.featured ? 8 : 6).map((tech, techIndex) => (
                          <div
                            key={techIndex}
                            className="flex items-center gap-3 p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors duration-300"
                          >
                            <div className="w-2 h-2 rounded-full bg-foreground/60" />
                            <span className="text-sm text-muted-foreground">{tech}</span>
                          </div>
                        ))}
                        {project.technologies.length > (project.featured ? 8 : 6) && (
                          <div className="text-xs text-muted-foreground text-center py-2">
                            +{project.technologies.length - (project.featured ? 8 : 6)} more
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center animate-fade-in animate-delay-500">
          <div className="inline-flex items-center gap-4 p-6 rounded-3xl bg-gradient-to-r from-background to-muted/30 border border-border">
            <div className="text-2xl">🚀</div>
            <div>
              <div className="font-semibold text-foreground mb-1">Interested in collaborating?</div>
              <div className="text-sm text-muted-foreground">Let's build something amazing together</div>
            </div>
            <a
              href="#contact"
              className="px-6 py-3 bg-foreground text-background rounded-xl hover:bg-foreground/90 transition-colors font-medium"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;