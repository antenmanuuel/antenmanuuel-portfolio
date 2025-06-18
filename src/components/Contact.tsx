import { Mail, Phone, Linkedin } from "lucide-react";

const Contact = () => {
  const contactMethods = [
    {
      icon: Mail,
      title: "Email",
      value: "antenmanuuel01@gmail.com",
      href: "mailto:antenmanuuel01@gmail.com"
    },
    {
      icon: Linkedin,
      title: "LinkedIn",
      value: "Connect professionally",
      href: "https://www.linkedin.com/in/anten-manuuel"
    },
    {
      icon: Phone,
      title: "Phone",
      value: "+1 (631) 202-7772",
      href: "tel:+16312027772"
    }
  ];

  return (
    <section id="contact" className="section-padding">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Get in Touch
          </h2>
          <div className="w-16 h-1 bg-foreground mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            I'm always open to new opportunities and collaborations. Feel free to reach out through any of these channels.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {contactMethods.map((method, index) => (
            <a
              key={index}
              href={method.href}
              target={method.href.startsWith('http') ? '_blank' : undefined}
              rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className={`p-6 bg-card rounded-lg border border-border text-center hover-lift animate-fade-in animate-delay-${(index + 1) * 100}`}
            >
              <div className="w-12 h-12 mx-auto mb-4 rounded-lg bg-muted flex items-center justify-center">
                <method.icon className="w-6 h-6 text-foreground" />
              </div>
              
              <h3 className="text-lg font-semibold mb-2 text-foreground">
                {method.title}
              </h3>
              
              <p className="text-sm text-muted-foreground">
                {method.value}
              </p>
            </a>
          ))}
        </div>

        {/* Additional Info */}
        <div className="grid md:grid-cols-2 gap-6 animate-fade-in animate-delay-400">
          <div className="p-6 bg-card rounded-lg border border-border">
            <h3 className="text-lg font-semibold text-foreground mb-2">Location</h3>
            <p className="text-muted-foreground">
              New York, United States
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Open to remote opportunities worldwide
            </p>
          </div>

          <div className="p-6 bg-card rounded-lg border border-border">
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
    </section>
  );
};

export default Contact;