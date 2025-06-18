import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExternalLink, Github, Star, TrendingUp, Zap } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "BERT Attention Visualizer",
      description: "Built a full-stack attention visualizer using React (Vite), D3.js, Tailwind CSS, and FastAPI, empowering 500+ researchers to interpret transformer behavior across BERT, RoBERTa, DistilBERT, and TinyBERT. Implemented raw, rollout, and flow-based attention visualizations with token masking and word replacement analysis, reducing model debugging time by 40%.",
      technologies: ["React.js", "FastAPI", "D3.js", "Tailwind CSS", "Python", "JavaScript", "Vercel", "Hugging Face", "PyTorch", "NumPy", "Pandas", "Scikit-learn", "Docker", "Transformers"],
      link: "https://github.com/Team-Lasso/bert-attention-visualizer",
      liveLink: "https://bert-attention-visualizer.vercel.app/",
      featured: true,
      impact: "500+ researchers, 40% debugging time reduction",
      category: "AI/ML Research",
      color: "from-blue-500 to-blue-600"
    },
    {
      title: "P4SBU Parking System",
      description: "A full-stack parking management system for Stony Brook University, optimizing space allocation using Dijkstra's algorithm to reduce search time by 37%. Features real-time navigation with Google Maps API and secure payments via Stripe API, processing 200+ transactions monthly with a 98% success rate.",
      technologies: ["React.js", "Express.js", "MongoDB", "JavaScript", "Mapbox API", "Heroku", "GitHub Actions", "Stripe API"],
      link: "https://github.com/antenmanuuel/p4sbu-sbu11",
      liveLink: "https://p4sbu-parking-app-8897a44819c2.herokuapp.com/",
      featured: true,
      impact: "37% search time reduction, 200+ monthly transactions",
      category: "Full-Stack Application",
      color: "from-blue-600 to-blue-700"
    },
    {
      title: "Medical360",
      description: "A hospital management tool for real-time resource tracking and staff coordination. Features instant updates with Socket.IO, deployed on Heroku using CI/CD pipelines for seamless updates and high reliability.",
      technologies: ["React.js", "Express.js", "MongoDB", "Node.js", "Socket.io", "Heroku", "GitHub CI/CD", "Tailwind CSS", "JavaScript", "Material-UI"],
      link: "https://github.com/antenmanuuel/Medical360",
      liveLink: "https://medical360-d65d823d7d75.herokuapp.com/",
      impact: "Real-time hospital resource management",
      category: "Healthcare Tech",
      color: "from-blue-700 to-blue-800"
    },
    {
      title: "Dev Collab Net",
      description: "A StackOverflow-inspired platform with reputation scoring, user profiles, tagging, and comments to foster community engagement. Features a scalable RESTful API for fast interactions and secure user authentication with bcrypt and custom middleware.",
      technologies: ["React.js", "Express.js", "MongoDB", "Node.js", "JavaScript", "Tailwind CSS", "Material-UI"],
      link: "https://github.com/antenmanuuel/DevCollabNet",
      impact: "Community-driven developer platform",
      category: "Social Platform",
      color: "from-blue-800 to-blue-900"
    }
  ];

  const ProjectCard = ({ project, featured = false }) => (
    <Card className={`card-interactive group overflow-hidden ${featured ? 'lg:col-span-2' : ''}`}>
      {/* Featured badge */}
      {featured && (
        <div className="absolute top-6 right-6 z-20">
          <Badge className="bg-gradient-to-r from-blue-500 to-blue-700 text-white flex items-center gap-1 px-3 py-1">
            <Star className="w-3 h-3" />
            Featured
          </Badge>
        </div>
      )}

      {/* Category badge */}
      <div className="absolute top-6 left-6 z-20">
        <Badge className="glass text-medium-contrast backdrop-blur-sm border border-white/30 dark:border-slate-600/30">
          {project.category}
        </Badge>
      </div>

      {/* Project Header */}
      <div className={`relative p-8 bg-gradient-to-br ${project.color} text-white overflow-hidden`}>
        <div className="absolute inset-0 bg-black/10" />
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl transform translate-x-16 -translate-y-16" />
        <div className="relative z-10 pt-8">
          <h3 className={`${featured ? 'text-3xl lg:text-4xl' : 'text-2xl lg:text-3xl'} font-bold mb-4`}>
            {project.title}
          </h3>
          {project.impact && (
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium mb-4">
              <TrendingUp className="w-4 h-4" />
              {project.impact}
            </div>
          )}
        </div>
      </div>

      {/* Project Content */}
      <CardContent className="p-8">
        <p className={`text-medium-contrast mb-6 ${featured ? 'text-lg' : 'text-base'} leading-relaxed`}>
          {project.description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mb-8">
          {project.technologies.map((tech, techIndex) => (
            <span
              key={techIndex}
              className="bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-3 py-1 rounded-full text-sm font-medium hover:bg-blue-100 dark:hover:bg-blue-900/30 hover:text-blue-700 dark:hover:text-blue-300 transition-all duration-300 hover:scale-105"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Project Links */}
        <div className="flex flex-wrap gap-4">
          <Button asChild className="btn-primary group">
            <a href={project.link} target="_blank" rel="noopener noreferrer">
              <Github className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
              View Code
            </a>
          </Button>

          {project.liveLink && (
            <Button asChild className="btn-secondary group">
              <a href={project.liveLink} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-5 h-5 mr-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                Live Demo
              </a>
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );

  const featuredProjects = projects.filter(p => p.featured);
  const otherProjects = projects.filter(p => !p.featured);

  return (
    <section id="projects" className="section-padding bg-gradient-to-br from-slate-50 to-white dark:from-slate-900 dark:to-slate-800 noise-texture">
      <div className="container-padding">
        <div className="text-center mb-20 animate-fade-in-up">
          <Badge className="mb-6 bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 px-6 py-2 text-sm font-medium">
            Portfolio
          </Badge>
          <h2 className="text-heading-1 text-high-contrast mb-6">
            Featured{' '}
            <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <p className="text-body-large text-medium-contrast max-w-3xl mx-auto">
            Showcasing full-stack development, AI research, and system optimization through real-world applications
          </p>
        </div>

        {/* Featured Projects */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
          {featuredProjects.map((project, index) => (
            <div key={index} className="animate-fade-in-up" style={{ animationDelay: `${index * 0.2}s` }}>
              <ProjectCard project={project} featured={true} />
            </div>
          ))}
        </div>

        {/* Other Projects */}
        <div className="space-y-12">
          <div className="text-center animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-heading-3 text-high-contrast">Other Notable Projects</h3>
            </div>
            <p className="text-body text-medium-contrast">
              Additional projects demonstrating diverse technical skills
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {otherProjects.map((project, index) => (
              <div key={index} className="animate-fade-in-up" style={{ animationDelay: `${(index + 2) * 0.2}s` }}>
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;