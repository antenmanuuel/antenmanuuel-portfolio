import { TypeAnimation } from 'react-type-animation';
import { Github, Linkedin, Download } from 'lucide-react';

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center pt-20">
      <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
        {/* Profile Image */}
        <div className="mb-8 animate-fade-in-up">
          <div className="w-32 h-32 md:w-40 md:h-40 mx-auto rounded-full overflow-hidden border-4 border-border shadow-lg">
            <img
              src="/images/profile.jpg"
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Main Content */}
        <div className="space-y-6">
          <div className="animate-fade-in-up animate-delay-100">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4">
              Hi, I'm Anten Manuuel
              <span className="inline-block ml-2 animate-bounce">👋</span>
            </h1>
          </div>

          <div className="animate-fade-in-up animate-delay-200">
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

          <div className="animate-fade-in-up animate-delay-300">
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Passionate about building innovative solutions and exploring the intersection of 
              technology and human experience.
            </p>
          </div>

          {/* Social Links */}
          <div className="animate-fade-in-up animate-delay-400">
            <div className="flex justify-center gap-4 mb-8">
              <a 
                href="https://github.com/antenmanuuel" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-3 rounded-full bg-secondary hover:bg-secondary/80 transition-colors hover-scale"
              >
                <Github className="w-6 h-6" />
              </a>
              <a 
                href="https://www.linkedin.com/in/anten-manuuel/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-3 rounded-full bg-secondary hover:bg-secondary/80 transition-colors hover-scale"
              >
                <Linkedin className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* CTA Button */}
          <div className="animate-fade-in-up animate-delay-500">
            <a
              href="https://drive.google.com/file/d/1hPCqksK4iDhtRClZhwxcocL1b6yCmLsv/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 text-lg font-medium text-primary-foreground bg-primary hover:bg-primary/90 rounded-lg transition-colors hover-scale"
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