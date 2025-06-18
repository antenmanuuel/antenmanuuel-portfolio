const About = () => {
  const highlights = [
    {
      title: "Fresh Graduate Journey",
      description: "Recently graduated from Stony Brook University with a Computer Science degree in May 2025. My academic journey provided me with strong foundations in software engineering, algorithms, and machine learning, preparing me for real-world challenges.",
      icon: "🎓",
      color: "from-blue-500/10 to-blue-600/10"
    },
    {
      title: "Learning & Growth", 
      description: "Passionate about continuous learning in full-stack development and machine learning research, particularly in natural language processing. I've worked on projects involving deep learning models and optimization techniques.",
      icon: "📚",
      color: "from-green-500/10 to-green-600/10"
    },
    {
      title: "Hands-on Experience",
      description: "Built practical projects like a BERT Attention Visualizer that helps researchers analyze transformer models. Through work experience and personal projects, I've gained skills in optimizing performance and building user-friendly interfaces.",
      icon: "💻",
      color: "from-purple-500/10 to-purple-600/10"
    },
    {
      title: "Ready to Contribute",
      description: "Eager to start my professional journey and contribute to meaningful projects. I'm seeking entry-level opportunities where I can apply my skills, learn from experienced teams, and make a positive impact in the tech industry.",
      icon: "🚀",
      color: "from-orange-500/10 to-orange-600/10"
    }
  ];

  return (
    <section id="about" className="section-padding bg-gradient-to-b from-background to-muted/30">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            About Me
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            A passionate recent graduate ready to make an impact in the tech world
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-5 gap-16 items-start mb-20">
          {/* Profile Section */}
          <div className="lg:col-span-2 animate-slide-in-left">
            <div className="sticky top-32">
              <div className="relative">
                <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-primary/5 to-accent/5 border border-border">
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
                  <div className="bg-card/90 backdrop-blur-sm border border-border rounded-2xl p-4 text-center shadow-lg">
                    <div className="text-2xl font-bold text-primary">3+</div>
                    <div className="text-xs text-muted-foreground">Years Learning</div>
                  </div>
                  <div className="bg-card/90 backdrop-blur-sm border border-border rounded-2xl p-4 text-center shadow-lg">
                    <div className="text-2xl font-bold text-accent">5+</div>
                    <div className="text-xs text-muted-foreground">Projects Built</div>
                  </div>
                </div>

                {/* Graduate Badge */}
                <div className="absolute -top-4 -left-4 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-2xl p-3 shadow-lg">
                  <div className="text-center">
                    <div className="text-sm font-bold">Class of</div>
                    <div className="text-lg font-bold">2025</div>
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
                className={`group animate-fade-in-up animate-delay-${(index + 1) * 100}`}
              >
                <div className="flex gap-6 p-8 rounded-3xl bg-card border border-border hover:border-primary/50 transition-all duration-500 hover-lift-gentle">
                  <div className="flex-shrink-0">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-2xl border border-border`}>
                      {item.icon}
                    </div>
                  </div>
                  <div>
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

        {/* Photo Gallery */}
        <div className="animate-fade-in-up animate-delay-500">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-foreground mb-4">
              My Journey in Pictures
            </h3>
            <p className="text-muted-foreground">Capturing moments from my academic and professional growth</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                src: "/images/walgreens-placeholder.jpg", 
                alt: "Professional Experience", 
                fallback: "https://images.unsplash.com/photo-1587019158091-1a103c5dd17f?q=80&w=400",
                description: "Gaining real-world experience in software development"
              },
              { 
                src: "/images/travel.jpg", 
                alt: "Exploring", 
                fallback: "https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?q=80&w=400",
                description: "Discovering new perspectives and cultures"
              },
              { 
                src: "/images/stony-brook-campus-aerial.jpg", 
                alt: "Campus Life", 
                fallback: "https://live.staticflickr.com/65535/48016318812_2b5f2d9e22_b.jpg",
                description: "Beautiful memories from my university years"
              }
            ].map((photo, index) => (
              <div key={index} className="group">
                <div className="relative overflow-hidden rounded-3xl shadow-lg hover:shadow-xl transition-all duration-500 border border-border">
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
        <div className="mt-24 animate-fade-in-up animate-delay-600">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-foreground mb-4">
              Campus Involvement
            </h3>
            <p className="text-muted-foreground">Building connections and learning through community</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="group p-8 rounded-3xl bg-card border border-border hover:border-primary/50 transition-all duration-500 hover-lift-gentle">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500/10 to-blue-600/10 flex items-center justify-center border border-border">
                  💻
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                    Stony Brook Computing Society
                  </h4>
                </div>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                During my time at university, I was an active member of the Computing Society, collaborating with fellow CS students on coding challenges and hackathon projects. This experience helped me develop teamwork skills and stay current with emerging technologies.
              </p>
            </div>

            <div className="group p-8 rounded-3xl bg-card border border-border hover:border-primary/50 transition-all duration-500 hover-lift-gentle">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500/10 to-purple-600/10 flex items-center justify-center border border-border">
                  🤖
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                    Artificial Intelligence Club
                  </h4>
                </div>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                As a member of the AI Club, I explored cutting-edge developments in machine learning and artificial intelligence. We worked on various projects and attended talks by industry professionals, which sparked my interest in NLP and deep learning research.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;