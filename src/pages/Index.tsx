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

      {/* Education Section - Completely Redesigned */}
      <section id="education" className="section-padding bg-gradient-to-b from-muted/20 to-background relative overflow-hidden">
        {/* Enhanced background elements */}
        <div className="absolute inset-0 bg-grid-white/[0.02] pointer-events-none" />
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-gradient-to-r from-primary/10 to-accent/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-gradient-to-r from-accent/10 to-primary/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

        <div className="container mx-auto max-w-6xl relative z-10">
          {/* Header */}
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6 animate-fade-in">
              <GraduationCap className="w-4 h-4" />
              Academic Foundation
            </div>
            <h2 className="text-5xl lg:text-7xl font-bold mb-6 animate-slide-up">
              <span className="bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent">
                Education
              </span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed animate-fade-in" style={{ animationDelay: '200ms' }}>
              Building expertise through rigorous academic training and hands-on learning
            </p>
          </div>

          {/* Education Cards */}
          <div className="space-y-12">
            {education.map((edu, index) => (
              <div
                key={index}
                className="relative animate-fade-in"
                style={{ animationDelay: `${index * 300}ms` }}
              >
                {/* Main Education Card */}
                <Card className="group relative overflow-hidden border-0 shadow-2xl bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-xl hover:shadow-3xl transition-all duration-700 hover:scale-[1.02]">
                  {/* Animated background gradient */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  
                  {/* Decorative elements */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/20 to-transparent rounded-bl-full opacity-50" />
                  <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-accent/20 to-transparent rounded-tr-full opacity-50" />

                  <CardContent className="p-0 relative z-10">
                    {/* Header Section */}
                    <div className="p-8 lg:p-12 border-b border-border/20">
                      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                        <div className="space-y-4">
                          <div className="flex items-center gap-3">
                            <div className="p-3 bg-primary/10 rounded-xl">
                              <GraduationCap className="w-8 h-8 text-primary" />
                            </div>
                            <Badge variant="outline" className="px-3 py-1 text-sm font-medium">
                              {edu.specialization}
                            </Badge>
                          </div>
                          
                          <h3 className="text-3xl lg:text-4xl font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                            {edu.degree}
                          </h3>
                          
                          <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-muted-foreground">
                            <div className="flex items-center gap-2">
                              <MapPin className="w-5 h-5 text-primary" />
                              <span className="text-lg font-medium">{edu.institution}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Calendar className="w-5 h-5 text-accent" />
                              <span className="font-medium">{edu.period}</span>
                            </div>
                          </div>
                        </div>

                        {/* Achievement Badge */}
                        <div className="flex-shrink-0">
                          <div className="p-6 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl border border-primary/20">
                            <div className="text-center">
                              <Award className="w-8 h-8 text-primary mx-auto mb-2" />
                              <div className="text-2xl font-bold text-foreground">CS</div>
                              <div className="text-sm text-muted-foreground">Graduate</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Coursework Section */}
                    <div className="p-8 lg:p-12">
                      <div className="flex items-center gap-3 mb-8">
                        <div className="p-2 bg-accent/10 rounded-lg">
                          <BookOpen className="w-6 h-6 text-accent" />
                        </div>
                        <h4 className="text-2xl font-bold text-foreground">Key Coursework</h4>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {edu.coursework.map((course, i) => (
                          <div
                            key={i}
                            className="group/course relative p-4 bg-background/50 rounded-xl border border-border/30 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                          >
                            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover/course:opacity-100 transition-opacity duration-300 rounded-xl" />
                            <div className="relative z-10 flex items-center gap-3">
                              <div className="w-2 h-2 rounded-full bg-gradient-to-r from-primary to-accent group-hover/course:scale-125 transition-transform duration-300" />
                              <span className="text-sm font-medium text-muted-foreground group-hover/course:text-foreground transition-colors duration-300">
                                {course}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>

                  {/* Floating decoration */}
                  <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work Experience Section */}
      <section id="work-experience" className="section-padding bg-gradient-to-b from-background to-muted/20 relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0 bg-grid-white/[0.02] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

        <div className="container mx-auto max-w-4xl relative z-10">
          <div className="text-center mb-16">
            <Badge variant="outline" className="mb-4 px-4 py-2 text-sm font-medium">
              Professional Experience
            </Badge>
            <h2 className="text-4xl lg:text-6xl font-bold bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent mb-6">
              Work Experience
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Hands-on experience in machine learning research, enterprise software development, and IT support
            </p>
          </div>

          <div className="relative">
            {/* Timeline line with gradient effect */}
            <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-1 bg-gradient-to-b from-primary/10 via-primary/40 to-primary/10 rounded-full" />

            <div className="space-y-16">
              {workExperience.map((job, index) => (
                <div
                  key={index}
                  className={`relative flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                    } gap-8 animate-fade-in`}
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  {/* Timeline dot with pulse effect */}
                  <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 w-6 h-6 bg-primary rounded-full shadow-lg shadow-primary/50 z-10 border-4 border-background">
                    <div className="absolute inset-0 rounded-full bg-primary animate-ping opacity-30"></div>
                  </div>

                  <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                    <Card className="group relative bg-card/50 backdrop-blur-sm border-border/50 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                      <CardContent className="p-8 relative z-10">
                        <h4 className="text-xl lg:text-2xl font-bold text-foreground mb-2 group-hover:text-foreground/80 transition-colors">
                          {job.title}
                        </h4>
                        <p className="text-lg font-medium text-primary mb-2">{job.company}</p>
                        <p className="text-sm text-muted-foreground mb-6 font-medium">{job.period}</p>
                        
                        <div className="space-y-4">
                          {job.achievements.map((achievement, i) => (
                            <div key={i} className="flex items-start gap-3 text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                              <span className="min-w-[8px] h-[8px] rounded-full bg-primary/70 group-hover:bg-primary transition-colors mt-2" />
                              <span className="text-sm md:text-base leading-relaxed">{achievement}</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>

                      <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-primary/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    </Card>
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