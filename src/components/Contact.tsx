import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Linkedin, Phone, Mail, Clock, MapPin, Send, MessageCircle, Zap } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="section-padding bg-gradient-to-br from-white to-blue-50/30 dark:from-slate-800 dark:to-slate-900 noise-texture">
      <div className="container-padding">
        {/* Section Header */}
        <div className="text-center mb-20 animate-fade-in-up">
          <Badge className="mb-6 bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 px-6 py-2 text-sm font-medium">
            Let's Connect
          </Badge>
          <h2 className="text-heading-1 text-high-contrast mb-6">
            Get in{' '}
            <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              Touch
            </span>
          </h2>
          <p className="text-body-large text-medium-contrast max-w-3xl mx-auto">
            I'm always open to new opportunities and collaborations. Let's discuss how we can work together!
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-20">
          {/* Email Card */}
          <Card className="card-interactive group animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-high-contrast mb-3">Email</h3>
              <p className="text-medium-contrast mb-4">Drop me a line anytime</p>
              <a
                href="mailto:antenmanuuel01@gmail.com"
                className="text-blue-600 dark:text-blue-400 font-semibold hover:text-blue-700 dark:hover:text-blue-300 transition-colors break-all"
              >
                antenmanuuel01@gmail.com
              </a>
              <div className="mt-6">
                <Button asChild className="btn-primary w-full group">
                  <a href="mailto:antenmanuuel01@gmail.com">
                    <Send className="w-4 h-4 mr-2 group-hover:translate-x-1 transition-transform" />
                    Send Email
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* LinkedIn Card */}
          <Card className="card-interactive group animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Linkedin className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-high-contrast mb-3">LinkedIn</h3>
              <p className="text-medium-contrast mb-4">Let's connect professionally</p>
              <a
                href="https://www.linkedin.com/in/anten-manuuel"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 dark:text-blue-400 font-semibold hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
              >
                /in/anten-manuuel
              </a>
              <div className="mt-6">
                <Button asChild className="w-full bg-blue-600 hover:bg-blue-700 text-white focus-ring group">
                  <a href="https://www.linkedin.com/in/anten-manuuel" target="_blank" rel="noopener noreferrer">
                    <Linkedin className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                    Connect
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Phone Card */}
          <Card className="card-interactive group animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-700 to-blue-800 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Phone className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-high-contrast mb-3">Phone</h3>
              <p className="text-medium-contrast mb-4">Call for urgent matters</p>
              <a
                href="tel:+16312027772"
                className="text-blue-600 dark:text-blue-400 font-semibold hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
              >
                +1 (631) 202-7772
              </a>
              <div className="mt-6">
                <Button asChild className="w-full bg-blue-700 hover:bg-blue-800 text-white focus-ring group">
                  <a href="tel:+16312027772">
                    <Phone className="w-4 h-4 mr-2 group-hover:rotate-12 transition-transform" />
                    Call Now
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Additional Info */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-20">
          {/* Response Time */}
          <Card className="card-interactive animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <CardContent className="p-8 text-center">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-xl font-bold text-high-contrast">Response Time</h4>
              </div>
              <p className="text-medium-contrast leading-relaxed">
                I typically respond within <span className="font-bold text-blue-600 dark:text-blue-400">24 hours</span> during business days. 
                For urgent matters, please feel free to call directly.
              </p>
            </CardContent>
          </Card>

          {/* Location */}
          <Card className="card-interactive animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
            <CardContent className="p-8 text-center">
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-xl font-bold text-high-contrast">Location</h4>
              </div>
              <p className="text-medium-contrast leading-relaxed">
                Based in <span className="font-bold text-blue-600 dark:text-blue-400">New York</span>, open to remote opportunities 
                and willing to relocate for the right position.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Call to Action */}
        <div className="text-center animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <Card className="max-w-4xl mx-auto overflow-hidden">
            <div className="relative p-12 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white">
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl transform translate-x-20 -translate-y-20" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full blur-2xl transform -translate-x-16 translate-y-16" />
              
              <div className="relative z-10">
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <MessageCircle className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-3xl font-bold mb-4">Ready to Start a Conversation?</h3>
                <p className="text-xl mb-8 opacity-90 leading-relaxed max-w-2xl mx-auto">
                  Whether you have a project in mind, want to discuss opportunities, or just want to connect, 
                  I'd love to hear from you. Let's build something amazing together!
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button asChild size="lg" className="bg-white text-blue-600 hover:bg-gray-100 font-semibold px-8 py-4 group">
                    <a href="mailto:antenmanuuel01@gmail.com">
                      <Mail className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
                      Send Email
                    </a>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 font-semibold px-8 py-4 group">
                    <a href="https://www.linkedin.com/in/anten-manuuel" target="_blank" rel="noopener noreferrer">
                      <Linkedin className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                      Connect on LinkedIn
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;