import { Mail, Phone, Linkedin, MapPin, Clock, Send, Briefcase, GraduationCap } from "lucide-react";

const Contact = () => {
  const contactMethods = [
    {
      icon: Mail,
      title: "Email",
      value: "antenmanuuel01@gmail.com",
      href: "mailto:antenmanuuel01@gmail.com",
      description: "Best for detailed discussions",
      color: "from-blue-500/10 to-blue-600/10"
    },
    {
      icon: Linkedin,
      title: "LinkedIn",
      value: "Connect professionally",
      href: "https://www.linkedin.com/in/anten-manuuel",
      description: "Professional networking",
      color: "from-blue-700/10 to-blue-800/10"
    },
    {
      icon: Phone,
      title: "Phone",
      value: "+1 (631) 202-7772",
      href: "tel:+16312027772",
      description: "For urgent matters",
      color: "from-green-500/10 to-green-600/10"
    }
  ];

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

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Methods */}
          <div className="lg:col-span-2">
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              {contactMethods.map((method, index) => (
                <a
                  key={index}
                  href={method.href}
                  target={method.href.startsWith('http') ? '_blank' : undefined}
                  rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className={`group p-8 rounded-3xl bg-card border border-border hover:border-primary/50 transition-all duration-500 hover-lift-gentle animate-fade-in-up animate-delay-${(index + 1) * 100}`}
                >
                  <div className={`w-16 h-16 rounded-3xl bg-gradient-to-br ${method.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-border`}>
                    <method.icon className="w-8 h-8 text-foreground" />
                  </div>
                  
                  <h3 className="text-xl font-semibold mb-2 text-foreground group-hover:text-primary transition-colors">
                    {method.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-2 font-medium">
                    {method.value}
                  </p>
                  
                  <p className="text-sm text-muted-foreground mb-4">
                    {method.description}
                  </p>

                  <div className="flex items-center gap-2 text-sm text-primary group-hover:text-primary/80 transition-colors">
                    <Send className="w-4 h-4" />
                    <span>Click to {method.title.toLowerCase()}</span>
                  </div>
                </a>
              ))}
            </div>

            {/* Quick Info Cards */}
            <div className="grid md:grid-cols-2 gap-6 animate-fade-in-up animate-delay-400">
              <div className="p-6 rounded-3xl bg-card border border-border">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500/10 to-purple-600/10 flex items-center justify-center border border-border">
                    <MapPin className="w-6 h-6 text-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Location</h3>
                    <p className="text-sm text-muted-foreground">New York, United States</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">
                  Open to remote, hybrid, and on-site opportunities
                </p>
              </div>

              <div className="p-6 rounded-3xl bg-card border border-border">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500/10 to-orange-600/10 flex items-center justify-center border border-border">
                    <Clock className="w-6 h-6 text-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Response Time</h3>
                    <p className="text-sm text-muted-foreground">Usually within 24 hours</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">
                  Quick to respond and eager to discuss opportunities
                </p>
              </div>
            </div>
          </div>

          {/* Availability & CTA */}
          <div className="lg:col-span-1">
            <div className="sticky top-32 space-y-6">
              {/* Availability Status */}
              <div className="p-8 rounded-3xl bg-gradient-to-br from-green-500/5 to-green-600/5 border border-green-500/20 animate-fade-in-up animate-delay-500">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-4 h-4 rounded-full bg-green-500 animate-pulse"></div>
                  <span className="text-sm font-semibold text-green-700 dark:text-green-400">Available for Full-Time Opportunities</span>
                </div>
                <div className="flex items-center gap-3 mb-4">
                  <GraduationCap className="w-6 h-6 text-primary" />
                  <h3 className="text-xl font-bold text-foreground">
                    Recent Graduate
                  </h3>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  I'm actively seeking entry-level software engineering positions where I can apply my 
                  academic knowledge, contribute to meaningful projects, and grow alongside experienced professionals.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                    <span>Entry-level software engineer roles</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                    <span>Junior developer positions</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                    <span>New graduate programs</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                    <span>Graduate training programs</span>
                  </div>
                </div>
              </div>

              {/* Quick Action */}
              <div className="p-6 rounded-3xl bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/20 animate-fade-in-up animate-delay-600">
                <div className="flex items-center gap-3 mb-3">
                  <Briefcase className="w-5 h-5 text-primary" />
                  <h4 className="font-semibold text-foreground">Ready to Start</h4>
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  I'm excited to begin my professional journey and contribute to your team's success.
                </p>
                <a
                  href="mailto:antenmanuuel01@gmail.com?subject=Entry-Level Opportunity&body=Hi Anten, I'd like to discuss a potential opportunity for a recent CS graduate..."
                  className="inline-flex items-center gap-2 w-full justify-center px-6 py-3 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-2xl hover:shadow-lg transition-all duration-300 hover-lift-gentle font-semibold"
                >
                  <Mail className="w-4 h-4" />
                  Discuss Opportunities
                </a>
              </div>

              {/* Graduate Status */}
              <div className="text-center animate-fade-in-up animate-delay-700">
                <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-card border border-border">
                  <GraduationCap className="w-5 h-5 text-primary" />
                  <span className="text-sm font-semibold text-foreground">Class of 2025</span>
                  <span className="text-lg">🎓</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;