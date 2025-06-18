import { TypeAnimation } from 'react-type-animation';
import { Github, Linkedin, Download, ArrowDown } from 'lucide-react';

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/3 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 w-32 h-32 bg-primary/10 rounded-full blur-2xl animate-pulse-slow" />
      </div>

      <div className="max-w-5xl mx-auto text-center px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Profile Image with Advanced Effects */}
        <div className="mb-12 animate-scale-in">
          <div className="relative inline-block">
            <div className="w-40 h-40 md:w-48 md:h-48 mx-auto rounded-full overflow-hidden border-4 border-primary/20 shadow-2xl hover-glow animate-glow">
              <img
                src="/images/profile.jpg"
                alt="Profile"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
              />
            </div>
            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary/20 rounded-full animate-float" />
            <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-primary/30 rounded-full animate-float" style={{ animationDelay: '0.5s' }} />
          </div>
        </div>

        {/* Main Content with Staggered Animations */}
        <div className="space-y-8">
          <div className="animate-fade-in-up animate-delay-200">
            <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 leading-tight">
              Hi, I'm{' '}
              <span className="text-gradient">Anten Manuuel</span>
              <span className="inline-block ml-4 animate-bounce text-6xl">👋</span>
            </h1>
          </div>

          <div className="animate-fade-in-up animate-delay-400">
            <div className="text-2xl md:text-3xl text-muted-foreground h-20 flex items-center justify-center">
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

          <div className="animate-fade-in-up animate-delay-600">
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Passionate about building innovative solutions and exploring the intersection of 
              technology and human experience.
            </p>
          </div>

          {/* Enhanced Social Links */}
          <div className="animate-fade-in-up animate-delay-700">
            <div className="flex justify-center gap-6 mb-12">
              <a 
                href="https://github.com/antenmanuuel" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="group p-4 rounded-2xl bg-card border border-border hover-lift hover-glow magnetic transition-all duration-300"
              >
                <Github className="w-7 h-7 text-muted-foreground group-hover:text-primary transition-colors" />
              </a>
              <a 
                href="https://www.linkedin.com/in/anten-manuuel/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="group p-4 rounded-2xl bg-card border border-border hover-lift hover-glow magnetic transition-all duration-300"
              >
                <Linkedin className="w-7 h-7 text-muted-foreground group-hover:text-primary transition-colors" />
              </a>
            </div>
          </div>

          {/* Enhanced CTA Button */}
          <div className="animate-fade-in-up animate-delay-800">
            <a
              href="https://drive.google.com/file/d/1hPCqksK4iDhtRClZhwxcocL1b6yCmLsv/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 px-8 py-4 text-lg font-semibold text-primary-foreground bg-primary hover:bg-primary/90 rounded-2xl transition-all duration-300 hover-lift hover-glow magnetic shadow-lg"
            >
              <Download className="w-6 h-6 group-hover:animate-bounce" />
              View Resume
              <ArrowDown className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-fade-in-up animate-delay-1000">
          <div className="flex flex-col items-center gap-2 text-muted-foreground">
            <span className="text-sm font-medium">Scroll to explore</span>
            <ArrowDown className="w-5 h-5 animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;