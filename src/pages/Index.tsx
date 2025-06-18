import { Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import { ChevronUp } from "lucide-react";
import Navigation from "../components/Navigation";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Contact from "../components/Contact";
import Experience from "../components/Experience";

const HomePage = () => {
  const { education, workExperience } = Experience();
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <>
      <Navigation />
      <Hero />
      <About />

      {/* Education Section */}
      <section id="education" className="section-padding relative">
        <div className="absolute inset-0 grid-pattern opacity-20" />
        
        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="text-center mb-20 fade-in-up">
            <h2 className="text-4xl md:text-6xl font-bold gradient-text mb-6">
              Education
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
          </div>

          <div className="space-y-8">
            {education.map((edu, index) => (
              <div
                key={index}
                className={`card p-8 lg:p-12 spotlight card-hover fade-in-up stagger-${index + 1}`}
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
                  <div>
                    <h3 className="text-3xl font-bold text-primary mb-3">{edu.degree}</h3>
                    <p className="text-xl text-foreground/80 font-medium">{edu.institution}</p>
                  </div>
                  <div className="mt-4 lg:mt-0">
                    <span className="px-4 py-2 rounded-xl bg-primary/10 border border-primary/20 text-primary font-medium">
                      {edu.period}
                    </span>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="card p-6 bg-background/30">
                    <h4 className="text-lg font-bold text-primary mb-3">Specialization</h4>
                    <p className="text-foreground/80">{edu.specialization}</p>
                  </div>

                  <div className="card p-6 bg-background/30">
                    <h4 className="text-lg font-bold text-primary mb-4">Key Coursework</h4>
                    <div className="grid grid-cols-1 gap-2">
                      {edu.coursework.slice(0, 6).map((course, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <div className="w-2 h-2 rounded-full bg-primary/70" />
                          <span className="text-foreground/80 text-sm">{course}</span>
                        </div>
                      ))}
                      {edu.coursework.length > 6 && (
                        <div className="text-foreground/50 text-sm mt-2">
                          +{edu.coursework.length - 6} more courses
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work Experience Section */}
      <section id="work-experience" className="section-padding relative">
        <div className="absolute inset-0 grid-pattern opacity-20" />
        
        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="text-center mb-20 fade-in-up">
            <h2 className="text-4xl md:text-6xl font-bold gradient-text mb-6">
              Work Experience
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/20 via-primary/60 to-primary/20" />

            <div className="space-y-16">
              {workExperience.map((job, index) => (
                <div
                  key={index}
                  className={`relative fade-in-up stagger-${index + 1}`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-6 w-5 h-5 bg-primary rounded-full border-4 border-background shadow-lg shadow-primary/50 z-10">
                    <div className="absolute inset-0 rounded-full bg-primary animate-ping opacity-30" />
                  </div>

                  <div className="ml-20">
                    <div className="card p-8 lg:p-12 spotlight card-hover">
                      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
                        <div>
                          <h3 className="text-2xl font-bold text-primary mb-2">{job.title}</h3>
                          <p className="text-xl text-foreground/80 font-medium">{job.company}</p>
                        </div>
                        <span className="mt-3 lg:mt-0 px-4 py-2 rounded-xl bg-primary/10 border border-primary/20 text-primary font-medium">
                          {job.period}
                        </span>
                      </div>

                      <div className="space-y-4">
                        {job.achievements.map((achievement, i) => (
                          <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-background/30 hover:bg-background/50 transition-all duration-300 group">
                            <div className="w-2 h-2 rounded-full bg-primary/70 group-hover:bg-primary transition-colors mt-2 flex-shrink-0" />
                            <p className="text-foreground/80 group-hover:text-foreground transition-colors leading-relaxed">
                              {achievement}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Skills />
      <Projects />
      <Contact />

      {/* Scroll to top button */}
      <button
        onClick={scrollToTop}
        className={`fixed right-8 bottom-8 p-4 rounded-2xl bg-primary/90 backdrop-blur-xl text-primary-foreground shadow-2xl shadow-primary/25 transition-all duration-500 z-50 hover:scale-110 hover:shadow-3xl hover:shadow-primary/40 ${
          showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
        }`}
      >
        <ChevronUp className="w-6 h-6" />
      </button>
    </>
  );
};

const Index = () => {
  return (
    <div className="min-h-screen">
      <Routes>
        <Route path="/" element={<HomePage />} />
      </Routes>
    </div>
  );
};

export default Index;