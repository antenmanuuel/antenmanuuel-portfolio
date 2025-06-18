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
      <section id="education" className="section-padding">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Education
            </h2>
            <div className="w-16 h-1 bg-foreground mx-auto"></div>
          </div>

          <div className="space-y-6">
            {education.map((edu, index) => (
              <div
                key={index}
                className={`p-6 bg-card rounded-lg border border-border hover-lift animate-fade-in animate-delay-${(index + 1) * 100}`}
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-1">{edu.degree}</h3>
                    <p className="text-muted-foreground">{edu.institution}</p>
                  </div>
                  <span className="mt-2 lg:mt-0 px-3 py-1 text-sm bg-muted text-muted-foreground rounded">
                    {edu.period}
                  </span>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium text-foreground mb-2">Specialization</h4>
                    <p className="text-sm text-muted-foreground">{edu.specialization}</p>
                  </div>

                  <div>
                    <h4 className="font-medium text-foreground mb-2">Key Coursework</h4>
                    <div className="space-y-1">
                      {edu.coursework.slice(0, 6).map((course, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <div className="w-1 h-1 rounded-full bg-foreground" />
                          <span className="text-sm text-muted-foreground">{course}</span>
                        </div>
                      ))}
                      {edu.coursework.length > 6 && (
                        <div className="text-muted-foreground text-sm">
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
      <section id="work-experience" className="section-padding bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Work Experience
            </h2>
            <div className="w-16 h-1 bg-foreground mx-auto"></div>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border" />

            <div className="space-y-8">
              {workExperience.map((job, index) => (
                <div
                  key={index}
                  className={`relative animate-fade-in animate-delay-${(index + 1) * 100}`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-4 w-5 h-5 bg-foreground rounded-full border-4 border-background z-10" />

                  <div className="ml-16">
                    <div className="p-6 bg-card rounded-lg border border-border hover-lift">
                      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-semibold text-foreground mb-1">{job.title}</h3>
                          <p className="text-muted-foreground">{job.company}</p>
                        </div>
                        <span className="mt-2 lg:mt-0 px-3 py-1 text-sm bg-muted text-muted-foreground rounded">
                          {job.period}
                        </span>
                      </div>

                      <div className="space-y-2">
                        {job.achievements.map((achievement, i) => (
                          <div key={i} className="flex items-start gap-3">
                            <div className="w-1.5 h-1.5 rounded-full bg-foreground mt-2 flex-shrink-0" />
                            <p className="text-muted-foreground text-sm leading-relaxed">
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
        className={`fixed right-6 bottom-6 p-3 rounded-full bg-foreground text-background shadow-lg transition-all duration-300 z-50 hover-scale ${
          showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
        }`}
      >
        <ChevronUp className="w-5 h-5" />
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