const About = () => {
  return (
    <section id="about" className="section-padding relative">
      <div className="absolute inset-0 grid-pattern opacity-20" />
      
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-20 fade-in-up">
          <h2 className="text-4xl md:text-6xl font-bold gradient-text mb-6">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Profile Section */}
          <div className="fade-in-up stagger-1">
            <div className="relative group">
              {/* Main Image */}
              <div className="relative overflow-hidden rounded-3xl">
                <div className="aspect-square">
                  <img
                    src="/images/me.jpeg"
                    alt="About Me"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=600";
                    }}
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
              </div>
              
              {/* Floating Stats */}
              <div className="absolute -bottom-8 -right-8 grid grid-cols-2 gap-4">
                <div className="card p-6 text-center backdrop-blur-2xl">
                  <div className="text-3xl font-bold gradient-text">3+</div>
                  <div className="text-sm text-foreground/60">Years Coding</div>
                </div>
                <div className="card p-6 text-center backdrop-blur-2xl">
                  <div className="text-3xl font-bold gradient-text">5+</div>
                  <div className="text-sm text-foreground/60">Projects</div>
                </div>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="space-y-8">
            <div className="card p-8 spotlight fade-in-up stagger-2">
              <h3 className="text-2xl font-bold mb-4 text-primary">Academic Journey</h3>
              <p className="text-foreground/80 leading-relaxed">
                I am a Computer Science graduate from Stony Brook University, having completed my degree in May 2025. My academic journey has equipped me with strong foundations in software engineering, algorithms, and machine learning.
              </p>
            </div>

            <div className="card p-8 spotlight fade-in-up stagger-3">
              <h3 className="text-2xl font-bold mb-4 text-primary">Research Interests</h3>
              <p className="text-foreground/80 leading-relaxed">
                Beyond full-stack development, I have a strong interest in machine learning research, particularly in natural language processing. I have worked on projects involving deep learning models, enhancing their efficiency and interpretability.
              </p>
            </div>

            <div className="card p-8 spotlight fade-in-up stagger-4">
              <h3 className="text-2xl font-bold mb-4 text-primary">Highlight Project</h3>
              <p className="text-foreground/80 leading-relaxed">
                One of my recent projects, a BERT Attention Visualizer, enables researchers to analyze token interactions in Transformer-based models. By optimizing inference latency and API response handling, I improved processing efficiency by 20 percent.
              </p>
            </div>

            <div className="card p-8 spotlight fade-in-up stagger-5">
              <h3 className="text-2xl font-bold mb-4 text-primary">Career Goals</h3>
              <p className="text-foreground/80 leading-relaxed">
                I'm actively looking for opportunities where I can apply my skills in software engineering and machine learning, contributing to impactful projects that push the boundaries of technology.
              </p>
            </div>
          </div>
        </div>

        {/* Photo Gallery */}
        <div className="mt-32 fade-in-up stagger-6">
          <h3 className="text-3xl font-bold text-center mb-12 gradient-text">Life in Snapshots</h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { src: "/images/walgreens-placeholder.jpg", alt: "Walgreens Internship", fallback: "https://images.unsplash.com/photo-1587019158091-1a103c5dd17f?q=80&w=400" },
              { src: "/images/travel.jpg", alt: "Traveling", fallback: "https://images.unsplash.com/photo-1581093450021-4a7360e9a6b5?q=80&w=400" },
              { src: "/images/stony-brook-campus-aerial.jpg", alt: "Campus in Autumn", fallback: "https://live.staticflickr.com/65535/48016318812_2b5f2d9e22_b.jpg" }
            ].map((photo, index) => (
              <div key={index} className="group relative">
                <div className="card overflow-hidden aspect-[4/5] card-hover">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = photo.fallback;
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-white font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                      {photo.alt}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Club Involvement */}
        <div className="mt-32 fade-in-up">
          <h3 className="text-3xl font-bold text-center mb-12 gradient-text">Club Involvement</h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="card p-8 spotlight card-hover">
              <div className="flex items-start gap-6">
                <div className="p-4 rounded-2xl bg-primary/10 border border-primary/20">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 text-primary">
                    <path d="M18 16s-4-1-7-1-7 1-7 1" />
                    <path d="M18 5v14M10 5v14M2 7v10M22 7v10" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-3 text-primary">Stony Brook Computing Society</h4>
                  <p className="text-foreground/80 leading-relaxed">
                    As a former member of the Stony Brook Computing Society during my computer science studies, I collaborated with fellow CS enthusiasts on coding challenges and hackathon projects.
                  </p>
                </div>
              </div>
            </div>

            <div className="card p-8 spotlight card-hover">
              <div className="flex items-start gap-6">
                <div className="p-4 rounded-2xl bg-primary/10 border border-primary/20">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 text-primary">
                    <path d="M12 2a8 8 0 0 0-8 8c0 5.2 3.4 8 8 8 4.6 0 8-2.8 8-8a8 8 0 0 0-8-8Z" />
                    <path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-3 text-primary">Artificial Intelligence Club</h4>
                  <p className="text-foreground/80 leading-relaxed">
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