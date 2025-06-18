import { Badge } from '@/components/ui/badge';

const Projects = () => {
  const projects = [
    {
      title: "BERT Attention Visualizer",
      description: "Built a full-stack attention visualizer using React (Vite), D3.js, Tailwind CSS, and FastAPI, empowering 500+ researchers to interpret transformer behavior across BERT, RoBERTa, DistilBERT, and TinyBERT. Implemented raw, rollout, and flow-based attention visualizations with token masking and word replacement analysis, reducing model debugging time by 40%.",
      technologies: ["React.js", "FastAPI", "D3.js", "Tailwind CSS", "Python", "JavaScript", "Vercel", "Hugging Face", "PyTorch", "NumPy", "Pandas", "Scikit-learn", "Docker", "Transformers"],
      link: "https://github.com/Team-Lasso/bert-attention-visualizer",
      liveLink: "https://bert-attention-visualizer.vercel.app/",
      featured: true,
      impact: "500+ researchers, 40% debugging time reduction"
    },
    {
      title: "Medical360",
      description: "A hospital management tool for real-time resource tracking and staff coordination. Features instant updates with Socket.IO, deployed on Heroku using CI/CD pipelines for seamless updates and high reliability.",
      technologies: ["React.js", "Express.js", "MongoDB", "Node.js", "Socket.io", "Heroku", "GitHub CI/CD", "Tailwind CSS", "JavaScript", "Material-UI"],
      link: "https://github.com/antenmanuuel/Medical360",
      liveLink: "https://medical360-d65d823d7d75.herokuapp.com/",
      impact: "Real-time hospital resource management"
    },
    {
      title: "P4SBU Parking System",
      description: "A full-stack parking management system for Stony Brook University, optimizing space allocation using Dijkstra's algorithm to reduce search time by 37%. Features real-time navigation with Google Maps API and secure payments via Stripe API, processing 200+ transactions monthly with a 98% success rate.",
      technologies: ["React.js", "Express.js", "MongoDB", "JavaScript", "Mapbox API", "Heroku", "GitHub Actions", "Stripe API"],
      link: "https://github.com/antenmanuuel/p4sbu-sbu11",
      liveLink: "https://p4sbu-parking-app-8897a44819c2.herokuapp.com/",
      impact: "37% search time reduction, 200+ monthly transactions"
    },
    {
      title: "Dev Collab Net",
      description: "A StackOverflow-inspired platform with reputation scoring, user profiles, tagging, and comments to foster community engagement. Features a scalable RESTful API for fast interactions and secure user authentication with bcrypt and custom middleware.",
      technologies: ["React.js", "Express.js", "MongoDB", "Node.js", "JavaScript", "Tailwind CSS", "Material-UI"],
      link: "https://github.com/antenmanuuel/DevCollabNet",
      impact: "Community-driven developer platform"
    }
  ];

  return (
    <section id="projects" className="section-padding bg-gradient-to-b from-background to-muted/30 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-grid-white/[0.02] pointer-events-none" />
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="container mx-auto relative z-10">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2 text-sm font-medium">
            Portfolio
          </Badge>
          <h2 className="text-4xl lg:text-6xl font-bold bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent mb-6">
            Featured Projects
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Real-world applications showcasing full-stack development, machine learning research, and system optimization
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`group relative bg-card/50 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-border/50 hover:-translate-y-2 ${
                project.featured ? 'lg:col-span-2' : ''
              }`}
              style={{ animationDelay: `${index * 200}ms` }}
            >
              {/* Featured badge */}
              {project.featured && (
                <div className="absolute top-4 right-4 z-20">
                  <Badge className="bg-primary/90 text-primary-foreground">
                    Featured Project
                  </Badge>
                </div>
              )}

              {/* Project Header with Gradient */}
              <div className="relative p-8 bg-gradient-to-br from-primary/10 to-primary/5 group-hover:from-primary/20 group-hover:to-primary/10 transition-all duration-500">
                <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent opacity-20" />
                <div className="relative z-10">
                  <h3 className="text-2xl lg:text-3xl font-bold text-foreground mb-3 group-hover:text-foreground/80 transition-colors">
                    {project.title}
                  </h3>
                  {project.impact && (
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-accent/20 text-accent-foreground rounded-full text-sm font-medium mb-4">
                      <span className="w-2 h-2 bg-accent rounded-full"></span>
                      {project.impact}
                    </div>
                  )}
                </div>
              </div>

              {/* Project Content */}
              <div className="p-8 transform transition-all duration-500 group-hover:scale-[1.02]">
                <p className="text-muted-foreground mb-6 text-base leading-relaxed transition-colors group-hover:text-foreground">
                  {project.description}
                </p>

                {/* Technologies with Enhanced Styling */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium animate-fade-in hover:bg-primary/20 transition-all duration-300 hover:scale-105"
                      style={{
                        animationDelay: `${(index * 200) + (techIndex * 100)}ms`,
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Project Links with Enhanced Design */}
                <div className="flex flex-wrap gap-4">
                  {/* GitHub Link */}
                  <a
                    href={project.link}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-foreground text-background rounded-lg font-medium group/link relative overflow-hidden transition-all duration-300 hover:scale-105"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <svg
                      className="w-5 h-5 transition-transform group-hover/link:rotate-12 duration-300"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                    </svg>
                    <span>View Code</span>
                    <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover/link:translate-x-[100%] transition-transform duration-700 skew-x-12" />
                  </a>

                  {/* Live Demo Link */}
                  {project.liveLink && (
                    <a
                      href={project.liveLink}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium group/link relative overflow-hidden transition-all duration-300 hover:scale-105"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <svg
                        className="w-5 h-5 transition-transform group-hover/link:scale-110 duration-300"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                        />
                      </svg>
                      <span>Live Demo</span>
                      <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover/link:translate-x-[100%] transition-transform duration-700 skew-x-12" />
                    </a>
                  )}
                </div>
              </div>

              {/* Background Gradient Effect */}
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;