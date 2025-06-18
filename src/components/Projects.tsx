import { ExternalLink, Github, Star, Calendar, Users } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "Medical360",
      description: "A hospital management tool for real-time resource tracking and staff coordination. Features instant updates with Socket.IO, deployed on Heroku using CI/CD pipelines for seamless updates and high reliability.",
      technologies: ["React.js", "Express.js", "MongoDB", "Node.js", "Socket.io", "Heroku", "Github CI/CD", "Tailwind CSS", "JavaScript", "Material-UI"],
      link: "https://github.com/antenmanuuel/Medical360",
      liveLink: "https://medical360-d65d823d7d75.herokuapp.com/",
      featured: true,
      category: "Full-Stack Application",
      timeline: "Academic Project",
      teamSize: "Individual"
    },
    {
      title: "Bert Attention Visualizer",
      description: "A web-based tool designed to visualize attention patterns in BERT and RoBERTa models, helping users explore how these models process and interpret text.",
      technologies: ["React.js", "FastAPI", "D3.js", "Tailwind CSS", "Python", "JavaScript", "Vercel", "Hugging Face", "Pytorch", "Numpy", "Pandas", "Scikit-learn", "Docker", "Transformers"],
      link: "https://github.com/Team-Lasso/bert-attention-visualizer",
      liveLink: "https://bert-attention-visualizer.vercel.app/",
      featured: true,
      category: "Machine Learning Research",
      timeline: "Research Project",
      teamSize: "Team of 4"
    },
    {
      title: "Dev Collab Net",
      description: "A StackOverflow-inspired platform with reputation scoring, user profiles, tagging, and comments to foster community engagement. Features a scalable RESTful API for fast interactions and secure user authentication with bcrypt and custom middleware.",
      technologies: ["React.js", "Express.js", "MongoDB", "Node.js", "JavaScript", "Tailwind CSS", "Material-UI"],
      link: "https://github.com/antenmanuuel/DevCollabNet",
      category: "Web Platform",
      timeline: "Course Project",
      teamSize: "Individual"
    },
    {
      title: "P4SBU",
      description: "A full-stack parking management system for Stony Brook University, optimizing space allocation using Dijkstra's algorithm to reduce search time by 37%. Features real-time navigation with Google Maps API and secure payments via Stripe API.",
      technologies: ["React.js", "Express.js", "MongoDB", "JavaScript", "Mapbox API", "Heroku", "GitHub Actions", "Stripe API"],
      link: "https://github.com/antenmanuuel/p4sbu-sbu11",
      liveLink: "https://p4sbu-parking-app-8897a44819c2.herokuapp.com/",
      category: "University System",
      timeline: "Capstone Project",
      teamSize: "Team of 3"
    }
  ];

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Full-Stack Application": return "🏥";
      case "Machine Learning Research": return "🧠";
      case "Web Platform": return "💬";
      case "University System": return "🅿️";
      default: return "💻";
    }
  };

  return (
    <section id="projects" className="section-padding">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Projects
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Academic and personal projects showcasing my learning journey and technical growth
          </p>
        </div>

        {/* Projects Grid */}
        <div className="space-y-12">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`group animate-fade-in-up animate-delay-${(index + 1) * 100}`}
            >
              <div className={`relative overflow-hidden rounded-3xl bg-card border border-border hover:border-primary/50 transition-all duration-500 hover-lift-gentle ${
                project.featured ? 'lg:p-12 p-8' : 'p-8'
              }`}>
                {/* Featured Badge */}
                {project.featured && (
                  <div className="absolute top-6 right-6">
                    <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary to-accent text-primary-foreground border border-primary/20">
                      <Star className="w-4 h-4" />
                      <span className="text-xs font-semibold">Featured Project</span>
                    </div>
                  </div>
                )}

                <div className={`grid ${project.featured ? 'lg:grid-cols-3' : 'lg:grid-cols-5'} gap-8 items-start`}>
                  {/* Project Info */}
                  <div className={project.featured ? 'lg:col-span-2' : 'lg:col-span-3'}>
                    {/* Category & Title */}
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center text-2xl border border-border">
                        {getCategoryIcon(project.category)}
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground mb-1">{project.category}</div>
                        <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                          {project.title}
                        </h3>
                      </div>
                    </div>

                    {/* Project Details */}
                    <div className="flex flex-wrap gap-4 mb-6">
                      <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-muted/50 border border-border">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">{project.timeline}</span>
                      </div>
                      <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-muted/50 border border-border">
                        <Users className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">{project.teamSize}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-muted-foreground leading-relaxed mb-8">
                      {project.description}
                    </p>

                    {/* Links */}
                    <div className="flex flex-wrap gap-4">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl border border-border hover:border-primary transition-all duration-300 hover-lift-gentle group/link"
                      >
                        <Github className="w-5 h-5 group-hover/link:scale-110 transition-transform" />
                        <span className="font-medium">View Code</span>
                      </a>
                      {project.liveLink && (
                        <a
                          href={project.liveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-primary to-accent text-primary-foreground hover:shadow-lg transition-all duration-300 hover-lift-gentle group/link"
                        >
                          <ExternalLink className="w-5 h-5 group-hover/link:scale-110 transition-transform" />
                          <span className="font-medium">Live Demo</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Technologies */}
                  <div className={project.featured ? 'lg:col-span-1' : 'lg:col-span-2'}>
                    <div className="space-y-4">
                      <h4 className="text-lg font-semibold text-foreground mb-4">Technologies Used</h4>
                      <div className="space-y-3">
                        {project.technologies.slice(0, project.featured ? 8 : 6).map((tech, techIndex) => (
                          <div
                            key={techIndex}
                            className="flex items-center gap-3 p-3 rounded-2xl bg-muted/30 hover:bg-muted/50 transition-colors duration-300 border border-border/50"
                          >
                            <div className="w-2 h-2 rounded-full bg-primary" />
                            <span className="text-sm text-muted-foreground font-medium">{tech}</span>
                          </div>
                        ))}
                        {project.technologies.length > (project.featured ? 8 : 6) && (
                          <div className="text-xs text-muted-foreground text-center py-2 bg-muted/30 rounded-2xl border border-border/50">
                            +{project.technologies.length - (project.featured ? 8 : 6)} more technologies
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
        <div className="mt-20 text-center animate-fade-in-up animate-delay-500">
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