import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExternalLink, Github, Star, TrendingUp } from 'lucide-react';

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
      color: "from-blue-500 to-cyan-500"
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
      color: "from-green-500 to-emerald-500"
    },
    {
      title: "Medical360",
      description: "A hospital management tool for real-time resource tracking and staff coordination. Features instant updates with Socket.IO, deployed on Heroku using CI/CD pipelines for seamless updates and high reliability.",
      technologies: ["React.js", "Express.js", "MongoDB", "Node.js", "Socket.io", "Heroku", "GitHub CI/CD", "Tailwind CSS", "JavaScript", "Material-UI"],
      link: "https://github.com/antenmanuuel/Medical360",
      liveLink: "https://medical360-d65d823d7d75.herokuapp.com/",
      impact: "Real-time hospital resource management",
      category: "Healthcare Tech",
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "Dev Collab Net",
      description: "A StackOverflow-inspired platform with reputation scoring, user profiles, tagging, and comments to foster community engagement. Features a scalable RESTful API for fast interactions and secure user authentication with bcrypt and custom middleware.",
      technologies: ["React.js", "Express.js", "MongoDB", "Node.js", "JavaScript", "Tailwind CSS", "Material-UI"],
      link: "https://github.com/antenmanuuel/DevCollabNet",
      impact: "Community-driven developer platform",
      category: "Social Platform",
      color: "from-orange-500 to-red-500"
    }
  ];

  const ProjectCard = ({ project, featured = false }) => (
    <Card className={`group bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 ${featured ? 'lg:col-span-2' : ''}`}>
      {/* Featured badge */}
      {featured && (
        <div className="absolute top-6 right-6 z-20">
          <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white flex items-center gap-1 px-3 py-1">
            <Star className="w-3 h-3" />
            Featured
          </Badge>
        </div>
      )}

      {/* Category badge */}
      <div className="absolute top-6 left-6 z-20">
        <Badge className="bg-white/90 dark:bg-slate-800/90 text-slate-700 dark:text-slate-300 backdrop-blur-sm border border-slate-200 dark:border-slate-600">
          {project.category}
        </Badge>
      </div>

      {/* Project Header */}
      <div className={`relative p-8 bg-gradient-to-br ${project.color} text-white`}>
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative z-10 pt-8">
          <h3 className={`${featured ? 'text-3xl lg:text-4xl' : 'text-2xl lg:text-3xl'} font-bold mb-3`}>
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
        <p className={`text-slate-600 dark:text-slate-400 mb-6 ${featured ? 'text-lg' : 'text-base'} leading-relaxed`}>
          {project.description}
        </p>

        {/* Technologies */}
        <div className="flex flex-wrap gap-2 mb-8">
          {project.technologies.map((tech, techIndex) => (
            <span
              key={techIndex}
              className="bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-3 py-1 rounded-full text-sm font-medium hover:bg-slate-200 dark:hover:bg-slate-600 transition-all duration-300 hover:scale-105"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Project Links */}
        <div className="flex flex-wrap gap-4">
          <Button asChild className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100">
            <a href={project.link} target="_blank" rel="noopener noreferrer">
              <Github className="w-5 h-5 mr-2" />
              View Code
            </a>
          </Button>

          {project.liveLink && (
            <Button asChild variant="outline" className="border-2 border-slate-300 dark:border-slate-600 hover:border-slate-400 dark:hover:border-slate-500">
              <a href={project.liveLink} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-5 h-5 mr-2" />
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
    <section id="projects" className="py-20 bg-white dark:bg-slate-900 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 px-4 py-2">
            Portfolio
          </Badge>
          <h2 className="text-4xl lg:text-6xl font-black mb-6">
            <span className="text-slate-900 dark:text-white">Featured </span>
            <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">Projects</span>
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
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
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
              Other Notable Projects
            </h3>
            <p className="text-slate-600 dark:text-slate-400">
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