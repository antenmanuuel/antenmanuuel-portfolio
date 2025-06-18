import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Code, Brain, Users, Award, Target, Lightbulb, BookOpen, Coffee, Zap, Rocket } from 'lucide-react';

const About = () => {
  const stats = [
    { label: "Years Experience", value: "3+", icon: Code, color: "text-blue-600" },
    { label: "Projects Built", value: "15+", icon: Rocket, color: "text-purple-600" },
    { label: "Technologies", value: "20+", icon: Brain, color: "text-emerald-600" },
    { label: "Collaborations", value: "10+", icon: Users, color: "text-orange-600" },
  ];

  const interests = [
    { name: "Frontend Development", icon: "🎨", desc: "React, Next.js, TypeScript", color: "from-blue-500 to-cyan-500" },
    { name: "Backend Development", icon: "⚙️", desc: "Node.js, Python, APIs", color: "from-emerald-500 to-teal-500" },
    { name: "AI/ML Research", icon: "🧠", desc: "Transformers, NLP", color: "from-purple-500 to-pink-500" },
    { name: "System Design", icon: "🏗️", desc: "Scalable architectures", color: "from-orange-500 to-red-500" },
    { name: "Open Source", icon: "🌟", desc: "Community contributions", color: "from-indigo-500 to-purple-500" },
    { name: "Problem Solving", icon: "🧩", desc: "Algorithm optimization", color: "from-green-500 to-emerald-500" }
  ];

  return (
    <section id="about" className="section-padding bg-gradient-to-br from-slate-50 to-white dark:from-slate-900 dark:to-slate-800 noise-texture">
      <div className="container-padding">
        {/* Section Header */}
        <div className="text-center mb-20 animate-fade-in-up">
          <Badge className="mb-6 bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 px-6 py-2 text-sm font-medium">
            About Me
          </Badge>
          <h2 className="text-heading-1 text-high-contrast mb-6">
            Building the{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Future
            </span>
          </h2>
          <p className="text-body-large text-medium-contrast max-w-3xl mx-auto">
            Passionate about creating innovative software solutions that bridge cutting-edge technology with real-world impact.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          {stats.map((stat, index) => (
            <Card key={index} className="card-interactive text-center group">
              <CardContent className="p-8">
                <div className={`w-12 h-12 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-800 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <div className="text-3xl font-bold text-high-contrast mb-2">{stat.value}</div>
                <div className="text-caption font-medium">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-20 items-center mb-20">
          {/* Profile Image */}
          <div className="relative animate-slide-in-left">
            <div className="absolute -inset-6 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-3xl blur-2xl" />
            <div className="relative card-elevated p-8">
              <div className="aspect-square rounded-2xl overflow-hidden">
                <img
                  src="/images/me.jpeg"
                  alt="About Me"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=600";
                  }}
                />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-8 animate-slide-in-right">
            {/* Story */}
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-heading-3 text-high-contrast">My Story</h3>
              </div>
              
              <div className="space-y-4 text-body text-medium-contrast leading-relaxed">
                <p>
                  I'm a recent Computer Science graduate from{' '}
                  <span className="font-semibold text-blue-600 dark:text-blue-400">Stony Brook University</span>{' '}
                  with a genuine passion for technology and problem-solving. What excites me most is the intersection of AI research and practical software development.
                </p>
                <p>
                  During my time at university, I've had the opportunity to work on research projects involving transformer 
                  models and attention mechanisms, while also gaining real-world experience through internships at companies like Walgreens.
                </p>
                <p>
                  I'm actively seeking opportunities in{' '}
                  <span className="font-semibold text-purple-600 dark:text-purple-400">full-stack development</span>,{' '}
                  <span className="font-semibold text-emerald-600 dark:text-emerald-400">frontend/backend roles</span>, or{' '}
                  <span className="font-semibold text-orange-600 dark:text-orange-400">AI-based positions</span>{' '}
                  where I can contribute to meaningful projects.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Interests Grid */}
        <div className="space-y-8 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <Target className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-heading-3 text-high-contrast">What I Do</h3>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {interests.map((interest, index) => (
              <Card key={index} className="card-interactive group overflow-hidden">
                <CardContent className="p-6">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${interest.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <span className="text-2xl">{interest.icon}</span>
                  </div>
                  <h4 className="text-lg font-semibold text-high-contrast mb-2">{interest.name}</h4>
                  <p className="text-caption">{interest.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Community Section */}
        <div className="mt-20 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                <Users className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-heading-3 text-high-contrast">Community Involvement</h3>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="card-interactive">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                    <Code className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-high-contrast">Stony Brook Computing Society</h4>
                </div>
                <p className="text-body text-medium-contrast leading-relaxed">
                  Active member collaborating on coding challenges, hackathon projects, and knowledge-sharing workshops. 
                  Contributed to building a supportive community for CS students.
                </p>
              </CardContent>
            </Card>

            <Card className="card-interactive">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                    <Brain className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-xl font-bold text-high-contrast">Artificial Intelligence Club</h4>
                </div>
                <p className="text-body text-medium-contrast leading-relaxed">
                  Explored cutting-edge AI developments through hands-on projects in computer vision and NLP. 
                  Engaged with industry speakers and research discussions.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;