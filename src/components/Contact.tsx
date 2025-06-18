import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Linkedin, Phone, Mail, Clock, MapPin } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="section-padding bg-gradient-to-b from-background to-muted/30 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 pointer-events-none" />
      <div className="absolute inset-0 bg-grid-white/[0.02] pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2 text-sm font-medium">
            Let's Connect
          </Badge>
          <h2 className="text-4xl lg:text-6xl font-bold bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent mb-6">
            Get in Touch
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            I'm always open to new opportunities and collaborations. Let's discuss how we can work together!
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-12">
          {/* Email Card */}
          <Card className="group relative transform transition-all duration-300 hover:-translate-y-2 border-border/50 bg-card/50 backdrop-blur-sm hover:bg-card/80">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl blur-xl opacity-0 group-hover:opacity-70 transition-all duration-500" />
            <CardContent className="relative p-8 text-center">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" />
              <div className="relative z-10">
                <div className="p-4 bg-primary/10 rounded-full w-fit mx-auto mb-4 transform transition-transform duration-300 group-hover:scale-110">
                  <Mail className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">Email</h3>
                <p className="text-muted-foreground mb-4">Drop me a line anytime</p>
                <a
                  href="mailto:antenmanuuel01@gmail.com"
                  className="text-foreground font-medium hover:text-primary transition-colors break-all"
                >
                  antenmanuuel01@gmail.com
                </a>
              </div>
            </CardContent>
          </Card>

          {/* LinkedIn Card */}
          <Card className="group relative transform transition-all duration-300 hover:-translate-y-2 border-border/50 bg-card/50 backdrop-blur-sm hover:bg-card/80">
            <div className="absolute inset-0 bg-gradient-to-r from-[#0077B5]/10 to-[#0077B5]/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-70 transition-all duration-500" />
            <CardContent className="relative p-8 text-center">
              <div className="absolute inset-0 bg-gradient-to-br from-[#0077B5]/5 to-[#0077B5]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" />
              <div className="relative z-10">
                <div className="p-4 bg-[#0077B5]/10 rounded-full w-fit mx-auto mb-4 transform transition-transform duration-300 group-hover:scale-110">
                  <Linkedin className="w-8 h-8 text-[#0077B5]" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-[#0077B5] transition-colors">LinkedIn</h3>
                <p className="text-muted-foreground mb-4">Let's connect professionally</p>
                <a
                  href="https://www.linkedin.com/in/anten-manuuel"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground font-medium hover:text-[#0077B5] transition-colors"
                >
                  /in/anten-manuuel
                </a>
              </div>
            </CardContent>
          </Card>

          {/* Phone Card */}
          <Card className="group relative transform transition-all duration-300 hover:-translate-y-2 border-border/50 bg-card/50 backdrop-blur-sm hover:bg-card/80">
            <div className="absolute inset-0 bg-gradient-to-r from-accent/10 to-accent/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-70 transition-all duration-500" />
            <CardContent className="relative p-8 text-center">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" />
              <div className="relative z-10">
                <div className="p-4 bg-accent/10 rounded-full w-fit mx-auto mb-4 transform transition-transform duration-300 group-hover:scale-110">
                  <Phone className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-accent transition-colors">Phone</h3>
                <p className="text-muted-foreground mb-4">Call for urgent matters</p>
                <a
                  href="tel:+16312027772"
                  className="text-foreground font-medium hover:text-accent transition-colors"
                >
                  +1 (631) 202-7772
                </a>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Additional Info Cards */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Response Time */}
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:bg-card/80 transition-all duration-300">
            <CardContent className="p-8 text-center">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Clock className="w-6 h-6 text-primary" />
                <h4 className="text-xl font-semibold text-foreground">Response Time</h4>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                I typically respond within <span className="text-primary font-medium">24 hours</span> during business days. 
                For urgent matters, please feel free to call directly.
              </p>
            </CardContent>
          </Card>

          {/* Location */}
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:bg-card/80 transition-all duration-300">
            <CardContent className="p-8 text-center">
              <div className="flex items-center justify-center gap-3 mb-4">
                <MapPin className="w-6 h-6 text-accent" />
                <h4 className="text-xl font-semibold text-foreground">Location</h4>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Based in <span className="text-accent font-medium">New York</span>, open to remote opportunities 
                and willing to relocate for the right position.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <Card className="max-w-2xl mx-auto border-border/50 bg-card/50 backdrop-blur-sm">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-foreground mb-4">Ready to Start a Conversation?</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Whether you have a project in mind, want to discuss opportunities, or just want to connect, 
                I'd love to hear from you. Let's build something amazing together!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="mailto:antenmanuuel01@gmail.com"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-all duration-300 hover:scale-105"
                >
                  <Mail className="w-5 h-5" />
                  Send Email
                </a>
                <a
                  href="https://www.linkedin.com/in/anten-manuuel"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-[#0077B5] text-white rounded-lg font-medium hover:bg-[#0077B5]/90 transition-all duration-300 hover:scale-105"
                >
                  <Linkedin className="w-5 h-5" />
                  Connect on LinkedIn
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;