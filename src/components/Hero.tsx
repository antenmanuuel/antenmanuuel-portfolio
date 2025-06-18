import { TypeAnimation } from 'react-type-animation';
import { ArrowDown, Download, Github, Linkedin, Mail, MapPin, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      {/* Modern geometric background */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-400/10 rounded-full blur-2xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Profile Section */}
          <div className="lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left">
            {/* Status Badge */}
            <Badge className="mb-6 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 px-4 py-2 text-sm font-medium">
              🟢 Available for hire
            </Badge>

            {/* Main Heading */}
            <h1 className="text-5xl lg:text-7xl font-black mb-6 leading-tight">
              <span className="text-slate-900 dark:text-white">Hi, I'm</span>
              <br />
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                Anten Manuuel
              </span>
              <span className="inline-block ml-4 animate-bounce">👋</span>
            </h1>

            {/* Animated Role */}
            <div className="text-2xl lg:text-3xl font-semibold text-slate-700 dark:text-slate-300 mb-6 h-20 flex items-center">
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
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
              />
            </div>

            {/* Description */}
            <p className="text-xl text-slate-600 dark:text-slate-400 mb-8 max-w-2xl leading-relaxed">
              Computer Science graduate passionate about creating innovative solutions. 
              Seeking opportunities in <span className="font-bold text-blue-600 dark:text-blue-400">full-stack development</span>, 
              <span className="font-bold text-purple-600 dark:text-purple-400"> frontend/backend roles</span>, or 
              <span className="font-bold text-indigo-600 dark:text-indigo-400"> AI-based positions</span>.
            </p>

            {/* Quick Info */}
            <div className="flex flex-wrap gap-4 mb-8 text-sm text-slate-600 dark:text-slate-400">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-500" />
                <span>New York, USA</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-purple-500" />
                <span>CS Graduate 2025</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button
                asChild
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <a
                  href="https://drive.google.com/file/d/1hPCqksK4iDhtRClZhwxcocL1b6yCmLsv/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Download className="w-5 h-5 mr-2" />
                  Download Resume
                </a>
              </Button>
              
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-2 border-slate-300 dark:border-slate-600 hover:border-blue-500 dark:hover:border-blue-400 font-semibold px-8 py-4 rounded-xl transition-all duration-300 transform hover:scale-105"
              >
                <a href="#contact">
                  <Mail className="w-5 h-5 mr-2" />
                  Get In Touch
                </a>
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              <a
                href="https://github.com/antenmanuuel"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white dark:bg-slate-800 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-110 border border-slate-200 dark:border-slate-700"
              >
                <Github className="w-6 h-6 text-slate-700 dark:text-slate-300" />
              </a>
              
              <a
                href="https://www.linkedin.com/in/anten-manuuel/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white dark:bg-slate-800 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-110 border border-slate-200 dark:border-slate-700"
              >
                <Linkedin className="w-6 h-6 text-blue-600" />
              </a>
              
              <a
                href="mailto:antenmanuuel01@gmail.com"
                className="p-3 bg-white dark:bg-slate-800 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-110 border border-slate-200 dark:border-slate-700"
              >
                <Mail className="w-6 h-6 text-purple-600" />
              </a>
            </div>
          </div>

          {/* Profile Image */}
          <div className="lg:w-1/2 flex justify-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full blur-2xl opacity-30 animate-pulse"></div>
              <div className="relative w-80 h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-8 border-white dark:border-slate-800 shadow-2xl bg-gradient-to-br from-blue-100 to-purple-100 dark:from-slate-700 dark:to-slate-800">
                <img
                  src="/images/profile.jpg"
                  alt="Anten Manuuel"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                />
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg animate-bounce">
                CS Graduate
              </div>
              <div className="absolute -bottom-4 -left-4 bg-purple-500 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg animate-bounce delay-500">
                3+ Years Exp
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="flex flex-col items-center gap-2 text-slate-600 dark:text-slate-400">
            <span className="text-sm font-medium">Scroll to explore</span>
            <ArrowDown className="w-5 h-5" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;