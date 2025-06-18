import { Mail, Phone, Linkedin, MapPin, Clock, Send, Users, Globe, Building } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="section-padding bg-gradient-to-b from-muted/30 to-background">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Let's Connect
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Ready to start my career and contribute to innovative projects. Let's discuss opportunities!
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Methods */}
          <div className="space-y-6 animate-fade-in-up">
            <h3 className="text-2xl font-bold text-foreground mb-8">Get In Touch</h3>
            
            {/* Email */}
            <a
              href="mailto:antenmanuuel01@gmail.com"
              className="group flex items-center gap-6 p-6 rounded-3xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover-lift-gentle"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500/10 to-blue-600/10 flex items-center justify-center border border-blue-500/20 group-hover:scale-110 transition-transform">
                <Mail className="w-8 h-8 text-blue-600" />
              </div>
              <div>
                <h4 className="text-xl font-semibold text-foreground group-hover:text-blue-600 transition-colors">Email</h4>
                <p className="text-muted-foreground">antenmanuuel01@gmail.com</p>
                <p className="text-sm text-blue-600 mt-1">Preferred contact method</p>
              </div>
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/anten-manuuel"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-6 p-6 rounded-3xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover-lift-gentle"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-700/10 to-blue-800/10 flex items-center justify-center border border-blue-700/20 group-hover:scale-110 transition-transform">
                <Linkedin className="w-8 h-8 text-blue-700" />
              </div>
              <div>
                <h4 className="text-xl font-semibold text-foreground group-hover:text-blue-700 transition-colors">LinkedIn</h4>
                <p className="text-muted-foreground">Professional networking</p>
                <p className="text-sm text-blue-700 mt-1">Connect with me</p>
              </div>
            </a>

            {/* Phone */}
            <div className="group p-6 rounded-3xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover-lift-gentle">
              <a
                href="tel:+16312027772"
                className="flex items-center gap-6 mb-6"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-500/10 to-green-600/10 flex items-center justify-center border border-green-500/20 group-hover:scale-110 transition-transform">
                  <Phone className="w-8 h-8 text-green-600" />
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-foreground group-hover:text-green-600 transition-colors">Phone</h4>
                  <p className="text-muted-foreground">+1 (631) 202-7772</p>
                  <p className="text-sm text-green-600 mt-1">Available for calls</p>
                </div>
              </a>

              {/* Looking For section moved here */}
              <div className="pt-4 border-t border-border/30">
                <h4 className="font-semibold text-foreground mb-3">Looking For:</h4>
                <div className="flex flex-wrap gap-2">
                  {['Entry-level SWE', 'Junior Developer', 'New Grad Programs', 'Full-Stack Roles'].map((item, index) => (
                    <span key={index} className="px-3 py-1.5 text-sm bg-primary/10 text-primary rounded-xl border border-primary/20">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Quick Info & CTA */}
          <div className="space-y-8 animate-fade-in-up animate-delay-200">
            {/* Status Card */}
            <div className="p-8 rounded-3xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-4 h-4 rounded-full bg-green-500 animate-pulse"></div>
                <span className="text-lg font-semibold text-green-700 dark:text-green-400">Available for Full-Time Opportunities</span>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-primary" />
                    <span className="text-muted-foreground">Location</span>
                  </div>
                  <span className="font-medium text-foreground">New York, US</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-primary" />
                    <span className="text-muted-foreground">Response Time</span>
                  </div>
                  <span className="font-medium text-foreground">Within 24 hours</span>
                </div>
              </div>
            </div>

            {/* Work Preferences Card */}
            <div className="p-8 rounded-3xl bg-card border border-border">
              <h4 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-3">
                <Users className="w-6 h-6 text-primary" />
                Work Preferences
              </h4>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-green-500/10 to-green-600/10 border border-green-500/20">
                  <Building className="w-6 h-6 text-green-600" />
                  <div>
                    <h5 className="font-semibold text-green-700 dark:text-green-400">In-Person</h5>
                    <p className="text-sm text-muted-foreground">Open to office-based roles</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-blue-500/10 to-blue-600/10 border border-blue-500/20">
                  <Users className="w-6 h-6 text-blue-600" />
                  <div>
                    <h5 className="font-semibold text-blue-700 dark:text-blue-400">Hybrid</h5>
                    <p className="text-sm text-muted-foreground">Flexible office & remote mix</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-purple-500/10 to-purple-600/10 border border-purple-500/20">
                  <Globe className="w-6 h-6 text-purple-600" />
                  <div>
                    <h5 className="font-semibold text-purple-700 dark:text-purple-400">Fully Remote</h5>
                    <p className="text-sm text-muted-foreground">Remote-first opportunities</p>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Card */}
            <div className="p-8 rounded-3xl bg-card border border-border text-center">
              <h3 className="text-2xl font-bold text-foreground mb-4">Ready to Chat?</h3>
              <p className="text-muted-foreground mb-6">
                Let's discuss how I can contribute to your team's success.
              </p>
              <a
                href="mailto:antenmanuuel01@gmail.com?subject=Entry-Level Opportunity&body=Hi Anten, I'd like to discuss a potential opportunity..."
                className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-2xl hover:shadow-lg transition-all duration-300 hover-lift-gentle font-semibold"
              >
                <Send className="w-5 h-5" />
                Send Message
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;