import { Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import { ChevronUp } from "lucide-react";
import Navigation from "../components/Navigation";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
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

      {/* Education Section - Enhanced with Logo Support */}
      <section id="education" className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Education
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Building a strong foundation in computer science and technology
            </p>
          </div>

          <div className="max-w-6xl mx-auto">
            {education.map((edu, index) => (
              <div
                key={index}
                className={`group animate-fade-in-up animate-delay-${(index + 1) * 100}`}
              >
                <div className="p-8 lg:p-10 rounded-3xl bg-card border border-border hover:border-primary/50 transition-all duration-500 hover-lift-gentle">
                  {/* Enhanced Header Section with Logo Support */}
                  <div className="mb-10">
                    <div className="flex flex-col xl:flex-row xl:items-start xl:justify-between gap-6">
                      {/* Education Info with Logo */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start gap-5 mb-6">
                          {/* University Logo with Fallback */}
                          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center border border-border flex-shrink-0 overflow-hidden">
                            {edu.logo ? (
                              <img
                                src={edu.logo}
                                alt={`${edu.institution} logo`}
                                className="w-full h-full object-contain p-2"
                                onError={(e) => {
                                  // Fallback to emoji if logo fails to load
                                  const target = e.target as HTMLImageElement;
                                  const parent = target.parentElement;
                                  if (parent) {
                                    parent.innerHTML = `<span class="text-3xl">${edu.logoFallback}</span>`;
                                  }
                                }}
                              />
                            ) : (
                              <span className="text-3xl">{edu.logoFallback}</span>
                            )}
                          </div>
                          
                          <div className="min-w-0 flex-1">
                            <h3 className="text-2xl lg:text-3xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors leading-tight">
                              {edu.degree}
                            </h3>
                            <p className="text-lg lg:text-xl text-muted-foreground font-semibold mb-4">
                              {edu.institution}
                            </p>
                            <div className="mb-4">
                              <p className="text-base lg:text-lg text-muted-foreground leading-relaxed">
                                {edu.specialization}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Period and Status Badges */}
                      <div className="flex flex-col gap-3 xl:items-end xl:ml-6">
                        <span className="px-6 py-3 text-sm bg-primary/10 text-primary rounded-2xl font-semibold border border-primary/20 whitespace-nowrap">
                          {edu.period}
                        </span>
                        <span className="px-6 py-3 text-sm bg-accent/10 text-accent rounded-2xl font-semibold border border-accent/20 whitespace-nowrap">
                          Recent Graduate
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Coursework Section */}
                  <div>
                    <h4 className="text-2xl font-bold text-foreground mb-8 flex items-center gap-3">
                      <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500/10 to-blue-600/10 flex items-center justify-center text-lg border border-border">
                        📚
                      </span>
                      Key Coursework
                    </h4>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {edu.coursework.map((course, i) => (
                        <div 
                          key={i} 
                          className={`flex items-center gap-4 p-5 rounded-2xl bg-muted/30 hover:bg-muted/50 transition-all duration-300 border border-border/50 hover:border-primary/30 group/course animate-fade-in-up animate-delay-${(i + 1) * 50}`}
                        >
                          <div className="w-3 h-3 rounded-full bg-gradient-to-r from-primary to-accent flex-shrink-0 group-hover/course:scale-125 transition-transform" />
                          <span className="text-sm text-muted-foreground font-medium group-hover/course:text-foreground transition-colors">
                            {course}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work Experience Section - Enhanced with Logo Support */}
      <section id="work-experience" className="section-padding bg-gradient-to-b from-muted/30 to-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Experience
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Early career experiences that shaped my professional growth
            </p>
          </div>

          <div className="relative max-w-6xl mx-auto">
            {/* Timeline line */}
            <div className="absolute left-10 top-0 bottom-0 w-1 bg-gradient-to-b from-primary/20 via-primary/50 to-primary/20 rounded-full" />

            <div className="space-y-16">
              {workExperience.map((job, index) => (
                <div
                  key={index}
                  className={`relative animate-fade-in-up animate-delay-${(index + 1) * 100}`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-7 w-7 h-7 bg-primary rounded-full border-4 border-background shadow-lg z-10">
                    <div className="absolute inset-0 rounded-full bg-primary animate-ping opacity-30"></div>
                  </div>

                  <div className="ml-24">
                    <div className="group p-8 lg:p-10 rounded-3xl bg-card border border-border hover:border-primary/50 transition-all duration-500 hover-lift-gentle">
                      {/* Enhanced Job Header with Logo Support */}
                      <div className="mb-8">
                        <div className="flex flex-col xl:flex-row xl:items-start xl:justify-between gap-6">
                          {/* Job Info with Logo */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start gap-5 mb-4">
                              {/* Company Logo with Fallback */}
                              <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-green-500/10 to-green-600/10 flex items-center justify-center border border-border flex-shrink-0 overflow-hidden">
                                {job.logo ? (
                                  <img
                                    src={job.logo}
                                    alt={`${job.company} logo`}
                                    className="w-full h-full object-contain p-2"
                                    onError={(e) => {
                                      // Fallback to emoji if logo fails to load
                                      const target = e.target as HTMLImageElement;
                                      const parent = target.parentElement;
                                      if (parent) {
                                        parent.innerHTML = `<span class="text-2xl">${job.logoFallback}</span>`;
                                      }
                                    }}
                                  />
                                ) : (
                                  <span className="text-2xl">{job.logoFallback}</span>
                                )}
                              </div>
                              
                              <div className="min-w-0 flex-1">
                                {/* Job Title - Ensure single line with proper wrapping */}
                                <h3 className="text-xl lg:text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors leading-tight">
                                  {job.title}
                                </h3>
                                <p className="text-lg lg:text-xl text-muted-foreground font-semibold">
                                  {job.company}
                                </p>
                              </div>
                            </div>
                          </div>

                          {/* Duration - Better positioned */}
                          <div className="flex-shrink-0 xl:ml-6">
                            <div className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20">
                              <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0"></div>
                              <span className="text-sm font-semibold text-primary whitespace-nowrap">
                                {job.period}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Achievements - Improved spacing */}
                      <div className="space-y-4">
                        <h4 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-primary"></span>
                          Key Achievements
                        </h4>
                        {job.achievements.map((achievement, i) => (
                          <div key={i} className="flex items-start gap-4 p-5 rounded-2xl bg-muted/20 hover:bg-muted/30 transition-colors duration-300 border border-border/50">
                            <div className="w-2 h-2 rounded-full bg-primary mt-3 flex-shrink-0" />
                            <p className="text-muted-foreground leading-relaxed text-sm lg:text-base">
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
      <Footer />

      {/* Scroll to top button */}
      <button
        onClick={scrollToTop}
        className={`fixed right-6 bottom-6 p-4 rounded-2xl bg-primary text-primary-foreground shadow-lg transition-all duration-300 z-50 hover-lift-gentle ${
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