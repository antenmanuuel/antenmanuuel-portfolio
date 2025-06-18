import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Code, Brain, Users, Award, Target, Lightbulb } from 'lucide-react';

const About = () => {
  const stats = [
    { label: "Years of Experience", value: "3+", icon: Code },
    { label: "Projects Completed", value: "15+", icon: Award },
    { label: "Technologies Mastered", value: "20+", icon: Brain },
    { label: "Team Collaborations", value: "10+", icon: Users },
  ];

  const highlights = [
    {
      title: "Full-Stack Development",
      description: "Passionate about building end-to-end applications, from React frontends to Node.js/Python backends, with expertise in both web and mobile technologies.",
      icon: "💻",
      color: "from-blue-500/20 to-cyan-500/20"
    },
    {
      title: "AI & Machine Learning",
      description: "Deep interest in AI research and applications, with hands-on experience in transformer models, attention mechanisms, and practical ML implementations.",
      icon: "🤖",
      color: "from-purple-500/20 to-pink-500/20"
    },
    {
      title: "Problem Solver",
      description: "Love tackling complex challenges, whether it's optimizing algorithms, debugging systems, or designing scalable architectures.",
      icon: "🧩",
      color: "from-green-500/20 to-emerald-500/20"
    },
    {
      title: "Continuous Learner",
      description: "Always exploring new technologies and methodologies to stay current with industry trends and best practices.",
      icon: "📚",
      color: "from-orange-500/20 to-red-500/20"
    }
  ];

  const interests = [
    { name: "Frontend Development", icon: "🎨", description: "React, Next.js, TypeScript" },
    { name: "Backend Development", icon: "⚙️", description: "Node.js, Python, APIs" },
    { name: "Full-Stack Projects", icon: "🔄", description: "End-to-end solutions" },
    { name: "AI/ML Applications", icon: "🧠", description: "Research & practical AI" },
    { name: "System Design", icon: "🏗️", description: "Scalable architectures" },
    { name: "Open Source", icon: "🌟", description: "Contributing to community" }
  ];

  return (
    <section id="about" className="section-padding bg-gradient-to-b from-background via-muted/20 to-background relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-grid-white/[0.02] pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="container mx-auto relative z-10">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2 text-sm font-medium">
            About Me
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent mb-6">
            Building the Future
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            I'm passionate about creating innovative software solutions that bridge cutting-edge technology with real-world impact.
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
                <TabsTrigger value="interests">Interests</TabsTrigger>
                <TabsTrigger value="highlights">What I Do</TabsTrigger>
              </TabsList>
              
              <TabsContent value="story" className="space-y-6">
                <div className="prose prose-lg max-w-none">
                  <p className="text-muted-foreground leading-relaxed">
                    I'm a recent Computer Science graduate from Stony Brook University with a genuine passion for technology 
                    and problem-solving. What excites me most is the intersection of AI research and practical software development.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    During my time at university, I've had the opportunity to work on research projects involving transformer 
                    models and attention mechanisms, while also gaining real-world experience through internships. I love building 
                    things that people actually use and find valuable.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    I'm actively seeking opportunities in <span className="text-primary font-medium">full-stack development</span>, 
                    <span className="text-accent font-medium"> frontend/backend roles</span>, or 
                    <span className="text-primary font-medium"> AI-based positions</span> where I can contribute to meaningful projects 
                    and continue growing as a developer.
                  </p>
                </div>
              </TabsContent>
              
              <TabsContent value="interests" className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {interests.map((interest, index) => (
                    <Card key={index} className="group relative overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm hover:bg-card/80 transition-all duration-300">
                      <CardContent className="p-4">
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        <div className="relative z-10 flex items-center gap-3">
                          <div className="text-2xl">{interest.icon}</div>
                          <div>
                            <h4 className="font-semibold text-foreground">{interest.name}</h4>
                            <p className="text-sm text-muted-foreground">{interest.description}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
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
            <h3 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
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

        {/* Photo Gallery Section */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h4 className="text-xl font-semibold mb-6 text-foreground">Life in Snapshots</h4>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {/* Walgreens Internship image */}
            <div className="relative group transform transition-all duration-300 hover:-rotate-2 hover:z-10">
              <div className="bg-card shadow-lg p-3 pb-8 rounded-sm">
                <div className="relative aspect-[4/5] overflow-hidden mb-2">
                  <img
                    src="/images/walgreens-placeholder.jpg"
                    alt="Walgreens Internship"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = "https://images.unsplash.com/photo-1587019158091-1a103c5dd17f?q=80&w=400";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <p className="text-center text-sm text-foreground font-medium">Walgreens Internship</p>
              </div>
              <div className="absolute inset-0 -z-10 transform rotate-3 bg-primary/5 rounded-sm"></div>
            </div>

            {/* Travel image */}
            <div className="relative group transform transition-all duration-300 hover:rotate-2 hover:z-10">
              <div className="bg-card shadow-lg p-3 pb-8 rounded-sm">
                <div className="relative aspect-[4/5] overflow-hidden mb-2">
                  <img
                    src="/images/travel.jpg"
                    alt="Traveling"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = "https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?q=80&w=400";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <p className="text-center text-sm text-foreground font-medium">Traveling</p>
              </div>
              <div className="absolute inset-0 -z-10 transform -rotate-2 bg-primary/5 rounded-sm"></div>
            </div>

            {/* Campus image */}
            <div className="relative group transform transition-all duration-300 hover:-rotate-2 hover:z-10">
              <div className="bg-card shadow-lg p-3 pb-8 rounded-sm">
                <div className="relative aspect-[4/5] overflow-hidden mb-2">
                  <img
                    src="/images/stony-brook-campus-aerial.jpg"
                    alt="Stony Brook Campus"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = "https://live.staticflickr.com/65535/48016318812_2b5f2d9e22_b.jpg";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <p className="text-center text-sm text-foreground font-medium">Campus in Autumn</p>
              </div>
              <div className="absolute inset-0 -z-10 transform rotate-1 bg-primary/5 rounded-sm"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;