import { TypeAnimation } from 'react-type-animation';
import { ArrowDown, Download, Github, Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Enhanced animated background with mesh gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-primary/5 to-accent/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(120,119,198,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(120,119,198,0.1),transparent_50%)]" />
        
        {/* Floating particles */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-primary/30 rounded-full animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto text-center px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Profile Image with enhanced effects */}
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-primary via-accent to-primary rounded-full blur-2xl opacity-30 group-hover:opacity-50 transition-opacity duration-700 animate-pulse" />
            <div className="relative w-80 h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-primary/20 bg-gradient-to-br from-primary/10 to-accent/10 backdrop-blur-sm transition-all duration-700 hover:scale-105 hover:border-primary/40">
              <img
                src="/images/profile.jpg"
                alt="Profile"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            
            {/* Floating badges */}
            <div className="absolute -top-4 -right-4 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium shadow-lg animate-bounce-slow">
              Available for hire
            </div>
            <div className="absolute -bottom-4 -left-4 bg-accent text-accent-foreground px-4 py-2 rounded-full text-sm font-medium shadow-lg animate-float">
              CS Graduate
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 text-left lg:text-left">
            <div className="space-y-6">
              <div className="space-y-4">
                <h1 className="text-5xl lg:text-7xl font-bold bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent animate-slide-up">
                  Hi, I'm{' '}
                  <span className="block lg:inline text-primary">
                    Anten Manuuel
                  </span>
                  <span className="inline-block animate-wave ml-4">👋</span>
                </h1>
                
                <div className="text-2xl lg:text-3xl text-muted-foreground h-[80px] flex items-center">
                  <TypeAnimation
                    sequence={[
                      'Full-Stack Developer',
                      2000,
                      'Frontend Specialist',
                      2000,
                      'Backend Engineer',
                      2000,
                      'AI/ML Enthusiast',
                      2000,
                      'Problem Solver',
                      2000,
                    ]}
                    wrapper="span"
                    speed={50}
                    repeat={Infinity}
                    className="font-medium"
                  />
                </div>
              </div>

              <p className="text-lg lg:text-xl text-muted-foreground max-w-2xl leading-relaxed animate-fade-in">
                Computer Science graduate passionate about creating innovative solutions. 
                Seeking opportunities in <span className="text-primary font-medium">full-stack development</span>, 
                <span className="text-accent font-medium"> frontend/backend roles</span>, or 
                <span className="text-primary font-medium"> AI-based positions</span> where I can build 
                impactful applications and grow as a developer.
              </p>

              {/* Enhanced CTA buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button
                  asChild
                  size="lg"
                  className="group relative overflow-hidden bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <a
                    href="https://drive.google.com/file/d/1hPCqksK4iDhtRClZhwxcocL1b6yCmLsv/view?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Download className="w-5 h-5 mr-2 group-hover:animate-bounce" />
                    Download Resume
                    <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 skew-x-12" />
                  </a>
                </Button>
                
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="group border-2 border-primary/30 hover:border-primary bg-background/50 backdrop-blur-sm hover:bg-primary/10 font-semibold px-8 py-4 rounded-full transition-all duration-300"
                >
                  <a href="#contact">
                    <Mail className="w-5 h-5 mr-2 group-hover:animate-pulse" />
                    Get In Touch
                  </a>
                </Button>
              </div>

              {/* Social links with enhanced styling */}
              <div className="flex gap-6 pt-6">
                <a
                  href="https://github.com/antenmanuuel"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative p-3 rounded-full bg-background/50 backdrop-blur-sm border border-border/50 hover:border-primary/50 transition-all duration-300 hover:scale-110"
                >
                  <Github className="w-6 h-6 text-foreground group-hover:text-primary transition-colors" />
                  <div className="absolute inset-0 rounded-full bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </a>
                
                <a
                  href="https://www.linkedin.com/in/anten-manuuel/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative p-3 rounded-full bg-background/50 backdrop-blur-sm border border-border/50 hover:border-[#0077B5]/50 transition-all duration-300 hover:scale-110"
                >
                  <Linkedin className="w-6 h-6 text-foreground group-hover:text-[#0077B5] transition-colors" />
                  <div className="absolute inset-0 rounded-full bg-[#0077B5]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </a>
                
                <a
                  href="mailto:antenmanuuel01@gmail.com"
                  className="group relative p-3 rounded-full bg-background/50 backdrop-blur-sm border border-border/50 hover:border-accent/50 transition-all duration-300 hover:scale-110"
                >
                  <Mail className="w-6 h-6 text-foreground group-hover:text-accent transition-colors" />
                  <div className="absolute inset-0 rounded-full bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="flex flex-col items-center gap-2 text-muted-foreground">
            <span className="text-sm font-medium">Scroll to explore</span>
            <ArrowDown className="w-5 h-5" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;