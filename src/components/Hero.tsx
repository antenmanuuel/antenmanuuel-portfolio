import { TypeAnimation } from 'react-type-animation';
import { ArrowDown, Download, Github, Linkedin, Mail, MapPin, Calendar, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50/30 dark:from-slate-950 dark:via-slate-900 dark:to-slate-800 noise-texture">
      {/* Background Elements */}
      <div className="absolute inset-0 grid-pattern opacity-40" />
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-br from-blue-400/10 to-purple-400/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-to-br from-emerald-400/10 to-blue-400/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-br from-purple-400/5 to-pink-400/5 rounded-full blur-2xl animate-float" style={{ animationDelay: '4s' }} />

      <div className="container-padding relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          {/* Content Section */}
          <div className="lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left space-y-8">
            {/* Status Badge */}
            <div className="status-available animate-fade-in">
              Available for hire
            </div>

            {/* Main Heading */}
            <div className="space-y-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <h1 className="text-display text-high-contrast leading-none">
                Hi, I'm{' '}
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent">
                  Anten
                </span>
              </h1>
              
              {/* Animated Role */}
              <div className="text-heading-2 text-medium-contrast min-h-[80px] flex items-center justify-center lg:justify-start">
                <TypeAnimation
                  sequence={[
                    'Full-Stack Developer',
                    2000,
                    'AI/ML Researcher',
                    2000,
                    'Software Engineer',
                    2000,
                    'Problem Solver',
                    2000,
                  ]}
                  wrapper="span"
                  speed={50}
                  repeat={Infinity}
                />
              </div>
            </div>

            {/* Description */}
            <p className="text-body-large text-medium-contrast max-w-2xl leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              Computer Science graduate passionate about creating innovative solutions at the intersection of{' '}
              <span className="text-blue-600 dark:text-blue-400 font-medium">AI research</span> and{' '}
              <span className="text-purple-600 dark:text-purple-400 font-medium">full-stack development</span>.
            </p>

            {/* Quick Info */}
            <div className="flex flex-wrap gap-6 text-caption animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-500" />
                <span>New York, USA</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-purple-500" />
                <span>CS Graduate 2025</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-500" />
                <span>3+ Years Experience</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
              <Button
                asChild
                size="lg"
                className="btn-primary hover-glow group"
              >
                <a
                  href="https://drive.google.com/file/d/1hPCqksK4iDhtRClZhwxcocL1b6yCmLsv/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Download className="w-5 h-5 mr-2 group-hover:animate-bounce" />
                  Download Resume
                </a>
              </Button>
              
              <Button
                asChild
                variant="outline"
                size="lg"
                className="btn-secondary hover-glow"
              >
                <a href="#contact">
                  <Mail className="w-5 h-5 mr-2" />
                  Get In Touch
                </a>
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 animate-fade-in-up" style={{ animationDelay: '1s' }}>
              {[
                { href: "https://github.com/antenmanuuel", icon: Github, label: "GitHub" },
                { href: "https://www.linkedin.com/in/anten-manuuel/", icon: Linkedin, label: "LinkedIn" },
                { href: "mailto:antenmanuuel01@gmail.com", icon: Mail, label: "Email" }
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto:') ? undefined : "_blank"}
                  rel={href.startsWith('mailto:') ? undefined : "noopener noreferrer"}
                  className="p-3 glass rounded-xl hover-lift hover-glow focus-ring group"
                  aria-label={label}
                >
                  <Icon className="w-6 h-6 text-medium-contrast group-hover:text-primary transition-colors" />
                </a>
              ))}
            </div>
          </div>

          {/* Profile Image */}
          <div className="lg:w-1/2 flex justify-center animate-scale-in" style={{ animationDelay: '0.4s' }}>
            <div className="relative">
              {/* Glow Effect */}
              <div className="absolute -inset-8 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-full blur-3xl animate-pulse-glow" />
              
              {/* Main Image Container */}
              <div className="relative w-80 h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden glass border-4 border-white/50 dark:border-slate-700/50 hover-lift">
                <img
                  src="/images/profile.jpg"
                  alt="Anten Manuuel"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                />
              </div>
              
              {/* Floating Badges */}
              <div className="absolute -top-4 -right-4 glass rounded-2xl px-4 py-2 animate-float">
                <span className="text-sm font-medium text-blue-600 dark:text-blue-400">CS Graduate</span>
              </div>
              <div className="absolute -bottom-4 -left-4 glass rounded-2xl px-4 py-2 animate-float" style={{ animationDelay: '2s' }}>
                <span className="text-sm font-medium text-purple-600 dark:text-purple-400">3+ Years</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="flex flex-col items-center gap-2 text-low-contrast">
            <span className="text-caption font-medium">Scroll to explore</span>
            <ArrowDown className="w-5 h-5" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;