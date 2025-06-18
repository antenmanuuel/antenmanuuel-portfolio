import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Code, Brain, Users, Award, Target, Lightbulb, BookOpen, Coffee } from 'lucide-react';

const About = () => {
  const stats = [
    { label: "Years Experience", value: "3+", icon: Code, color: "text-blue-600" },
    { label: "Projects Built", value: "15+", icon: Award, color: "text-purple-600" },
    { label: "Technologies", value: "20+", icon: Brain, color: "text-indigo-600" },
    { label: "Collaborations", value: "10+", icon: Users, color: "text-green-600" },
  ];

  const interests = [
    { name: "Frontend Development", icon: "🎨", desc: "React, Next.js, TypeScript" },
    { name: "Backend Development", icon: "⚙️", desc: "Node.js, Python, APIs" },
    { name: "AI/ML Research", icon: "🧠", desc: "Transformers, NLP" },
    { name: "System Design", icon: "🏗️", desc: "Scalable architectures" },
    { name: "Open Source", icon: "🌟", desc: "Community contributions" },
    { name: "Problem Solving", icon: "🧩", desc: "Algorithm optimization" }
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-slate-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-purple-50/50 dark:from-slate-800/50 dark:to-slate-700/50"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 px-4 py-2">
            About Me
          </Badge>
          <h2 className="text-4xl lg:text-6xl font-black mb-6">
            <span className="text-slate-900 dark:text-white">Building the </span>
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Future</span>
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
            Passionate about creating innovative software solutions that bridge cutting-edge technology with real-world impact.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <Card key={index} className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200 dark:border-slate-700 hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <CardContent className="p-6 text-center">
                <stat.icon className={`w-8 h-8 mx-auto mb-3 ${stat.color}`} />
                <div className="text-3xl font-bold text-slate-900 dark:text-white mb-1">{stat.value}</div>
                <div className="text-sm text-slate-600 dark:text-slate-400 font-medium">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Profile Image */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-400/30 to-purple-400/30 rounded-3xl blur-2xl"></div>
            <div className="relative bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-slate-700">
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
          <div className="space-y-8">
            {/* Story */}
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
                <BookOpen className="w-8 h-8 text-blue-600" />
                My Story
              </h3>
              <div className="space-y-4 text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                <p>
                  I'm a recent Computer Science graduate from <span className="font-semibold text-blue-600 dark:text-blue-400">Stony Brook University</span> with 
                  a genuine passion for technology and problem-solving. What excites me most is the intersection of AI research and practical software development.
                </p>
                <p>
                  During my time at university, I've had the opportunity to work on research projects involving transformer 
                  models and attention mechanisms, while also gaining real-world experience through internships at companies like Walgreens.
                </p>
                <p>
                  I'm actively seeking opportunities in <span className="font-semibold text-purple-600 dark:text-purple-400">full-stack development</span>, 
                  <span className="font-semibold text-indigo-600 dark:text-indigo-400"> frontend/backend roles</span>, or 
                  <span className="font-semibold text-green-600 dark:text-green-400"> AI-based positions</span> where I can contribute to meaningful projects.
                </p>
              </div>
            </div>

            {/* Interests Grid */}
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
                <Target className="w-8 h-8 text-purple-600" />
                What I Do
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {interests.map((interest, index) => (
                  <Card key={index} className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200 dark:border-slate-700 hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="text-2xl">{interest.icon}</div>
                        <div>
                          <h4 className="font-semibold text-slate-900 dark:text-white">{interest.name}</h4>
                          <p className="text-sm text-slate-600 dark:text-slate-400">{interest.desc}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Community Section */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-4 flex items-center justify-center gap-3">
              <Users className="w-8 h-8 text-indigo-600" />
              Community Involvement
            </h3>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200 dark:border-slate-700 hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-xl">
                    <Code className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 dark:text-white">Stony Brook Computing Society</h4>
                </div>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  Active member collaborating on coding challenges, hackathon projects, and knowledge-sharing workshops. 
                  Contributed to building a supportive community for CS students.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200 dark:border-slate-700 hover:shadow-xl transition-all duration-300">
              <CardContent className="p-8">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-xl">
                    <Brain className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-900 dark:text-white">Artificial Intelligence Club</h4>
                </div>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  Explored cutting-edge AI developments through hands-on projects in computer vision and NLP. 
                  Engaged with industry speakers and research discussions.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Photo Gallery */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h4 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 flex items-center justify-center gap-3">
              <Coffee className="w-6 h-6 text-amber-600" />
              Life in Snapshots
            </h4>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { src: "/images/walgreens-placeholder.jpg", alt: "Walgreens Internship", fallback: "https://images.unsplash.com/photo-1587019158091-1a103c5dd17f?q=80&w=400" },
              { src: "/images/travel.jpg", alt: "Traveling", fallback: "https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?q=80&w=400" },
              { src: "/images/stony-brook-campus-aerial.jpg", alt: "Campus in Autumn", fallback: "https://live.staticflickr.com/65535/48016318812_2b5f2d9e22_b.jpg" }
            ].map((photo, index) => (
              <div key={index} className="relative group transform transition-all duration-300 hover:scale-105 hover:rotate-2">
                <div className="bg-white dark:bg-slate-800 shadow-xl p-4 pb-8 rounded-lg border border-slate-200 dark:border-slate-700">
                  <div className="relative aspect-[4/5] overflow-hidden mb-3 rounded-lg">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = photo.fallback;
                      }}
                    />
                  </div>
                  <p className="text-center text-sm text-slate-900 dark:text-white font-medium">{photo.alt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;