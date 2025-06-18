import { TypeAnimation } from 'react-type-animation';
import { Github, Linkedin, Download } from 'lucide-react';

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-5xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Profile Image - Now Much Larger */}
          <div className="order-2 lg:order-1 animate-fade-in">
            <div className="relative">
              <div className="w-80 h-80 lg:w-96 lg:h-96 mx-auto rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/images/profile.jpg"
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-foreground/5 rounded-full blur-xl"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-foreground/5 rounded-full blur-xl"></div>
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2 text-center lg:text-left space-y-6">
            <div className="animate-fade-in animate-delay-100">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 leading-tight">
                Hi, I'm<br />
                <span className="bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
                  Anten Manuuel
                </span>
                <span className="ml-2">👋</span>
              </h1>
            </div>

            <div className="animate-fade-in animate-delay-200">
              <div className="text-xl md:text-2xl text-muted-foreground h-16 flex items-center justify-center lg:justify-start">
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
                />
              </div>
            </div>

            <div className="animate-fade-in animate-delay-300">
              <p className="text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Passionate about building innovative solutions and exploring the intersection of 
                technology and human experience. Ready to make an impact in the tech industry.
              </p>
            </div>

            {/* Social Links */}
            <div className="animate-fade-in animate-delay-400">
              <div className="flex justify-center lg:justify-start gap-4 mb-8">
                <a 
                  href="https://github.com/antenmanuuel" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-4 rounded-xl border border-border hover:border-foreground transition-all duration-300 hover-scale group"
                >
                  <Github className="w-6 h-6 group-hover:scale-110 transition-transform" />
                </a>
                <a 
                  href="https://www.linkedin.com/in/anten-manuuel/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-4 rounded-xl border border-border hover:border-foreground transition-all duration-300 hover-scale group"
                >
                  <Linkedin className="w-6 h-6 group-hover:scale-110 transition-transform" />
                </a>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="animate-fade-in animate-delay-500">
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <a
                  href="https://drive.google.com/file/d/1hPCqksK4iDhtRClZhwxcocL1b6yCmLsv/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-foreground text-background rounded-xl hover:bg-foreground/90 transition-all duration-300 hover-lift font-medium"
                >
                  <Download className="w-5 h-5" />
                  View Resume
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-border rounded-xl hover:border-foreground transition-all duration-300 hover-lift font-medium"
                >
                  Get In Touch
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-fade-in animate-delay-600">
          <div className="flex flex-col items-center gap-2">
            <span className="text-sm text-muted-foreground">Scroll to explore</span>
            <div className="w-6 h-10 border-2 border-muted-foreground rounded-full flex justify-center">
              <div className="w-1 h-3 bg-muted-foreground rounded-full mt-2 animate-bounce"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;