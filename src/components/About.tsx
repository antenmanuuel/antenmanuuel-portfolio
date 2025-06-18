const About = () => {
  const highlights = [
    {
      title: "Academic Journey",
      description: "I am a Computer Science graduate from Stony Brook University, having completed my degree in May 2025. My academic journey has equipped me with strong foundations in software engineering, algorithms, and machine learning."
    },
    {
      title: "Research Interests", 
      description: "Beyond full-stack development, I have a strong interest in machine learning research, particularly in natural language processing. I have worked on projects involving deep learning models, enhancing their efficiency and interpretability."
    },
    {
      title: "Highlight Project",
      description: "One of my recent projects, a BERT Attention Visualizer, enables researchers to analyze token interactions in Transformer-based models. By optimizing inference latency and API response handling, I improved processing efficiency by 20 percent."
    },
    {
      title: "Career Goals",
      description: "I'm actively looking for opportunities where I can apply my skills in software engineering and machine learning, contributing to impactful projects that push the boundaries of technology."
    }
  ];

  return (
    <section id="about" className="section-padding bg-muted/30">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            About Me
          </h2>
          <div className="w-16 h-1 bg-foreground mx-auto"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Profile Image */}
          <div className="animate-slide-in">
            <div className="aspect-square rounded-2xl overflow-hidden shadow-lg">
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
            
            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="text-center p-4 bg-card rounded-lg border border-border">
                <div className="text-2xl font-bold text-foreground">3+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
              <div className="text-center p-4 bg-card rounded-lg border border-border">
                <div className="text-2xl font-bold text-foreground">5+</div>
                <div className="text-sm text-muted-foreground">Projects</div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-6">
            {highlights.map((item, index) => (
              <div
                key={index}
                className={`animate-fade-in animate-delay-${(index + 1) * 100}`}
              >
                <h3 className="text-xl font-semibold mb-2 text-foreground">
                  {item.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Photo Gallery */}
        <div className="animate-fade-in animate-delay-500">
          <h3 className="text-2xl font-semibold text-center mb-8 text-foreground">
            Life in Snapshots
          </h3>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { src: "/images/walgreens-placeholder.jpg", alt: "Walgreens Internship", fallback: "https://images.unsplash.com/photo-1587019158091-1a103c5dd17f?q=80&w=400" },
              { src: "/images/travel.jpg", alt: "Traveling", fallback: "https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?q=80&w=400" },
              { src: "/images/stony-brook-campus-aerial.jpg", alt: "Campus in Autumn", fallback: "https://live.staticflickr.com/65535/48016318812_2b5f2d9e22_b.jpg" }
            ].map((photo, index) => (
              <div key={index} className="group">
                <div className="aspect-[4/5] rounded-lg overflow-hidden shadow-md hover-lift">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = photo.fallback;
                    }}
                  />
                </div>
                <p className="text-center text-sm text-muted-foreground mt-2">
                  {photo.alt}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Club Involvement */}
        <div className="mt-16 animate-fade-in animate-delay-600">
          <h3 className="text-2xl font-semibold text-center mb-8 text-foreground">
            Club Involvement
          </h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 bg-card rounded-lg border border-border hover-lift">
              <h4 className="text-lg font-semibold mb-2 text-foreground">
                Stony Brook Computing Society
              </h4>
              <p className="text-muted-foreground text-sm">
                As a former member of the Stony Brook Computing Society during my computer science studies, I collaborated with fellow CS enthusiasts on coding challenges and hackathon projects.
              </p>
            </div>

            <div className="p-6 bg-card rounded-lg border border-border hover-lift">
              <h4 className="text-lg font-semibold mb-2 text-foreground">
                Artificial Intelligence Club
              </h4>
              <p className="text-muted-foreground text-sm">
                As a former member of the AI Club, I explored cutting-edge developments in machine learning and artificial intelligence, working on projects from computer vision to NLP.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;