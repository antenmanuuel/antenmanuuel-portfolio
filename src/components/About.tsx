const About = () => {
  return (
    <section id="about" className="section-padding bg-secondary/30">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            About Me
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Profile Section */}
          <div className="animate-fade-in-up animate-delay-100">
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-lg">
                <img
                  src="/images/me.jpeg"
                  alt="About Me"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=600";
                  }}
                />
              </div>
              
              {/* Stats */}
              <div className="absolute -bottom-6 -right-6 grid grid-cols-2 gap-3">
                <div className="bg-card border border-border rounded-lg p-4 text-center shadow-lg">
                  <div className="text-2xl font-bold text-primary">3+</div>
                  <div className="text-xs text-muted-foreground">Years</div>
                </div>
                <div className="bg-card border border-border rounded-lg p-4 text-center shadow-lg">
                  <div className="text-2xl font-bold text-primary">5+</div>
                  <div className="text-xs text-muted-foreground">Projects</div>
                </div>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="space-y-6">
            <div className="animate-fade-in-up animate-delay-200">
              <h3 className="text-xl font-semibold mb-3 text-foreground">Academic Journey</h3>
              <p className="text-muted-foreground leading-relaxed">
                I am a Computer Science graduate from Stony Brook University, having completed my degree in May 2025. My academic journey has equipped me with strong foundations in software engineering, algorithms, and machine learning.
              </p>
            </div>

            <div className="animate-fade-in-up animate-delay-300">
              <h3 className="text-xl font-semibold mb-3 text-foreground">Research Interests</h3>
              <p className="text-muted-foreground leading-relaxed">
                Beyond full-stack development, I have a strong interest in machine learning research, particularly in natural language processing. I have worked on projects involving deep learning models, enhancing their efficiency and interpretability.
              </p>
            </div>

            <div className="animate-fade-in-up animate-delay-400">
              <h3 className="text-xl font-semibold mb-3 text-foreground">Highlight Project</h3>
              <p className="text-muted-foreground leading-relaxed">
                One of my recent projects, a BERT Attention Visualizer, enables researchers to analyze token interactions in Transformer-based models. By optimizing inference latency and API response handling, I improved processing efficiency by 20 percent.
              </p>
            </div>

            <div className="animate-fade-in-up animate-delay-500">
              <h3 className="text-xl font-semibold mb-3 text-foreground">Career Goals</h3>
              <p className="text-muted-foreground leading-relaxed">
                I'm actively looking for opportunities where I can apply my skills in software engineering and machine learning, contributing to impactful projects that push the boundaries of technology.
              </p>
            </div>
          </div>
        </div>

        {/* Photo Gallery */}
        <div className="mt-20 animate-fade-in-up">
          <h3 className="text-2xl font-semibold text-center mb-8 text-foreground">Life in Snapshots</h3>
          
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
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = photo.fallback;
                    }}
                  />
                </div>
                <p className="text-center text-sm text-muted-foreground mt-2 font-medium">
                  {photo.alt}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Club Involvement */}
        <div className="mt-20 animate-fade-in-up">
          <h3 className="text-2xl font-semibold text-center mb-8 text-foreground">Club Involvement</h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-card border border-border rounded-lg p-6 hover-lift">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-secondary rounded-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-primary">
                    <path d="M18 16s-4-1-7-1-7 1-7 1" />
                    <path d="M18 5v14M10 5v14M2 7v10M22 7v10" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-lg font-semibold mb-2 text-foreground">Stony Brook Computing Society</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    As a former member of the Stony Brook Computing Society during my computer science studies, I collaborated with fellow CS enthusiasts on coding challenges and hackathon projects.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-6 hover-lift">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-secondary rounded-lg">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-primary">
                    <path d="M12 2a8 8 0 0 0-8 8c0 5.2 3.4 8 8 8 4.6 0 8-2.8 8-8a8 8 0 0 0-8-8Z" />
                    <path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-lg font-semibold mb-2 text-foreground">Artificial Intelligence Club</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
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