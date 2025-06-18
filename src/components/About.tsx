const About = () => {
  const highlights = [
    {
      title: "Academic Journey",
      description: "I am a Computer Science graduate from Stony Brook University, having completed my degree in May 2025. My academic journey has equipped me with strong foundations in software engineering, algorithms, and machine learning.",
      icon: "🎓"
    },
    {
      title: "Research Interests", 
      description: "Beyond full-stack development, I have a strong interest in machine learning research, particularly in natural language processing. I have worked on projects involving deep learning models, enhancing their efficiency and interpretability.",
      icon: "🔬"
    },
    {
      title: "Highlight Project",
      description: "One of my recent projects, a BERT Attention Visualizer, enables researchers to analyze token interactions in Transformer-based models. By optimizing inference latency and API response handling, I improved processing efficiency by 20 percent.",
      icon: "⚡"
    },
    {
      title: "Career Goals",
      description: "I'm actively looking for opportunities where I can apply my skills in software engineering and machine learning, contributing to impactful projects that push the boundaries of technology.",
      icon: "🚀"
    }
  ];

  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            About Me
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Passionate computer scientist with a focus on machine learning and full-stack development
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-5 gap-16 items-start mb-20">
          {/* Profile Section */}
          <div className="lg:col-span-2 animate-slide-in">
            <div className="sticky top-32">
              <div className="relative">
                <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-foreground/5 to-foreground/10">
                  <img
                    src="/images/me.jpeg"
                    alt="About Me"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=600";
                    }}
                  />
                </div>
                
                {/* Floating Stats */}
                <div className="absolute -bottom-6 -right-6 grid grid-cols-2 gap-3">
                  <div className="bg-background/90 backdrop-blur-sm border border-border rounded-2xl p-4 text-center shadow-lg">
                    <div className="text-2xl font-bold text-foreground">3+</div>
                    <div className="text-xs text-muted-foreground">Years</div>
                  </div>
                  <div className="bg-background/90 backdrop-blur-sm border border-border rounded-2xl p-4 text-center shadow-lg">
                    <div className="text-2xl font-bold text-foreground">5+</div>
                    <div className="text-xs text-muted-foreground">Projects</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="lg:col-span-3 space-y-8">
            {highlights.map((item, index) => (
              <div
                key={index}
                className={`group animate-fade-in animate-delay-${(index + 1) * 100}`}
              >
                <div className="flex gap-6 p-8 rounded-3xl bg-gradient-to-br from-background to-muted/30 border border-border/50 hover:border-border transition-all duration-500 hover:shadow-lg">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-foreground/10 to-foreground/5 flex items-center justify-center text-2xl">
                      {item.icon}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-3 text-foreground group-hover:text-foreground/80 transition-colors">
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

        {/* Photo Gallery */}
        <div className="animate-fade-in animate-delay-500">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-foreground mb-4">
              Life in Snapshots
            </h3>
            <p className="text-muted-foreground">Moments that define my journey</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                src: "/images/walgreens-placeholder.jpg", 
                alt: "Walgreens Internship", 
                fallback: "https://images.unsplash.com/photo-1587019158091-1a103c5dd17f?q=80&w=400",
                description: "Professional growth during my internship"
              },
              { 
                src: "/images/travel.jpg", 
                alt: "Traveling", 
                fallback: "https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?q=80&w=400",
                description: "Exploring new places and cultures"
              },
              { 
                src: "/images/stony-brook-campus-aerial.jpg", 
                alt: "Campus in Autumn", 
                fallback: "https://live.staticflickr.com/65535/48016318812_2b5f2d9e22_b.jpg",
                description: "Beautiful campus during fall semester"
              }
            ].map((photo, index) => (
              <div key={index} className="group">
                <div className="relative overflow-hidden rounded-3xl shadow-lg hover:shadow-xl transition-all duration-500">
                  <div className="aspect-[4/5]">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = photo.fallback;
                      }}
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    <h4 className="font-semibold mb-1">{photo.alt}</h4>
                    <p className="text-sm text-white/80">{photo.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Club Involvement */}
        <div className="mt-24 animate-fade-in animate-delay-600">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-foreground mb-4">
              Club Involvement
            </h3>
            <p className="text-muted-foreground">Building connections and growing together</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="group p-8 rounded-3xl bg-gradient-to-br from-background to-muted/30 border border-border/50 hover:border-border transition-all duration-500 hover:shadow-lg">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-foreground/10 to-foreground/5 flex items-center justify-center">
                  💻
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-foreground group-hover:text-foreground/80 transition-colors">
                    Stony Brook Computing Society
                  </h4>
                </div>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                As a former member of the Stony Brook Computing Society during my computer science studies, I collaborated with fellow CS enthusiasts on coding challenges and hackathon projects. The society provided a supportive community where we shared knowledge and discussed emerging technologies.
              </p>
            </div>

            <div className="group p-8 rounded-3xl bg-gradient-to-br from-background to-muted/30 border border-border/50 hover:border-border transition-all duration-500 hover:shadow-lg">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-foreground/10 to-foreground/5 flex items-center justify-center">
                  🤖
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-foreground group-hover:text-foreground/80 transition-colors">
                    Artificial Intelligence Club
                  </h4>
                </div>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                As a former member of the AI Club, I explored cutting-edge developments in machine learning and artificial intelligence. We worked on projects ranging from computer vision applications to natural language processing models, hosting guest speakers from industry and academia.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;