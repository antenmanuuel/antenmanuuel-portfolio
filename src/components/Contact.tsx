import { Mail, Phone, Linkedin } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="section-padding">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Get in Touch
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto rounded-full mb-6" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            I'm always open to new opportunities and collaborations. Feel free to reach out through any of these channels.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {/* Email Card */}
          <a
            href="mailto:antenmanuuel01@gmail.com"
            className="bg-card border border-border rounded-lg p-6 text-center hover-lift group animate-fade-in-up animate-delay-100"
          >
            <div className="w-12 h-12 mx-auto mb-4 rounded-lg bg-secondary flex items-center justify-center group-hover:bg-secondary/80 transition-colors">
              <Mail className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-2 text-foreground">Email</h3>
            <p className="text-sm text-muted-foreground">
              antenmanuuel01@gmail.com
            </p>
          </a>

          {/* LinkedIn Card */}
          <a
            href="https://www.linkedin.com/in/anten-manuuel"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-card border border-border rounded-lg p-6 text-center hover-lift group animate-fade-in-up animate-delay-200"
          >
            <div className="w-12 h-12 mx-auto mb-4 rounded-lg bg-secondary flex items-center justify-center group-hover:bg-secondary/80 transition-colors">
              <Linkedin className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-2 text-foreground">LinkedIn</h3>
            <p className="text-sm text-muted-foreground">
              Connect professionally
            </p>
          </a>

          {/* Phone Card */}
          <a
            href="tel:+16312027772"
            className="bg-card border border-border rounded-lg p-6 text-center hover-lift group animate-fade-in-up animate-delay-300"
          >
            <div className="w-12 h-12 mx-auto mb-4 rounded-lg bg-secondary flex items-center justify-center group-hover:bg-secondary/80 transition-colors">
              <Phone className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold mb-2 text-foreground">Phone</h3>
            <p className="text-sm text-muted-foreground">
              +1 (631) 202-7772
            </p>
          </a>
        </div>

        {/* Response Time Note */}
        <div className="text-center animate-fade-in-up animate-delay-400">
          <div className="bg-card border border-border rounded-lg p-6 max-w-2xl mx-auto">
            <p className="text-sm text-muted-foreground">
              I typically respond within 24 hours during business days. For urgent matters,
              please feel free to call directly.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;