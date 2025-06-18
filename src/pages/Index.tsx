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
      <section id="education" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Education
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Academic foundation in computer science and artificial intelligence
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            {education.map((edu, index) => (
              <div
                key={index}
                className={`group animate-fade-in animate-delay-${(index + 1) * 100}`}
              >
                <div className="p-8 lg:p-12 rounded-3xl bg-gradient-to-br from-background to-muted/30 border border-border/50 hover:border-border transition-all duration-500 hover:shadow-lg">
                  <div className="grid lg:grid-cols-3 gap-8">
                    {/* Main Info */}
                    <div className="lg:col-span-2">
                      <div className="flex items-start gap-4 mb-6">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500/10 to-blue-600/10 flex items-center justify-center text-2xl">
                          🎓
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-foreground mb-2 group-hover:text-foreground/80 transition-colors">
                            {edu.degree}
                          </h3>
                          <p className="text-lg text-muted-foreground font-medium">{edu.institution}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <span className="px-3 py-1 text-sm bg-muted text-muted-foreground rounded-full">
                              {edu.period}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="mb-6">
                        <h4 className="text-lg font-semibold text-foreground mb-3">Specialization</h4>
                        <p className="text-muted-foreground leading-relaxed">{edu.specialization}</p>
                      </div>
                    </div>

                    {/* Coursework */}
                    <div className="lg:col-span-1">
                      <h4 className="text-lg font-semibold text-foreground mb-4">Key Coursework</h4>
                      <div className="space-y-2">
                        {edu.coursework.slice(0, 8).map((course, i) => (
                          <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors duration-300">
                            <div className="w-2 h-2 rounded-full bg-foreground/60" />
                            <span className="text-sm text-muted-foreground">{course}</span>
                          </div>
                        ))}
                        {edu.coursework.length > 8 && (
                          <div className="text-center py-2">
                            <span className="text-xs text-muted-foreground">
                              +{edu.coursework.length - 8} more courses
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work Experience Section */}
      <section id="work-experience" className="py-24 px-6 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Work Experience
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Professional journey in software engineering and machine learning
            </p>
          </div>

          <div className="relative max-w-4xl mx-auto">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-foreground/20 via-foreground/40 to-foreground/20" />

            <div className="space-y-12">
              {workExperience.map((job, index) => (
                <div
                  key={index}
                  className={`relative animate-fade-in animate-delay-${(index + 1) * 100}`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-6 w-5 h-5 bg-foreground rounded-full border-4 border-background shadow-lg z-10" />

                  <div className="ml-20">
                    <div className="group p-8 lg:p-10 rounded-3xl bg-gradient-to-br from-background to-background/50 border border-border/50 hover:border-border transition-all duration-500 hover:shadow-lg">
                      <div className="grid lg:grid-cols-4 gap-6">
                        {/* Job Info */}
                        <div className="lg:col-span-3">
                          <div className="flex items-start gap-4 mb-6">
                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-500/10 to-green-600/10 flex items-center justify-center text-xl">
                              💼
                            </div>
                            <div>
                              <h3 className="text-xl font-bold text-foreground mb-1 group-hover:text-foreground/80 transition-colors">
                                {job.title}
                              </h3>
                              <p className="text-lg text-muted-foreground font-medium">{job.company}</p>
                            </div>
                          </div>

                          <div className="space-y-4">
                            {job.achievements.map((achievement, i) => (
                              <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-muted/20 hover:bg-muted/30 transition-colors duration-300">
                                <div className="w-2 h-2 rounded-full bg-foreground/60 mt-2 flex-shrink-0" />
                                <p className="text-muted-foreground leading-relaxed">
                                  {achievement}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Duration */}
                        <div className="lg:col-span-1">
                          <div className="lg:text-right">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted/50 border border-border/30">
                              <span className="text-sm font-medium text-muted-foreground">{job.period}</span>
                            </div>
                          </div>
                        </div>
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
        className={`fixed right-6 bottom-6 p-4 rounded-2xl bg-foreground/90 backdrop-blur-sm text-background shadow-lg transition-all duration-300 z-50 hover:scale-110 ${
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