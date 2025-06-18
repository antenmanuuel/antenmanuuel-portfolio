import { TypeAnimation } from 'react-type-animation';
import { Github, Linkedin, Download } from 'lucide-react';

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-4xl mx-auto text-center">
        {/* Profile Image */}
        <div className="mb-8 animate-fade-in">
          <div className="w-32 h-32 mx-auto rounded-full overflow-hidden border-2 border-border shadow-lg">
            <img
              src="/images/profile.jpg"
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Main Content */}
        <div className="space-y-6">
          <div className="animate-fade-in animate-delay-100">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4">
              Hi, I'm Anten Manuuel
              <span className="ml-2">👋</span>
            </h1>
          </div>

          <div className="animate-fade-in animate-delay-200">
            <div className="text-xl md:text-2xl text-muted-foreground h-16 flex items-center justify-center">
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
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Passionate about building innovative solutions and exploring the intersection of 
              technology and human experience.
            </p>
          </div>

          {/* Social Links */}
          <div className="animate-fade-in animate-delay-400">
            <div className="flex justify-center gap-4 mb-8">
              <a 
                href="https://github.com/antenmanuuel" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-3 rounded-lg border border-border hover:border-foreground transition-colors hover-scale"
              >
                <Github className="w-6 h-6" />
              </a>
              <a 
                href="https://www.linkedin.com/in/anten-manuuel/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-3 rounded-lg border border-border hover:border-foreground transition-colors hover-scale"
              >
                <Linkedin className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* CTA Button */}
          <div className="animate-fade-in animate-delay-500">
            <a
              href="https://drive.google.com/file/d/1hPCqksK4iDhtRClZhwxcocL1b6yCmLsv/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-foreground text-background rounded-lg hover:bg-foreground/90 transition-colors hover-lift"
            >
              <Download className="w-5 h-5" />
              View Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;