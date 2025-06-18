import { TypeAnimation } from 'react-type-animation';
import { Github, Linkedin, Download } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with grid pattern */}
      <div className="absolute inset-0 grid-pattern opacity-30" />
      
      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

      <div className="relative z-10 max-w-5xl mx-auto text-center px-6 sm:px-8 lg:px-12">
        {/* Profile Image */}
        <div className="mb-12 fade-in-up">
          <div className="relative inline-block">
            <div className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-primary/20 shadow-2xl shadow-primary/20 float">
              <img
                src="/images/profile.jpg"
                alt="Profile"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
              />
            </div>
            <div className="absolute -inset-4 rounded-full bg-gradient-to-r from-primary/20 to-accent/20 blur-xl opacity-50" />
          </div>
        </div>

        {/* Main Content */}
        <div className="space-y-8">
          <div className="fade-in-up stagger-1">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6">
              <span className="gradient-text">Hi, I'm Anten</span>
              <span className="inline-block ml-4 animate-bounce">👋</span>
            </h1>
          </div>

          <div className="fade-in-up stagger-2">
            <div className="text-2xl md:text-3xl text-foreground/80 h-20 flex items-center justify-center">
              <TypeAnimation
                sequence={[
                  'Aspiring Software Engineer',
                  2000,
                  'Former Machine Learning Researcher',
                  2000,
                  'Former Walgreens Software Engineer Intern',
                  2000,
                  'Computer Science Graduate',
                  2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="font-medium"
              />
            </div>
          </div>

          <div className="fade-in-up stagger-3">
            <p className="text-xl md:text-2xl text-foreground/60 max-w-3xl mx-auto leading-relaxed">
              Passionate about building innovative solutions and exploring the intersection of 
              technology and human experience.
            </p>
          </div>

          {/* Social Links */}
          <div className="fade-in-up stagger-4">
            <div className="flex justify-center gap-6 mb-12">
              <a 
                href="https://github.com/antenmanuuel" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-4 rounded-2xl bg-card/30 backdrop-blur-xl border border-border/30 hover:bg-card/50 hover:scale-110 hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300 group"
              >
                <Github className="w-8 h-8 group-hover:text-primary transition-colors" />
              </a>
              <a 
                href="https://www.linkedin.com/in/anten-manuuel/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-4 rounded-2xl bg-card/30 backdrop-blur-xl border border-border/30 hover:bg-card/50 hover:scale-110 hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300 group"
              >
                <Linkedin className="w-8 h-8 group-hover:text-primary transition-colors" />
              </a>
            </div>
          </div>

          {/* CTA Button */}
          <div className="fade-in-up stagger-5">
            <a
              href="https://drive.google.com/file/d/1hPCqksK4iDhtRClZhwxcocL1b6yCmLsv/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center gap-3 text-xl pulse-glow"
            >
              <Download className="w-6 h-6" />
              View Resume
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 fade-in-up stagger-6">
          <div className="w-6 h-10 border-2 border-foreground/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-foreground/50 rounded-full mt-2 animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;