import { Code, Brain, Rocket, Users } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: Code,
      title: "Academic Journey",
      description: "I am a Computer Science graduate from Stony Brook University, having completed my degree in May 2025. My academic journey has equipped me with strong foundations in software engineering, algorithms, and machine learning."
    },
    {
      icon: Brain,
      title: "Research Interests", 
      description: "Beyond full-stack development, I have a strong interest in machine learning research, particularly in natural language processing. I have worked on projects involving deep learning models, enhancing their efficiency and interpretability."
    },
    {
      icon: Rocket,
      title: "Highlight Project",
      description: "One of my recent projects, a BERT Attention Visualizer, enables researchers to analyze token interactions in Transformer-based models. By optimizing inference latency and API response handling, I improved processing efficiency by 20 percent."
    },
    {
      icon: Users,
      title: "Career Goals",
      description: "I'm actively looking for opportunities where I can apply my skills in software engineering and machine learning, contributing to impactful projects that push the boundaries of technology."
    }
  ];

  return (
    <section id="about" className="section-padding gradient-bg relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/3 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-20 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-primary to-primary/50 mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Profile Section with Enhanced Effects */}
          <div className="animate-slide-in-left">
            <div className="relative group">
              <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl hover-tilt transition-all duration-700">
                <img
                  src="/images/me.jpeg"
                  alt="About Me"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=600";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              
              {/* Enhanced Stats */}
              <div className="absolute -bottom-8 -right-8 grid grid-cols-2 gap-4">
                <div className="glass rounded-2xl p-6 text-center shadow-xl hover-lift animate-float">
                  <div className="text-3xl font-bold text-gradient">3+</div>
                  <div className="text-sm text-muted-foreground font-medium">Years</div>
                </div>
                <div className="glass rounded-2xl p-6 text-center shadow-xl hover-lift animate-float" style={{ animationDelay: '0.5s' }}>
                  <div className="text-3xl font-bold text-gradient">5+</div>
                  <div className="text-sm text-muted-foreground font-medium">Projects</div>
                </div>
              </div>

              {/* Floating Decorative Elements */}
              <div className="absolute -top-6 -left-6 w-12 h-12 bg-primary/10 rounded-full animate-pulse-slow" />
              <div className="absolute top-1/4 -right-4 w-8 h-8 bg-primary/20 rounded-full animate-float" />
            </div>
          </div>

          {/* Content Section with Card Layout */}
          <div className="space-y-6 animate-slide-in-right">
            {highlights.map((item, index) => (
              <div
                key={index}
                className={`group glass rounded-2xl p-6 hover-lift hover-glow transition-all duration-500 animate-fade-in-up`}
                style={{ animationDelay: `${(index + 2) * 100}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-colors duration-300">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-3 text-foreground group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Enhanced Photo Gallery */}
        <div className="animate-fade-in-up animate-delay-600">
          <h3 className="text-3xl font-semibold text-center mb-12 text-foreground">
            Life in <span className="text-gradient">Snapshots</span>
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { src: "/images/walgreens-placeholder.jpg", alt: "Walgreens Internship", fallback: "https://images.unsplash.com/photo-1587019158091-1a103c5dd17f?q=80&w=400" },
              { src: "/images/travel.jpg", alt: "Traveling", fallback: "https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?q=80&w=400" },
              { src: "/images/stony-brook-campus-aerial.jpg", alt: "Campus in Autumn", fallback: "https://live.staticflickr.com/65535/48016318812_2b5f2d9e22_b.jpg" }
            ].map((photo, index) => (
              <div key={index} className={`group animate-scale-in animate-delay-${(index + 7) * 100}`}>
                <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-xl hover-lift hover-glow transition-all duration-500">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = photo.fallback;
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <p className="text-center text-sm text-muted-foreground mt-4 font-medium group-hover:text-foreground transition-colors">
                  {photo.alt}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Enhanced Club Involvement */}
        <div className="mt-24 animate-fade-in-up animate-delay-800">
          <h3 className="text-3xl font-semibold text-center mb-12 text-foreground">
            Club <span className="text-gradient">Involvement</span>
          </h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="glass rounded-2xl p-8 hover-lift hover-glow transition-all duration-500 group">
              <div className="flex items-start gap-6">
                <div className="p-4 bg-primary/10 rounded-2xl group-hover:bg-primary/20 transition-colors duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 text-primary">
                    <path d="M18 16s-4-1-7-1-7 1-7 1" />
                    <path d="M18 5v14M10 5v14M2 7v10M22 7v10" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xl font-semibold mb-3 text-foreground group-hover:text-primary transition-colors">
                    Stony Brook Computing Society
                  </h4>
                  <p className="text-muted-foreground leading-relaxed">
                    As a former member of the Stony Brook Computing Society during my computer science studies, I collaborated with fellow CS enthusiasts on coding challenges and hackathon projects.
                  </p>
                </div>
              </div>
            </div>

            <div className="glass rounded-2xl p-8 hover-lift hover-glow transition-all duration-500 group">
              <div className="flex items-start gap-6">
                <div className="p-4 bg-primary/10 rounded-2xl group-hover:bg-primary/20 transition-colors duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 text-primary">
                    <path d="M12 2a8 8 0 0 0-8 8c0 5.2 3.4 8 8 8 4.6 0 8-2.8 8-8a8 8 0 0 0-8-8Z" />
                    <path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xl font-semibold mb-3 text-foreground group-hover:text-primary transition-colors">
                    Artificial Intelligence Club
                  </h4>
                  <p className="text-muted-foreground leading-relaxed">
                    As a former member of the AI Club, I explored cutting-edge developments in machine learning and artificial intelligence, working on projects from computer vision to NLP.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;