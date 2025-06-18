import { ExternalLink, Github, Star, Calendar, Users, Code, Globe } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "Medical360",
      description: "Hospital management tool for real-time resource tracking and staff coordination with Socket.IO and CI/CD pipelines.",
      technologies: ["React.js", "Express.js", "MongoDB", "Node.js", "Socket.io", "Heroku", "Tailwind CSS"],
      link: "https://github.com/antenmanuuel/Medical360",
      liveLink: "https://medical360-d65d823d7d75.herokuapp.com/",
      category: "Full-Stack",
      timeline: "Academic Project",
      teamSize: "Individual"
    },
    {
      title: "BERT Attention Visualizer",
      description: "Web-based tool to visualize attention patterns in BERT and RoBERTa models for ML research.",
      technologies: ["React.js", "FastAPI", "D3.js", "Python", "PyTorch", "Hugging Face", "Docker"],
      link: "https://github.com/Team-Lasso/bert-attention-visualizer",
      liveLink: "https://bert-attention-visualizer.vercel.app/",
      category: "ML Research",
      timeline: "Research Project",
      teamSize: "Team of 4"
    },
    {
      title: "Dev Collab Net",
      description: "StackOverflow-inspired platform with reputation scoring, user profiles, and community engagement features.",
      technologies: ["React.js", "Express.js", "MongoDB", "Node.js", "Tailwind CSS", "Material-UI"],
      link: "https://github.com/antenmanuuel/DevCollabNet",
      category: "Web Platform",
      timeline: "Course Project",
      teamSize: "Individual"
    },
    {
      title: "P4SBU Parking System",
      description: "University parking management system with Dijkstra's algorithm optimization and real-time navigation.",
      technologies: ["React.js", "Express.js", "MongoDB", "Mapbox API", "Stripe API", "GitHub Actions"],
      link: "https://github.com/antenmanuuel/p4sbu-sbu11",
      liveLink: "https://p4sbu-parking-app-8897a44819c2.herokuapp.com/",
      category: "University System",
      timeline: "Capstone Project",
      teamSize: "Team of 3"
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

        {/* Projects Table */}
        <div className="animate-fade-in-up animate-delay-200">
          <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-lg">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    <th className="text-left p-6 font-semibold text-foreground">Project</th>
                    <th className="text-left p-6 font-semibold text-foreground hidden lg:table-cell">Description</th>
                    <th className="text-left p-6 font-semibold text-foreground">Technologies</th>
                    <th className="text-left p-6 font-semibold text-foreground">Details</th>
                    <th className="text-center p-6 font-semibold text-foreground">Links</th>
                  </tr>
                </thead>
                <tbody>
                  {projects.map((project, index) => (
                    <tr 
                      key={index} 
                      className={`border-b border-border/50 hover:bg-muted/20 transition-colors duration-300 group animate-fade-in-up animate-delay-${(index + 3) * 100}`}
                    >
                      {/* Project Name & Category */}
                      <td className="p-6 min-w-[200px]">
                        <div className="space-y-2">
                          <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors text-lg">
                            {project.title}
                          </h3>
                          <div className="flex items-center gap-2">
                            <span className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full border border-primary/20">
                              {project.category}
                            </span>
                          </div>
                          {/* Mobile Description */}
                          <p className="text-sm text-muted-foreground lg:hidden leading-relaxed">
                            {project.description}
                          </p>
                        </div>
                      </td>

                      {/* Description - Hidden on mobile */}
                      <td className="p-6 hidden lg:table-cell max-w-[300px]">
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {project.description}
                        </p>
                      </td>

                      {/* Technologies */}
                      <td className="p-6 min-w-[250px]">
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.slice(0, 4).map((tech, techIndex) => (
                            <span
                              key={techIndex}
                              className="px-2 py-1 text-xs bg-muted/50 text-muted-foreground rounded-lg border border-border/50 hover:bg-muted/70 transition-colors"
                            >
                              {tech}
                            </span>
                          ))}
                          {project.technologies.length > 4 && (
                            <span className="px-2 py-1 text-xs bg-accent/10 text-accent rounded-lg border border-accent/20">
                              +{project.technologies.length - 4} more
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Project Details */}
                      <td className="p-6 min-w-[150px]">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Calendar className="w-4 h-4" />
                            <span>{project.timeline}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Users className="w-4 h-4" />
                            <span>{project.teamSize}</span>
                          </div>
                        </div>
                      </td>

                      {/* Links */}
                      <td className="p-6 min-w-[120px]">
                        <div className="flex items-center justify-center gap-3">
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-xl border border-border hover:border-primary hover:bg-primary/5 transition-all duration-300 group/link"
                            title="View Code"
                          >
                            <Github className="w-5 h-5 text-muted-foreground group-hover/link:text-primary transition-colors" />
                          </a>
                          {project.liveLink && (
                            <a
                              href={project.liveLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-2 rounded-xl bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 hover:from-primary/20 hover:to-accent/20 transition-all duration-300 group/link"
                              title="Live Demo"
                            >
                              <Globe className="w-5 h-5 text-primary group-hover/link:scale-110 transition-transform" />
                            </a>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Table Legend */}
        <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-muted-foreground animate-fade-in-up animate-delay-600">
          <div className="flex items-center gap-2">
            <Github className="w-4 h-4" />
            <span>Source Code</span>
          </div>
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4" />
            <span>Live Demo</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span>Project Timeline</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4" />
            <span>Team Size</span>
          </div>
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