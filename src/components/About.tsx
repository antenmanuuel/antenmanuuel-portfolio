import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Code, Brain, Users, Award } from 'lucide-react';

const About = () => {
  const stats = [
    { label: "Years of Experience", value: "3+", icon: Code },
    { label: "Projects Completed", value: "15+", icon: Award },
    { label: "Technologies Mastered", value: "20+", icon: Brain },
    { label: "Team Collaborations", value: "10+", icon: Users },
  ];

  const highlights = [
    {
      title: "Academic Excellence",
      description: "Computer Science graduate from Stony Brook University with a focus on AI and machine learning research.",
      icon: "🎓",
      color: "from-blue-500/20 to-cyan-500/20"
    },
    {
      title: "Research Impact",
      description: "Built attention visualizer tools that improved model debugging efficiency by 40% for 500+ researchers.",
      icon: "🔬",
      color: "from-purple-500/20 to-pink-500/20"
    },
    {
      title: "Industry Experience",
      description: "Software engineering intern at Walgreens, developing enterprise solutions that saved $30K in licensing costs.",
      icon: "💼",
      color: "from-green-500/20 to-emerald-500/20"
    },
    {
      title: "Technical Leadership",
      description: "Led development of full-stack applications with modern technologies and best practices.",
      icon: "🚀",
      color: "from-orange-500/20 to-red-500/20"
    }
  ];

  const skills = {
    technical: ["Machine Learning", "Full-Stack Development", "System Design", "Data Structures & Algorithms"],
    tools: ["React/Next.js", "Python/FastAPI", "Node.js/Express", "MongoDB/PostgreSQL"],
    soft: ["Problem Solving", "Team Leadership", "Communication", "Project Management"]
  };

  return (
    <section id="about" className="section-padding bg-gradient-to-b from-background via-muted/30 to-background relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-grid-white/[0.02] pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="container mx-auto relative z-10">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2 text-sm font-medium">
            About Me
          </Badge>
          <h2 className="text-4xl lg:text-6xl font-bold bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent mb-6">
            Crafting Digital Experiences
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            I'm a passionate software engineer who bridges the gap between cutting-edge research and practical applications, 
            creating solutions that make a meaningful impact.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <Card key={index} className="group relative overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm hover:bg-card/80 transition-all duration-300">
              <CardContent className="p-6 text-center">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <stat.icon className="w-8 h-8 mx-auto mb-3 text-primary group-hover:scale-110 transition-transform duration-300" />
                <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground font-medium">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Profile Image */}
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-primary/30 to-accent/30 rounded-2xl blur-2xl opacity-30 group-hover:opacity-50 transition-opacity duration-700" />
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-sm border border-border/50 p-4">
              <div className="relative h-full rounded-xl overflow-hidden">
                <img
                  src="/images/me.jpeg"
                  alt="About Me"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=600";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
              </div>
            </div>
          </div>

          {/* Content Tabs */}
          <div className="space-y-8">
            <Tabs defaultValue="story" className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-8">
                <TabsTrigger value="story">My Story</TabsTrigger>
                <TabsTrigger value="skills">Skills</TabsTrigger>
                <TabsTrigger value="highlights">Highlights</TabsTrigger>
              </TabsList>
              
              <TabsContent value="story" className="space-y-6">
                <div className="prose prose-lg max-w-none">
                  <p className="text-muted-foreground leading-relaxed">
                    My journey in computer science began with a fascination for how technology can solve real-world problems. 
                    As a recent graduate from Stony Brook University, I've had the privilege of working on cutting-edge research 
                    in machine learning while gaining practical experience in the industry.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    From developing attention visualization tools for transformer models to building enterprise-level applications 
                    at Walgreens, I've consistently focused on creating solutions that are both technically sophisticated and 
                    practically valuable. My passion lies in the intersection of AI research and software engineering.
                  </p>
                </div>
              </TabsContent>
              
              <TabsContent value="skills" className="space-y-6">
                <div className="space-y-6">
                  {Object.entries(skills).map(([category, items]) => (
                    <div key={category}>
                      <h4 className="text-lg font-semibold mb-3 capitalize text-foreground">
                        {category === 'soft' ? 'Soft Skills' : category === 'technical' ? 'Technical Skills' : 'Tools & Technologies'}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {items.map((skill, index) => (
                          <Badge key={index} variant="secondary" className="px-3 py-1 text-sm">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="highlights" className="space-y-4">
                {highlights.map((highlight, index) => (
                  <Card key={index} className="group relative overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm hover:bg-card/80 transition-all duration-300">
                    <CardContent className="p-6">
                      <div className={`absolute inset-0 bg-gradient-to-br ${highlight.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                      <div className="relative z-10 flex items-start gap-4">
                        <div className="text-2xl">{highlight.icon}</div>
                        <div>
                          <h4 className="text-lg font-semibold text-foreground mb-2">{highlight.title}</h4>
                          <p className="text-muted-foreground">{highlight.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Club Involvement Section */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4 px-4 py-2 text-sm font-medium">
              Community Involvement
            </Badge>
            <h3 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
              Building Communities
            </h3>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="group relative overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm hover:bg-card/80 transition-all duration-300">
              <CardContent className="p-8">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-primary/10 rounded-full">
                      <Code className="w-6 h-6 text-primary" />
                    </div>
                    <h4 className="text-xl font-semibold text-foreground">Stony Brook Computing Society</h4>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    Active member collaborating on coding challenges, hackathon projects, and knowledge-sharing workshops. 
                    Contributed to building a supportive community for CS students and organizing technical events.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="group relative overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm hover:bg-card/80 transition-all duration-300">
              <CardContent className="p-8">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-accent/10 rounded-full">
                      <Brain className="w-6 h-6 text-accent" />
                    </div>
                    <h4 className="text-xl font-semibold text-foreground">Artificial Intelligence Club</h4>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    Explored cutting-edge AI developments through hands-on projects in computer vision and NLP. 
                    Engaged with industry speakers and contributed to research discussions on attention mechanisms.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;