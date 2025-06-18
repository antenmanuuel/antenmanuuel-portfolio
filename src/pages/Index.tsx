import { Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import { ChevronUp, GraduationCap, Calendar, MapPin, Award, BookOpen, Briefcase, Clock, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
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
      <section id="education" className="section-padding bg-gradient-to-br from-blue-50/50 to-indigo-50/50 dark:from-slate-800 dark:to-slate-900 noise-texture">
        <div className="container-padding max-w-4xl">
          <div className="text-center mb-20 animate-fade-in-up">
            <Badge className="mb-6 bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 px-6 py-2 text-sm font-medium">
              Academic Foundation
            </Badge>
            <h2 className="text-heading-1 text-high-contrast mb-6">
              My{' '}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Education
              </span>
            </h2>
            <p className="text-body-large text-medium-contrast max-w-2xl mx-auto">
              Building expertise through rigorous academic training and hands-on learning
            </p>
          </div>

          <div className="space-y-8">
            {education.map((edu, index) => (
              <Card
                key={index}
                className="card-interactive animate-fade-in-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <CardContent className="p-10">
                  {/* Header */}
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 mb-8">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-2xl flex items-center justify-center">
                          <GraduationCap className="w-6 h-6 text-white" />
                        </div>
                        <Badge className="bg-indigo-50 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300 px-4 py-2 text-sm font-medium">
                          {edu.specialization}
                        </Badge>
                      </div>
                      
                      <h3 className="text-heading-2 text-high-contrast mb-4">
                        {edu.degree}
                      </h3>
                      
                      <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-medium-contrast">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-5 h-5 text-blue-600" />
                          <span className="font-semibold text-lg">{edu.institution}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-5 h-5 text-indigo-600" />
                          <span className="font-semibold text-lg">{edu.period}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex-shrink-0">
                      <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30 rounded-2xl border-2 border-blue-200/50 dark:border-blue-700/50 flex flex-col items-center justify-center">
                        <Award className="w-8 h-8 text-blue-600 dark:text-blue-400 mb-1" />
                        <div className="text-sm font-bold text-high-contrast">CS</div>
                        <div className="text-xs text-medium-contrast">Graduate</div>
                      </div>
                    </div>
                  </div>

                  {/* Coursework */}
                  <div className="border-t border-slate-200 dark:border-slate-700 pt-8">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center">
                        <BookOpen className="w-5 h-5 text-white" />
                      </div>
                      <h4 className="text-2xl font-bold text-high-contrast">Key Coursework</h4>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {edu.coursework.map((course, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-3 p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl border border-slate-200/50 dark:border-slate-600/50 hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-300 hover:shadow-md group"
                        >
                          <div className="w-2 h-2 rounded-full bg-blue-600 group-hover:scale-125 transition-transform" />
                          <span className="text-medium-contrast font-medium">{course}</span>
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

      {/* Work Experience Section */}
      <section id="work-experience" className="section-padding bg-gradient-to-br from-white to-slate-50 dark:from-slate-900 dark:to-slate-800 noise-texture">
        <div className="container-padding max-w-4xl">
          <div className="text-center mb-20 animate-fade-in-up">
            <Badge className="mb-6 bg-purple-50 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300 px-6 py-2 text-sm font-medium">
              Professional Experience
            </Badge>
            <h2 className="text-heading-1 text-high-contrast mb-6">
              Work{' '}
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Experience
              </span>
            </h2>
            <p className="text-body-large text-medium-contrast max-w-2xl mx-auto">
              Hands-on experience in machine learning research and enterprise software development
            </p>
          </div>

          <div className="space-y-8">
            {workExperience.map((job, index) => (
              <Card
                key={index}
                className="card-interactive animate-fade-in-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <CardContent className="p-10">
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-8">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
                          <Briefcase className="w-6 h-6 text-white" />
                        </div>
                      </div>
                      
                      <h4 className="text-heading-2 text-high-contrast mb-3">
                        {job.title}
                      </h4>
                      <p className="text-2xl font-semibold text-purple-600 dark:text-purple-400 mb-2">{job.company}</p>
                      
                      <div className="flex items-center gap-2 text-medium-contrast">
                        <Clock className="w-5 h-5 text-pink-600" />
                        <span className="font-semibold text-lg">{job.period}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    {job.achievements.map((achievement, i) => (
                      <div key={i} className="flex items-start gap-4 p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl group hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
                        <div className="min-w-[8px] h-[8px] rounded-full bg-purple-600 mt-3 flex-shrink-0 group-hover:scale-125 transition-transform" />
                        <span className="text-medium-contrast leading-relaxed text-lg">{achievement}</span>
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
      <Button
        onClick={scrollToTop}
        className={`fixed right-6 bottom-6 w-14 h-14 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-2xl transition-all duration-300 z-50 hover:scale-110 focus-ring group ${
          showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
        }`}
      >
        <ChevronUp className="w-6 h-6 group-hover:-translate-y-1 transition-transform" />
      </Button>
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