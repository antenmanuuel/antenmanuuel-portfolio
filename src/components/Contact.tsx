import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Linkedin, Phone, Mail, Clock, MapPin, Send, MessageCircle } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 px-4 py-2">
            Let's Connect
          </Badge>
          <h2 className="text-4xl lg:text-6xl font-black mb-6">
            <span className="text-slate-900 dark:text-white">Get in </span>
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Touch</span>
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
            I'm always open to new opportunities and collaborations. Let's discuss how we can work together!
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-16">
          {/* Email Card */}
          <Card className="group bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:shadow-2xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-2">
            <CardContent className="p-8 text-center">
              <div className="p-4 bg-blue-100 dark:bg-blue-900 rounded-full w-fit mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Mail className="w-8 h-8 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">Email</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-4">Drop me a line anytime</p>
              <a
                href="mailto:antenmanuuel01@gmail.com"
                className="text-blue-600 dark:text-blue-400 font-semibold hover:text-blue-700 dark:hover:text-blue-300 transition-colors break-all"
              >
                antenmanuuel01@gmail.com
              </a>
              <div className="mt-4">
                <Button asChild className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  <a href="mailto:antenmanuuel01@gmail.com">
                    <Send className="w-4 h-4 mr-2" />
                    Send Email
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* LinkedIn Card */}
          <Card className="group bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:shadow-2xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-2">
            <CardContent className="p-8 text-center">
              <div className="p-4 bg-blue-100 dark:bg-blue-900 rounded-full w-fit mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Linkedin className="w-8 h-8 text-[#0077B5]" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">LinkedIn</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-4">Let's connect professionally</p>
              <a
                href="https://www.linkedin.com/in/anten-manuuel"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0077B5] font-semibold hover:text-[#005885] transition-colors"
              >
                /in/anten-manuuel
              </a>
              <div className="mt-4">
                <Button asChild className="w-full bg-[#0077B5] hover:bg-[#005885] text-white">
                  <a href="https://www.linkedin.com/in/anten-manuuel" target="_blank" rel="noopener noreferrer">
                    <Linkedin className="w-4 h-4 mr-2" />
                    Connect
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Phone Card */}
          <Card className="group bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:shadow-2xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-2">
            <CardContent className="p-8 text-center">
              <div className="p-4 bg-green-100 dark:bg-green-900 rounded-full w-fit mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                <Phone className="w-8 h-8 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">Phone</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-4">Call for urgent matters</p>
              <a
                href="tel:+16312027772"
                className="text-green-600 dark:text-green-400 font-semibold hover:text-green-700 dark:hover:text-green-300 transition-colors"
              >
                +1 (631) 202-7772
              </a>
              <div className="mt-4">
                <Button asChild className="w-full bg-green-600 hover:bg-green-700 text-white">
                  <a href="tel:+16312027772">
                    <Phone className="w-4 h-4 mr-2" />
                    Call Now
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Additional Info */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">
          {/* Response Time */}
          <Card className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:shadow-lg transition-all duration-300">
            <CardContent className="p-8 text-center">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Clock className="w-6 h-6 text-amber-600" />
                <h4 className="text-xl font-bold text-slate-900 dark:text-white">Response Time</h4>
              </div>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                I typically respond within <span className="font-bold text-amber-600">24 hours</span> during business days. 
                For urgent matters, please feel free to call directly.
              </p>
            </CardContent>
          </Card>

          {/* Location */}
          <Card className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:shadow-lg transition-all duration-300">
            <CardContent className="p-8 text-center">
              <div className="flex items-center justify-center gap-3 mb-4">
                <MapPin className="w-6 h-6 text-red-600" />
                <h4 className="text-xl font-bold text-slate-900 dark:text-white">Location</h4>
              </div>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                Based in <span className="font-bold text-red-600">New York</span>, open to remote opportunities 
                and willing to relocate for the right position.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <Card className="max-w-3xl mx-auto bg-gradient-to-r from-blue-600 to-purple-600 border-0 text-white">
            <CardContent className="p-12">
              <MessageCircle className="w-16 h-16 mx-auto mb-6 opacity-90" />
              <h3 className="text-3xl font-bold mb-4">Ready to Start a Conversation?</h3>
              <p className="text-xl mb-8 opacity-90 leading-relaxed">
                Whether you have a project in mind, want to discuss opportunities, or just want to connect, 
                I'd love to hear from you. Let's build something amazing together!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="bg-white text-blue-600 hover:bg-gray-100 font-semibold px-8 py-4">
                  <a href="mailto:antenmanuuel01@gmail.com">
                    <Mail className="w-5 h-5 mr-2" />
                    Send Email
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 font-semibold px-8 py-4">
                  <a href="https://www.linkedin.com/in/anten-manuuel" target="_blank" rel="noopener noreferrer">
                    <Linkedin className="w-5 h-5 mr-2" />
                    Connect on LinkedIn
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;