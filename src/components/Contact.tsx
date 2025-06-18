import { Mail, Phone, Linkedin, Send } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="section-padding relative">
      <div className="absolute inset-0 grid-pattern opacity-20" />
      
      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="text-center mb-20 fade-in-up">
          <h2 className="text-4xl md:text-6xl font-bold gradient-text mb-6">
            Get in Touch
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mb-6" />
          <p className="text-xl text-foreground/60 max-w-2xl mx-auto leading-relaxed">
            I'm always open to new opportunities and collaborations. Let's create something amazing together.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {/* Email Card */}
          <a
            href="mailto:antenmanuuel01@gmail.com"
            className="card p-8 text-center spotlight card-hover group fade-in-up stagger-1"
          >
            <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-all duration-300">
              <Mail className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-primary">Email</h3>
            <p className="text-foreground/60 group-hover:text-foreground/80 transition-colors">
              antenmanuuel01@gmail.com
            </p>
          </a>

          {/* LinkedIn Card */}
          <a
            href="https://www.linkedin.com/in/anten-manuuel"
            target="_blank"
            rel="noopener noreferrer"
            className="card p-8 text-center spotlight card-hover group fade-in-up stagger-2"
          >
            <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-all duration-300">
              <Linkedin className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-primary">LinkedIn</h3>
            <p className="text-foreground/60 group-hover:text-foreground/80 transition-colors">
              Connect professionally
            </p>
          </a>

          {/* Phone Card */}
          <a
            href="tel:+16312027772"
            className="card p-8 text-center spotlight card-hover group fade-in-up stagger-3"
          >
            <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-all duration-300">
              <Phone className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-primary">Phone</h3>
            <p className="text-foreground/60 group-hover:text-foreground/80 transition-colors">
              +1 (631) 202-7772
            </p>
          </a>
        </div>

        {/* Response Time Note */}
        <div className="text-center fade-in-up stagger-4">
          <div className="card p-8 max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Send className="w-6 h-6 text-primary" />
              <h3 className="text-xl font-bold text-primary">Quick Response</h3>
            </div>
            <p className="text-foreground/70 leading-relaxed">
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