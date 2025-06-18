import { ExternalLink, Github, Star, Zap, Users, TrendingUp } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "Medical360",
      description: "A hospital management tool for real-time resource tracking and staff coordination. Features instant updates with Socket.IO, deployed on Heroku using CI/CD pipelines for seamless updates and high reliability.",
      technologies: ["React.js", "Express.js", "MongoDB", "Node.js", "Socket.io", "Heroku", "Github CI/CD", "Tailwind CSS", "JavaScript", "Material-UI"],
      link: "https://github.com/antenmanuuel/Medical360",
      liveLink: "https://medical360-d65d823d7d75.herokuapp.com/",
      icon: Users,
      featured: true,
      stats: { users: "500+", uptime: "99.9%" }
    },
    {
      title: "Bert Attention Visualizer",
      description: "A web-based tool designed to visualize attention patterns in BERT and RoBERTa models, helping users explore how these models process and interpret text.",
      technologies: ["React.js", "FastAPI", "D3.js", "Tailwind CSS", "Python", "JavaScript", "Vercel", "Hugging Face", "Pytorch", "Numpy", "Pandas", "Scikit-learn", "Docker", "Transformers"],
      link: "https://github.com/Team-Lasso/bert-attention-visualizer",
      liveLink: "https://bert-attention-visualizer.vercel.app/",
      icon: Zap,
      featured: true,
      stats: { performance: "20%", researchers: "500+" }
    },
    {
      title: "Dev Collab Net",
      description: "A StackOverflow-inspired platform with reputation scoring, user profiles, tagging, and comments to foster community engagement. Features a scalable RESTful API for fast interactions and secure user authentication with bcrypt and custom middleware.",
      technologies: ["React.js", "Express.js", "MongoDB", "Node.js", "JavaScript", "Tailwind CSS", "Material-UI"],
      link: "https://github.com/antenmanuuel/DevCollabNet",
      icon: Star,
      stats: { features: "10+", security: "100%" }
    },
    {
      title: "P4SBU",
      description: "A full-stack parking management system for Stony Brook University, optimizing space allocation using Dijkstra's algorithm to reduce search time by 37%. Features real-time navigation with Google Maps API and secure payments via Stripe API, processing 200+ transactions monthly with a 98% success rate.",
      technologies: ["React.js", "Express.js", "MongoDB", "JavaScript", "Mapbox API", "Heroku", "GitHub Actions", "Stripe API"],
      link: "https://github.com/antenmanuuel/p4sbu-sbu11",
      liveLink: "https://p4sbu-parking-app-8897a44819c2.herokuapp.com/",
      icon: TrendingUp,
      stats: { efficiency: "37%", success: "98%" }
    }
  ];

  return (
    <section id="projects" className="section-padding gradient-bg relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/3 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-20 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-primary to-primary/50 mx-auto rounded-full" />
          <p className="text-xl text-muted-foreground mt-6 max-w-2xl mx-auto">
            Showcasing innovative solutions and technical excellence
          </p>
        </div>

        <div className="space-y-12">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`group glass rounded-3xl p-8 lg:p-12 hover-lift hover-glow transition-all duration-700 animate-fade-in-up relative overflow-hidden ${
                project.featured ? 'border-2 border-primary/20' : ''
              }`}
              style={{ animationDelay: `${index * 200}ms` }}
            >
              {/* Featured Badge */}
              {project.featured && (
                <div className="absolute top-6 right-6 px-4 py-2 bg-primary/10 text-primary text-sm font-semibold rounded-full border border-primary/20">
                  Featured
                </div>
              )}

              <div className="grid lg:grid-cols-3 gap-8 items-start">
                {/* Project Info */}
                <div className="lg:col-span-2 space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-colors duration-300">
                      <project.icon className="w-8 h-8 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors mb-2">
                        {project.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed text-lg">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  {/* Technologies */}
                  <div className="space-y-3">
                    <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                      Technologies Used
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.slice(0, 8).map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className={`px-3 py-1.5 text-xs font-medium bg-secondary/50 text-secondary-foreground rounded-lg border border-border/50 hover:bg-primary/10 hover:text-primary transition-all duration-300 animate-fade-in-up`}
                          style={{ animationDelay: `${(index * 200) + (techIndex * 50)}ms` }}
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 8 && (
                        <span className="px-3 py-1.5 text-xs font-medium bg-secondary/50 text-secondary-foreground rounded-lg border border-border/50">
                          +{project.technologies.length - 8} more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4 pt-4">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/btn inline-flex items-center gap-3 px-6 py-3 text-sm font-semibold text-muted-foreground bg-secondary/50 hover:bg-secondary border border-border/50 rounded-xl transition-all duration-300 hover-lift magnetic"
                    >
                      <Github className="w-5 h-5 group-hover/btn:animate-bounce" />
                      View Code
                    </a>
                    {project.liveLink && (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/btn inline-flex items-center gap-3 px-6 py-3 text-sm font-semibold text-primary-foreground bg-primary hover:bg-primary/90 rounded-xl transition-all duration-300 hover-lift magnetic shadow-lg"
                      >
                        <ExternalLink className="w-5 h-5 group-hover/btn:animate-bounce" />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>

                {/* Project Stats */}
                <div className="space-y-4">
                  <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                    Key Metrics
                  </h4>
                  <div className="space-y-3">
                    {Object.entries(project.stats).map(([key, value], statIndex) => (
                      <div
                        key={key}
                        className={`glass rounded-xl p-4 hover-glow transition-all duration-300 animate-scale-in`}
                        style={{ animationDelay: `${(index * 200) + 400 + (statIndex * 100)}ms` }}
                      >
                        <div className="text-2xl font-bold text-gradient mb-1">{value}</div>
                        <div className="text-sm text-muted-foreground capitalize">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Hover Effect Overlay */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-20 text-center animate-fade-in-up animate-delay-800">
          <div className="glass rounded-2xl p-8 max-w-3xl mx-auto">
            <h3 className="text-2xl font-semibold text-foreground mb-4">
              Interested in <span className="text-gradient">Collaborating?</span>
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              I'm always excited to work on innovative projects and explore new technologies. 
              Let's build something amazing together!
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 text-lg font-semibold text-primary-foreground bg-primary hover:bg-primary/90 rounded-xl transition-all duration-300 hover-lift magnetic"
            >
              Get In Touch
              <ExternalLink className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;