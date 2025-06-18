import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Code2, 
  Database, 
  Wrench, 
  Brain, 
  Palette, 
  Server,
  Globe,
  Smartphone,
  Cloud,
  GitBranch
} from 'lucide-react';

const Skills = () => {
  const skillCategories = {
    languages: {
      title: "Programming Languages",
      icon: Code2,
      color: "from-blue-500/20 to-cyan-500/20",
      skills: [
        { name: "Python", level: 95, icon: "🐍" },
        { name: "JavaScript", level: 90, icon: "⚡" },
        { name: "TypeScript", level: 85, icon: "📘" },
        { name: "Java", level: 85, icon: "☕" },
        { name: "C", level: 80, icon: "⚙️" },
        { name: "C++", level: 80, icon: "🔧" },
        { name: "HTML", level: 90, icon: "🌐" },
        { name: "CSS3", level: 90, icon: "🎨" },
        { name: "SQL", level: 85, icon: "🗃️" }
      ]
    },
    frameworks: {
      title: "Frameworks & Libraries",
      icon: Server,
      color: "from-green-500/20 to-emerald-500/20",
      skills: [
        { name: "React.js", level: 95, icon: "⚛️" },
        { name: "Node.js", level: 90, icon: "🟢" },
        { name: "Express.js", level: 85, icon: "🚀" },
        { name: "FastAPI", level: 88, icon: "⚡" },
        { name: "Spring Boot", level: 80, icon: "🍃" }
      ]
    },
    databases: {
      title: "Databases",
      icon: Database,
      color: "from-purple-500/20 to-pink-500/20",
      skills: [
        { name: "MongoDB", level: 90, icon: "🍃" },
        { name: "Oracle DB", level: 80, icon: "🔴" },
        { name: "PostgreSQL", level: 85, icon: "🐘" }
      ]
    },
    tools: {
      title: "Tools & Platforms",
      icon: Wrench,
      color: "from-orange-500/20 to-red-500/20",
      skills: [
        { name: "Git", level: 95, icon: "🐙" },
        { name: "Docker", level: 85, icon: "🐳" },
        { name: "Postman", level: 90, icon: "📮" },
        { name: "Heroku", level: 85, icon: "💜" },
        { name: "Monday.com", level: 80, icon: "📊" },
        { name: "Microsoft Azure", level: 75, icon: "☁️" },
        { name: "Google Cloud Platform", level: 75, icon: "🌤️" },
        { name: "Vercel", level: 90, icon: "▲" }
      ]
    },
    ml: {
      title: "Machine Learning",
      icon: Brain,
      color: "from-indigo-500/20 to-purple-500/20",
      skills: [
        { name: "PyTorch", level: 90, icon: "🔥" },
        { name: "NumPy", level: 92, icon: "🔢" },
        { name: "Pandas", level: 92, icon: "🐼" },
        { name: "Scikit-learn", level: 88, icon: "📊" },
        { name: "Transformers", level: 85, icon: "🤖" },
        { name: "Hugging Face", level: 85, icon: "🤗" }
      ]
    },
    other: {
      title: "Other Technologies",
      icon: Palette,
      color: "from-pink-500/20 to-rose-500/20",
      skills: [
        { name: "D3.js", level: 85, icon: "📊" },
        { name: "Mapbox API", level: 80, icon: "🗺️" },
        { name: "Stripe API", level: 75, icon: "💳" },
        { name: "Socket.io", level: 85, icon: "🔌" },
        { name: "GitHub Actions", level: 80, icon: "⚙️" },
        { name: "Tailwind CSS", level: 95, icon: "🎨" },
        { name: "Material-UI", level: 85, icon: "📱" }
      ]
    }
  };

  return (
    <section id="skills" className="section-padding bg-gradient-to-b from-background via-muted/30 to-background relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-grid-white/[0.02] pointer-events-none" />
      <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 right-1/3 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="container mx-auto relative z-10">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2 text-sm font-medium">
            Technical Expertise
          </Badge>
          <h2 className="text-4xl lg:text-6xl font-bold bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent mb-6">
            Skills & Technologies
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            A comprehensive toolkit built through academic studies, research, and hands-on experience
          </p>
        </div>

        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-12 max-w-md mx-auto">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="detailed">Detailed</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Object.entries(skillCategories).map(([key, category]) => (
                <Card key={key} className="group relative overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm hover:bg-card/80 transition-all duration-300 hover:scale-105">
                  <CardHeader className="pb-4">
                    <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                    <div className="relative z-10 flex items-center gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <category.icon className="w-6 h-6 text-primary" />
                      </div>
                      <CardTitle className="text-lg font-semibold">{category.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="relative z-10">
                    <div className="flex flex-wrap gap-2">
                      {category.skills.slice(0, 4).map((skill, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {skill.icon} {skill.name}
                        </Badge>
                      ))}
                      {category.skills.length > 4 && (
                        <Badge variant="outline" className="text-xs">
                          +{category.skills.length - 4} more
                        </Badge>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="detailed" className="space-y-12">
            {Object.entries(skillCategories).map(([key, category]) => (
              <Card key={key} className="relative overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-primary/10 rounded-lg">
                      <category.icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-2xl font-bold">{category.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {category.skills.map((skill, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium flex items-center gap-2">
                            <span>{skill.icon}</span>
                            {skill.name}
                          </span>
                          <span className="text-sm text-muted-foreground">{skill.level}%</span>
                        </div>
                        <Progress value={skill.level} className="h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

export default Skills;