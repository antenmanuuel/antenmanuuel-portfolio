import { Mail, Phone, Linkedin, Send, MapPin, Clock } from "lucide-react";

const Contact = () => {
  const contactMethods = [
    {
      icon: Mail,
      title: "Email",
      subtitle: "Drop me a line",
      value: "antenmanuuel01@gmail.com",
      href: "mailto:antenmanuuel01@gmail.com",
      color: "from-blue-500/20 to-blue-600/20"
    },
    {
      icon: Linkedin,
      title: "LinkedIn",
      subtitle: "Let's connect",
      value: "Connect professionally",
      href: "https://www.linkedin.com/in/anten-manuuel",
      color: "from-blue-600/20 to-blue-700/20"
    },
    {
      icon: Phone,
      title: "Phone",
      subtitle: "Call me directly",
      value: "+1 (631) 202-7772",
      href: "tel:+16312027772",
      color: "from-green-500/20 to-green-600/20"
    }
  ];

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-primary/3 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-20 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Get in <span className="text-gradient">Touch</span>
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-primary to-primary/50 mx-auto rounded-full mb-6" />
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            I'm always open to new opportunities and collaborations. Whether you have a project in mind, 
            want to discuss technology, or just say hello, I'd love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {contactMethods.map((method, index) => (
            <a
              key={index}
              href={method.href}
              target={method.href.startsWith('http') ? '_blank' : undefined}
              rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className={`group glass rounded-2xl p-8 text-center hover-lift hover-glow transition-all duration-500 animate-scale-in relative overflow-hidden`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${method.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="relative z-10">
                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-all duration-300 group-hover:scale-110">
                  <method.icon className="w-8 h-8 text-primary group-hover:animate-bounce" />
                </div>
                
                <h3 className="text-xl font-semibold mb-2 text-foreground group-hover:text-primary transition-colors">
                  {method.title}
                </h3>
                
                <p className="text-sm text-muted-foreground mb-3 font-medium">
                  {method.subtitle}
                </p>
                
                <p className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                  {method.value}
                </p>

                {/* Hover Effect */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <Send className="w-4 h-4 text-primary animate-bounce" />
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Additional Info Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="glass rounded-2xl p-8 hover-lift transition-all duration-500 animate-fade-in-up animate-delay-400">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-primary/10 rounded-xl">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Location</h3>
                <p className="text-muted-foreground">
                  New York, United States
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Open to remote opportunities worldwide
                </p>
              </div>
            </div>
          </div>

          <div className="glass rounded-2xl p-8 hover-lift transition-all duration-500 animate-fade-in-up animate-delay-500">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-primary/10 rounded-xl">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Response Time</h3>
                <p className="text-muted-foreground">
                  Usually within 24 hours
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  For urgent matters, please call directly
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center animate-fade-in-up animate-delay-600">
          <div className="glass rounded-2xl p-8 max-w-3xl mx-auto">
            <h3 className="text-2xl font-semibold text-foreground mb-4">
              Ready to Start a <span className="text-gradient">Conversation?</span>
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Whether you're looking for a dedicated developer, have an exciting project idea, 
              or want to discuss the latest in technology, I'm here to listen and contribute.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:antenmanuuel01@gmail.com"
                className="group inline-flex items-center gap-3 px-8 py-4 text-lg font-semibold text-primary-foreground bg-primary hover:bg-primary/90 rounded-xl transition-all duration-300 hover-lift magnetic shadow-lg"
              >
                <Mail className="w-6 h-6 group-hover:animate-bounce" />
                Send Email
              </a>
              <a
                href="https://www.linkedin.com/in/anten-manuuel"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 px-8 py-4 text-lg font-semibold text-muted-foreground bg-secondary/50 hover:bg-secondary border border-border/50 rounded-xl transition-all duration-300 hover-lift magnetic"
              >
                <Linkedin className="w-6 h-6 group-hover:animate-bounce" />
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