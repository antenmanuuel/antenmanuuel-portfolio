import { Mail, Phone, Linkedin, MapPin, Clock, Send } from "lucide-react";

const Contact = () => {
  const contactMethods = [
    {
      icon: Mail,
      title: "Email",
      value: "antenmanuuel01@gmail.com",
      href: "mailto:antenmanuuel01@gmail.com",
      description: "Best for detailed inquiries",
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
    <section id="contact" className="py-24 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Let's Connect
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Ready to discuss opportunities, collaborations, or just have a chat about technology? 
            I'd love to hear from you.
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
                  className={`group p-8 rounded-3xl bg-gradient-to-br from-background to-background/50 border border-border/50 hover:border-border transition-all duration-500 hover:shadow-lg hover:-translate-y-1 animate-fade-in animate-delay-${(index + 1) * 100}`}
                >
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${method.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <method.icon className="w-8 h-8 text-foreground" />
                  </div>
                  
                  <h3 className="text-xl font-semibold mb-2 text-foreground group-hover:text-foreground/80 transition-colors">
                    {method.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-2 font-medium">
                    {method.value}
                  </p>
                  
                  <p className="text-sm text-muted-foreground">
                    {method.description}
                  </p>

                  <div className="mt-4 flex items-center gap-2 text-sm text-foreground/60 group-hover:text-foreground/80 transition-colors">
                    <Send className="w-4 h-4" />
                    <span>Click to {method.title.toLowerCase()}</span>
                  </div>
                </a>
              ))}
            </div>

            {/* Quick Info Cards */}
            <div className="grid md:grid-cols-2 gap-6 animate-fade-in animate-delay-400">
              <div className="p-6 rounded-3xl bg-gradient-to-br from-background to-background/50 border border-border/50">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500/10 to-purple-600/10 flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Location</h3>
                    <p className="text-sm text-muted-foreground">New York, United States</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">
                  Open to remote opportunities worldwide
                </p>
              </div>

              <div className="p-6 rounded-3xl bg-gradient-to-br from-background to-background/50 border border-border/50">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500/10 to-orange-600/10 flex items-center justify-center">
                    <Clock className="w-6 h-6 text-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Response Time</h3>
                    <p className="text-sm text-muted-foreground">Usually within 24 hours</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">
                  For urgent matters, please call directly
                </p>
              </div>
            </div>
          </div>

          {/* Availability & CTA */}
          <div className="lg:col-span-1">
            <div className="sticky top-32 space-y-6">
              {/* Availability Status */}
              <div className="p-8 rounded-3xl bg-gradient-to-br from-green-500/5 to-green-600/5 border border-green-500/20 animate-fade-in animate-delay-500">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                  <span className="text-sm font-semibold text-green-700 dark:text-green-400">Available for opportunities</span>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  Ready to Start
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  I'm actively seeking full-time software engineering positions and exciting project collaborations. Let's discuss how I can contribute to your team's success.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-foreground/60"></div>
                    <span>Full-time positions</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-foreground/60"></div>
                    <span>Contract work</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-foreground/60"></div>
                    <span>Consulting projects</span>
                  </div>
                </div>
              </div>

              {/* Quick Action */}
              <div className="p-6 rounded-3xl bg-gradient-to-br from-foreground/5 to-foreground/10 border border-border/50 animate-fade-in animate-delay-600">
                <h4 className="font-semibold text-foreground mb-3">Quick Start</h4>
                <p className="text-sm text-muted-foreground mb-4">
                  Have a specific project in mind? Let's jump on a call to discuss the details.
                </p>
                <a
                  href="mailto:antenmanuuel01@gmail.com?subject=Project Discussion&body=Hi Anten, I'd like to discuss a potential project opportunity..."
                  className="inline-flex items-center gap-2 w-full justify-center px-6 py-3 bg-foreground text-background rounded-xl hover:bg-foreground/90 transition-all duration-300 hover:shadow-md font-medium"
                >
                  <Mail className="w-4 h-4" />
                  Start Conversation
                </a>
              </div>

              {/* Social Proof */}
              <div className="text-center animate-fade-in animate-delay-700">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-background/50 border border-border/50">
                  <span className="text-sm text-muted-foreground">Trusted by</span>
                  <span className="text-sm font-semibold text-foreground">500+ researchers</span>
                  <span className="text-lg">🔬</span>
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