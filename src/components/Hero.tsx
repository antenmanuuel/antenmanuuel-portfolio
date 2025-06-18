import { TypeAnimation } from 'react-type-animation';
import { Github, Linkedin, Download, ArrowRight, Mail, Phone } from 'lucide-react';

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5"></div>
      <div className="absolute top-20 right-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="text-center lg:text-left space-y-8">
            <div className="animate-fade-in-up">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
                <TypeAnimation
                  sequence={[
                    'Hi, I\'m',
                    1000,
                    'Hi, I\'m\nAnten Manuuel',
                    3000,
                    'Hi, I\'m',
                    1000,
                    'Hi, I\'m\nAnten Manuuel',
                    3000,
                  ]}
                  wrapper="span"
                  speed={50}
                  style={{ 
                    whiteSpace: 'pre-line',
                    background: 'linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(var(--accent)) 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                  }}
                  repeat={Infinity}
                  cursor={false}
                />
                <span className="ml-3 animate-bounce-gentle">👋</span>
              </h1>
            </div>

            <div className="animate-fade-in-up animate-delay-200">
              <div className="text-2xl md:text-3xl text-muted-foreground h-20 flex items-center justify-center lg:justify-start">
                <TypeAnimation
                  sequence={[
                    5000, // Wait for name animation to complete first cycle
                    'Fresh Computer Science Graduate',
                    2000,
                    'Aspiring Software Engineer',
                    2000,
                    'Machine Learning Enthusiast',
                    2000,
                    'Full-Stack Developer',
                    2000,
                  ]}
                  wrapper="span"
                  speed={50}
                  repeat={Infinity}
                />
              </div>
            </div>

            <div className="animate-fade-in-up animate-delay-300">
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Recent Computer Science graduate from Stony Brook University with hands-on experience 
                in software engineering and machine learning. Seeking entry-level opportunities to contribute 
                to innovative projects and grow with a dynamic team.
              </p>
            </div>

            {/* Social Links */}
            <div className="animate-fade-in-up animate-delay-400">
              <div className="flex justify-center lg:justify-start gap-4 mb-8">
                <a 
                  href="https://github.com/antenmanuuel" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-4 rounded-2xl bg-card border border-border hover:border-primary transition-all duration-300 hover-lift-gentle group"
                >
                  <Github className="w-6 h-6 group-hover:text-primary transition-colors" />
                </a>
                <a 
                  href="https://www.linkedin.com/in/anten-manuuel/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-4 rounded-2xl bg-card border border-border hover:border-primary transition-all duration-300 hover-lift-gentle group"
                >
                  <Linkedin className="w-6 h-6 group-hover:text-primary transition-colors" />
                </a>
                <a 
                  href="mailto:antenmanuuel01@gmail.com" 
                  className="p-4 rounded-2xl bg-card border border-border hover:border-primary transition-all duration-300 hover-lift-gentle group"
                >
                  <Mail className="w-6 h-6 group-hover:text-primary transition-colors" />
                </a>
                <a 
                  href="tel:+16312027772" 
                  className="p-4 rounded-2xl bg-card border border-border hover:border-primary transition-all duration-300 hover-lift-gentle group"
                >
                  <Phone className="w-6 h-6 group-hover:text-primary transition-colors" />
                </a>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="animate-fade-in-up animate-delay-500">
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <a
                  href="https://drive.google.com/file/d/1hPCqksK4iDhtRClZhwxcocL1b6yCmLsv/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 gradient-bg-primary text-primary-foreground rounded-2xl hover:shadow-lg transition-all duration-300 hover-lift-gentle font-semibold"
                >
                  <Download className="w-5 h-5" />
                  Download Resume
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-card border border-border rounded-2xl hover:border-primary hover:bg-primary/5 transition-all duration-300 hover-lift-gentle font-semibold group"
                >
                  Let's Connect
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          </div>

          {/* Profile Image */}
          <div className="order-first lg:order-last animate-fade-in-up animate-delay-100">
            <div className="relative">
              <div className="w-80 h-80 lg:w-96 lg:h-96 mx-auto rounded-3xl overflow-hidden shadow-2xl border-4 border-primary/20">
                <img
                  src="/images/profile.jpg"
                  alt="Anten Manuuel - Computer Science Graduate"
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Floating elements */}
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary/20 rounded-full blur-2xl animate-pulse"></div>
              <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-accent/20 rounded-full blur-2xl animate-pulse" style={{animationDelay: '1s'}}></div>
              
              {/* Achievement badges */}
              <div className="absolute -bottom-4 -right-4 bg-card border border-border rounded-2xl p-4 shadow-lg">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">2025</div>
                  <div className="text-xs text-muted-foreground">Graduate</div>
                </div>
              </div>
              
              <div className="absolute -top-4 -left-4 bg-card border border-border rounded-2xl p-4 shadow-lg">
                <div className="text-center">
                  <div className="text-2xl font-bold text-accent">CS</div>
                  <div className="text-xs text-muted-foreground">Degree</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;