import { ExternalLink, Github } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "Medical360",
      description: "A hospital management tool for real-time resource tracking and staff coordination. Features instant updates with Socket.IO, deployed on Heroku using CI/CD pipelines for seamless updates and high reliability.",
      technologies: ["React.js", "Express.js", "MongoDB", "Node.js", "Socket.io", "Heroku", "Github CI/CD", "Tailwind CSS", "JavaScript", "Material-UI"],
      link: "https://github.com/antenmanuuel/Medical360",
      liveLink: "https://medical360-d65d823d7d75.herokuapp.com/",
      featured: true
    },
    {
      title: "Bert Attention Visualizer",
      description: "A web-based tool designed to visualize attention patterns in BERT and RoBERTa models, helping users explore how these models process and interpret text.",
      technologies: ["React.js", "FastAPI", "D3.js", "Tailwind CSS", "Python", "JavaScript", "Vercel", "Hugging Face", "Pytorch", "Numpy", "Pandas", "Scikit-learn", "Docker", "Transformers"],
      link: "https://github.com/Team-Lasso/bert-attention-visualizer",
      liveLink: "https://bert-attention-visualizer.vercel.app/",
      featured: true
    },
    {
      title: "Dev Collab Net",
      description: "A StackOverflow-inspired platform with reputation scoring, user profiles, tagging, and comments to foster community engagement. Features a scalable RESTful API for fast interactions and secure user authentication with bcrypt and custom middleware.",
      technologies: ["React.js", "Express.js", "MongoDB", "Node.js", "JavaScript", "Tailwind CSS", "Material-UI"],
      link: "https://github.com/antenmanuuel/DevCollabNet",
      featured: false
    },
    {
      title: "P4SBU",
      description: "A full-stack parking management system for Stony Brook University, optimizing space allocation using Dijkstra's algorithm to reduce search time by 37%. Features real-time navigation with Google Maps API and secure payments via Stripe API, processing 200+ transactions monthly with a 98% success rate.",
      technologies: ["React.js", "Express.js", "MongoDB", "JavaScript", "Mapbox API", "Heroku", "GitHub Actions", "Stripe API"],
      link: "https://github.com/antenmanuuel/p4sbu-sbu11",
      liveLink: "https://p4sbu-parking-app-8897a44819c2.herokuapp.com/",
      featured: false
    }
  ];

  return (
    <section id="projects" className="section-padding relative">
      <div className="absolute inset-0 grid-pattern opacity-20" />
      
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-20 fade-in-up">
          <h2 className="text-4xl md:text-6xl font-bold gradient-text mb-6">
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
        </div>

        <div className="space-y-16">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`fade-in-up stagger-${index + 1} ${
                project.featured 
                  ? 'lg:grid lg:grid-cols-2 lg:gap-16 items-center' 
                  : ''
              }`}
            >
              {project.featured ? (
                // Featured Project Layout
                <>
                  <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <div className="card p-8 lg:p-12 spotlight card-hover">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="px-3 py-1 rounded-full bg-primary/20 border border-primary/30 text-primary text-sm font-medium">
                          Featured
                        </div>
                        <h3 className="text-3xl font-bold text-primary">{project.title}</h3>
                      </div>
                      
                      <p className="text-lg text-foreground/80 leading-relaxed mb-8">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-8">
                        {project.technologies.slice(0, 6).map((tech, techIndex) => (
                          <span
                            key={techIndex}
                            className="px-3 py-1 rounded-xl bg-background/50 border border-border/30 text-sm text-foreground/70 hover:text-foreground hover:border-border/50 transition-all duration-300"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 6 && (
                          <span className="px-3 py-1 rounded-xl bg-background/50 border border-border/30 text-sm text-foreground/50">
                            +{project.technologies.length - 6} more
                          </span>
                        )}
                      </div>

                      <div className="flex gap-4">
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-secondary flex items-center gap-2"
                        >
                          <Github className="w-5 h-5" />
                          Code
                        </a>
                        {project.liveLink && (
                          <a
                            href={project.liveLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary flex items-center gap-2"
                          >
                            <ExternalLink className="w-5 h-5" />
                            Live Demo
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className={`${index % 2 === 1 ? 'lg:order-1' : ''} mt-8 lg:mt-0`}>
                    <div className="relative group">
                      <div className="card overflow-hidden aspect-video card-hover">
                        <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                          <div className="text-6xl opacity-50">🚀</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                // Regular Project Layout
                <div className="card p-8 spotlight card-hover">
                  <h3 className="text-2xl font-bold text-primary mb-4">{project.title}</h3>
                  
                  <p className="text-foreground/80 leading-relaxed mb-6">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 rounded-xl bg-background/50 border border-border/30 text-sm text-foreground/70 hover:text-foreground hover:border-border/50 transition-all duration-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary flex items-center gap-2"
                    >
                      <Github className="w-5 h-5" />
                      Code
                    </a>
                    {project.liveLink && (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary flex items-center gap-2"
                      >
                        <ExternalLink className="w-5 h-5" />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;