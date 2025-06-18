import { Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import { ChevronUp, GraduationCap, Calendar, MapPin, Award, BookOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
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

      {/* Education Section - Clean and Readable */}
      <section id="education" className="section-padding bg-gradient-to-b from-muted/10 to-background">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4 px-4 py-2 text-sm font-medium">
              Academic Foundation
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              Education
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Building expertise through rigorous academic training
            </p>
          </div>

          <div className="space-y-8">
            {education.map((edu, index) => (
              <Card
                key={index}
                className="relative group bg-card/80 backdrop-blur-sm border border-border/50 shadow-lg hover:shadow-xl transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <CardContent className="p-8">
                  {/* Header */}
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-6">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="p-2 bg-primary/10 rounded-lg">
                          <GraduationCap className="w-6 h-6 text-primary" />
                        </div>
                        <Badge variant="outline" className="px-3 py-1 text-sm">
                          {edu.specialization}
                        </Badge>
                      </div>
                      
                      <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
                        {edu.degree}
                      </h3>
                      
                      <div className="flex flex-col sm:flex-row sm:items-center gap-3 text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-primary" />
                          <span className="font-medium">{edu.institution}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-accent" />
                          <span className="font-medium">{edu.period}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex-shrink-0">
                      <div className="p-4 bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl border border-primary/20">
                        <div className="text-center">
                          <Award className="w-6 h-6 text-primary mx-auto mb-1" />
                          <div className="text-lg font-bold text-foreground">CS</div>
                          <div className="text-xs text-muted-foreground">Graduate</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Coursework */}
                  <div className="border-t border-border/30 pt-6">
                    <div className="flex items-center gap-2 mb-4">
                      <BookOpen className="w-5 h-5 text-accent" />
                      <h4 className="text-lg font-semibold text-foreground">Key Coursework</h4>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {edu.coursework.map((course, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-2 p-3 bg-background/50 rounded-lg border border-border/30 hover:border-primary/50 transition-all duration-300"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                          <span className="text-sm text-muted-foreground">{course}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Work Experience Section - Simplified */}
      <section id="work-experience" className="section-padding bg-gradient-to-b from-background to-muted/10">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <Badge variant="outline" className="mb-4 px-4 py-2 text-sm font-medium">
              Professional Experience
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent mb-4">
              Work Experience
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Hands-on experience in machine learning research and enterprise software development
            </p>
          </div>

          <div className="space-y-8">
            {workExperience.map((job, index) => (
              <Card
                key={index}
                className="group relative bg-card/80 backdrop-blur-sm border border-border/50 shadow-lg hover:shadow-xl transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <CardContent className="p-8">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                    <div>
                      <h4 className="text-xl md:text-2xl font-bold text-foreground mb-2">
                        {job.title}
                      </h4>
                      <p className="text-lg font-medium text-primary mb-1">{job.company}</p>
                      <p className="text-sm text-muted-foreground font-medium">{job.period}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    {job.achievements.map((achievement, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <span className="min-w-[6px] h-[6px] rounded-full bg-primary mt-2 flex-shrink-0" />
                        <span className="text-muted-foreground leading-relaxed">{achievement}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Skills />
      <Projects />
      <Contact />

      {/* Scroll to top button */}
      <button
        onClick={scrollToTop}
        className={`fixed right-6 bottom-6 p-3 rounded-full bg-primary/90 backdrop-blur-sm text-primary-foreground shadow-lg transition-all duration-300 z-50 hover:scale-110
          ${showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}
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