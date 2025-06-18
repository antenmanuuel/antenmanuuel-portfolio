import { Mail, Phone, Linkedin, MapPin, Clock, Send, Briefcase, MessageCircle, Calendar } from "lucide-react";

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
            I'm excited to start my career and would love to discuss entry-level opportunities, 
            learn about your company, or simply chat about technology and innovation.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Contact Methods */}
          <div className="lg:col-span-2">
            <div className="p-10 rounded-3xl bg-card border border-border hover:border-primary/50 transition-all duration-500 animate-fade-in-up">
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-foreground mb-3">Get In Touch</h3>
                <p className="text-muted-foreground">
                  Ready to start my professional journey. Let's discuss how I can contribute to your team.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Email */}
                <a
                  href="mailto:antenmanuuel01@gmail.com"
                  className="group flex items-center gap-4 p-6 rounded-2xl bg-gradient-to-br from-blue-500/5 to-blue-600/5 border border-blue-500/20 hover:from-blue-500/10 hover:to-blue-600/10 transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500/10 to-blue-600/10 flex items-center justify-center border border-blue-500/20 group-hover:scale-110 transition-transform">
                    <Mail className="w-7 h-7 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground group-hover:text-blue-600 transition-colors">Email</h4>
                    <p className="text-sm text-muted-foreground">antenmanuuel01@gmail.com</p>
                    <p className="text-xs text-blue-600 mt-1">Preferred contact method</p>
                  </div>
                </a>

                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/anten-manuuel"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 p-6 rounded-2xl bg-gradient-to-br from-blue-700/5 to-blue-800/5 border border-blue-700/20 hover:from-blue-700/10 hover:to-blue-800/10 transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-700/10 to-blue-800/10 flex items-center justify-center border border-blue-700/20 group-hover:scale-110 transition-transform">
                    <Linkedin className="w-7 h-7 text-blue-700" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground group-hover:text-blue-700 transition-colors">LinkedIn</h4>
                    <p className="text-sm text-muted-foreground">Professional networking</p>
                    <p className="text-xs text-blue-700 mt-1">Connect with me</p>
                  </div>
                </a>

                {/* Phone */}
                <a
                  href="tel:+16312027772"
                  className="group flex items-center gap-4 p-6 rounded-2xl bg-gradient-to-br from-green-500/5 to-green-600/5 border border-green-500/20 hover:from-green-500/10 hover:to-green-600/10 transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-500/10 to-green-600/10 flex items-center justify-center border border-green-500/20 group-hover:scale-110 transition-transform">
                    <Phone className="w-7 h-7 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground group-hover:text-green-600 transition-colors">Phone</h4>
                    <p className="text-sm text-muted-foreground">+1 (631) 202-7772</p>
                    <p className="text-xs text-green-600 mt-1">Available for calls</p>
                  </div>
                </a>

                {/* Quick Info */}
                <div className="p-6 rounded-2xl bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/20">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="text-sm font-semibold text-green-700 dark:text-green-400">Available for Full-Time</span>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-primary" />
                        <span className="text-sm text-muted-foreground">Location</span>
                      </div>
                      <span className="text-sm font-medium text-foreground">New York, US</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-primary" />
                        <span className="text-sm text-muted-foreground">Response Time</span>
                      </div>
                      <span className="text-sm font-medium text-foreground">Within 24hrs</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Interest Tags */}
              <div className="mt-8 pt-6 border-t border-border/30">
                <h5 className="font-semibold text-foreground text-sm mb-4">Interested In:</h5>
                <div className="flex flex-wrap gap-3">
                  {['Entry-level SWE', 'Junior Developer', 'New Grad Programs', 'Remote/Hybrid', 'Full-Stack Roles', 'ML/AI Positions'].map((item, index) => (
                    <span key={index} className="px-4 py-2 text-sm bg-primary/10 text-primary rounded-xl border border-primary/20 hover:bg-primary/20 transition-colors">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Message CTA */}
            <div className="p-8 rounded-3xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20 animate-fade-in-up animate-delay-200">
              <div className="text-center">
                <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-4">
                  <MessageCircle className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">Ready to Chat?</h3>
                <p className="text-sm text-muted-foreground mb-6">
                  Let's discuss how I can contribute to your team's success.
                </p>
                <a
                  href="mailto:antenmanuuel01@gmail.com?subject=Entry-Level Opportunity&body=Hi Anten, I'd like to discuss a potential opportunity..."
                  className="inline-flex items-center gap-2 w-full justify-center px-6 py-3 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-2xl hover:shadow-lg transition-all duration-300 hover-lift-gentle font-semibold"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </a>
              </div>
            </div>

            {/* Schedule Call */}
            <div className="p-6 rounded-3xl bg-card border border-border animate-fade-in-up animate-delay-300">
              <div className="flex items-center gap-3 mb-4">
                <Calendar className="w-5 h-5 text-primary" />
                <h4 className="font-semibold text-foreground">Schedule a Call</h4>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Prefer a quick call? I'm flexible with timing and happy to accommodate your schedule.
              </p>
              <a
                href="tel:+16312027772"
                className="inline-flex items-center gap-2 w-full justify-center px-4 py-2.5 border border-border rounded-xl hover:border-primary hover:bg-primary/5 transition-all duration-300 text-sm font-medium"
              >
                <Phone className="w-4 h-4" />
                Call Now
              </a>
            </div>

            {/* Professional Status */}
            <div className="p-6 rounded-3xl bg-card border border-border animate-fade-in-up animate-delay-400">
              <h4 className="font-semibold text-foreground mb-4">Professional Status</h4>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  <span className="text-sm text-muted-foreground">Open to opportunities</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                  <span className="text-sm text-muted-foreground">Recent CS graduate</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                  <span className="text-sm text-muted-foreground">Seeking entry-level roles</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center animate-fade-in-up animate-delay-500">
          <div className="max-w-4xl mx-auto p-8 rounded-3xl bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/20">
            <div className="flex items-center justify-center gap-4 mb-6">
              <Briefcase className="w-8 h-8 text-primary" />
              <h3 className="text-2xl font-bold text-foreground">Let's Build Something Great Together</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-6">
              I'm excited to start my career and contribute to innovative projects. Whether you're looking for 
              a junior developer, have an entry-level position, or just want to connect, I'd love to hear from you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:antenmanuuel01@gmail.com"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-2xl hover:shadow-lg transition-all duration-300 hover-lift-gentle font-semibold"
              >
                <Mail className="w-5 h-5" />
                Email Me
              </a>
              <a
                href="https://www.linkedin.com/in/anten-manuuel"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-card border border-border rounded-2xl hover:border-primary hover:bg-primary/5 transition-all duration-300 hover-lift-gentle font-semibold"
              >
                <Linkedin className="w-5 h-5" />
                Connect on LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;