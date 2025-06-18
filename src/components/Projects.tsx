import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { ExternalLink, Github, Star } from 'lucide-react';

const Projects = () => {
  const featuredProjects = [
    {
      title: "BERT Attention Visualizer",
      description: "Built a full-stack attention visualizer using React (Vite), D3.js, Tailwind CSS, and FastAPI, empowering 500+ researchers to interpret transformer behavior across BERT, RoBERTa, DistilBERT, and TinyBERT. Implemented raw, rollout, and flow-based attention visualizations with token masking and word replacement analysis, reducing model debugging time by 40%.",
      technologies: ["React.js", "FastAPI", "D3.js", "Tailwind CSS", "Python", "JavaScript", "Vercel", "Hugging Face", "PyTorch", "NumPy", "Pandas", "Scikit-learn", "Docker", "Transformers"],
      link: "https://github.com/Team-Lasso/bert-attention-visualizer",
      liveLink: "https://bert-attention-visualizer.vercel.app/",
      featured: true,
      impact: "500+ researchers, 40% debugging time reduction",
      category: "AI/ML Research"
    },
    {
      title: "P4SBU Parking System",
      description: "A full-stack parking management system for Stony Brook University, optimizing space allocation using Dijkstra's algorithm to reduce search time by 37%. Features real-time navigation with Google Maps API and secure payments via Stripe API, processing 200+ transactions monthly with a 98% success rate.",
      technologies: ["React.js", "Express.js", "MongoDB", "JavaScript", "Mapbox API", "Heroku", "GitHub Actions", "Stripe API"],
      link: "https://github.com/antenmanuuel/p4sbu-sbu11",
      liveLink: "https://p4sbu-parking-app-8897a44819c2.herokuapp.com/",
      featured: true,
      impact: "37% search time reduction, 200+ monthly transactions",
      category: "Full-Stack Application"
    }
  ];

  const otherProjects = [
    {
      title: "Medical360",
      description: "A hospital management tool for real-time resource tracking and staff coordination. Features instant updates with Socket.IO, deployed on Heroku using CI/CD pipelines for seamless updates and high reliability.",
      technologies: ["React.js", "Express.js", "MongoDB", "Node.js", "Socket.io", "Heroku", "GitHub CI/CD", "Tailwind CSS", "JavaScript", "Material-UI"],
      link: "https://github.com/antenmanuuel/Medical360",
      liveLink: "https://medical360-d65d823d7d75.herokuapp.com/",
      impact: "Real-time hospital resource management",
      category: "Healthcare Tech"
    },
    {
      title: "Dev Collab Net",
      description: "A StackOverflow-inspired platform with reputation scoring, user profiles, tagging, and comments to foster community engagement. Features a scalable RESTful API for fast interactions and secure user authentication with bcrypt and custom middleware.",
      technologies: ["React.js", "Express.js", "MongoDB", "Node.js", "JavaScript", "Tailwind CSS", "Material-UI"],
      link: "https://github.com/antenmanuuel/DevCollabNet",
      impact: "Community-driven developer platform",
      category: "Social Platform"
    }
  ];

  const ProjectCard = ({ project, featured = false }) => (
    <Card className={`group relative bg-card/50 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-border/50 hover:-translate-y-2 ${featured ? 'lg:col-span-2' : ''}`}>
      {/* Featured badge */}
      {featured && (
        <div className="absolute top-6 right-6 z-20">
          <Badge className="bg-primary text-primary-foreground flex items-center gap-1">
            <Star className="w-3 h-3" />
            Featured
          </Badge>
        </div>
      )}

      {/* Category badge */}
      <div className="absolute top-6 left-6 z-20">
        <Badge variant="outline" className="bg-background/80 backdrop-blur-sm">
          {project.category}
        </Badge>
      </div>

      {/* Project Header */}
      <div className="relative p-8 bg-gradient-to-br from-primary/10 to-primary/5 group-hover:from-primary/20 group-hover:to-primary/10 transition-all duration-500">
        <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent opacity-20" />
        <div className="relative z-10 pt-8">
          <h3 className={`${featured ? 'text-3xl lg:text-4xl' : 'text-2xl lg:text-3xl'} font-bold text-foreground mb-3 group-hover:text-foreground/80 transition-colors`}>
            {project.title}
          </h3>
          {project.impact && (
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/20 text-accent-foreground rounded-full text-sm font-medium mb-4">
              <span className="w-2 h-2 bg-accent rounded-full animate-pulse"></span>
              {project.impact}
            </div>
          )}
        </div>
      </div>

      {/* Project Content */}
      <CardContent className="p-8 transform transition-all duration-500 group-hover:scale-[1.02]">
        <p className={`text-muted-foreground mb-6 ${featured ? 'text-lg' : 'text-base'} leading-relaxed transition-colors group-hover:text-foreground`}>
          {project.description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mb-8">
          {project.technologies.map((tech, techIndex) => (
            <span
              key={techIndex}
              className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium animate-fade-in hover:bg-primary/20 transition-all duration-300 hover:scale-105"
              style={{
                animationDelay: `${techIndex * 100}ms`,
              }}
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Project Links */}
        <div className="flex flex-wrap gap-4">
          <a
            href={project.link}
            className="inline-flex items-center gap-2 px-6 py-3 bg-foreground text-background rounded-lg font-medium group/link relative overflow-hidden transition-all duration-300 hover:scale-105"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github className="w-5 h-5 transition-transform group-hover/link:rotate-12 duration-300" />
            <span>View Code</span>
            <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover/link:translate-x-[100%] transition-transform duration-700 skew-x-12" />
          </a>

          {project.liveLink && (
            <a
              href={project.liveLink}
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium group/link relative overflow-hidden transition-all duration-300 hover:scale-105"
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink className="w-5 h-5 transition-transform group-hover/link:scale-110 duration-300" />
              <span>Live Demo</span>
              <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover/link:translate-x-[100%] transition-transform duration-700 skew-x-12" />
            </a>
          )}
        </div>
      </CardContent>

      {/* Background Effect */}
      <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </Card>
  );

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
            Showcasing full-stack development, AI research, and system optimization through real-world applications
          </p>
        </div>

        {/* Featured Projects */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={index} project={project} featured={true} />
          ))}
        </div>

        {/* Other Projects */}
        <div className="space-y-8">
          <div className="text-center">
            <h3 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">
              Other Notable Projects
            </h3>
            <p className="text-muted-foreground">
              Additional projects demonstrating diverse technical skills
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {otherProjects.map((project, index) => (
              <ProjectCard key={index} project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;