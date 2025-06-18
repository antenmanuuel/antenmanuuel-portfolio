import { Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import { ChevronUp, GraduationCap, Calendar, MapPin, Award, BookOpen, Briefcase, Clock } from "lucide-react";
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

      {/* Education Section - Modern Design */}
      <section id="education" className="py-20 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-slate-800 dark:to-slate-900">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 px-4 py-2">
              Academic Foundation
            </Badge>
            <h2 className="text-4xl lg:text-6xl font-black mb-6">
              <span className="text-slate-900 dark:text-white">My </span>
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Education</span>
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Building expertise through rigorous academic training and hands-on learning
            </p>
          </div>

          <div className="space-y-8">
            {education.map((edu, index) => (
              <Card
                key={index}
                className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              >
                <CardContent className="p-10">
                  {/* Header */}
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 mb-8">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 bg-blue-100 dark:bg-blue-900 rounded-xl">
                          <GraduationCap className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                        </div>
                        <Badge className="bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200 px-4 py-2 text-sm font-medium">
                          {edu.specialization}
                        </Badge>
                      </div>
                      
                      <h3 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                        {edu.degree}
                      </h3>
                      
                      <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-slate-600 dark:text-slate-400">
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
                      <div className="p-6 bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900 dark:to-indigo-900 rounded-2xl border-2 border-blue-200 dark:border-blue-700">
                        <div className="text-center">
                          <Award className="w-8 h-8 text-blue-600 dark:text-blue-400 mx-auto mb-2" />
                          <div className="text-2xl font-bold text-slate-900 dark:text-white">CS</div>
                          <div className="text-sm text-slate-600 dark:text-slate-400 font-medium">Graduate</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Coursework */}
                  <div className="border-t border-slate-200 dark:border-slate-700 pt-8">
                    <div className="flex items-center gap-3 mb-6">
                      <BookOpen className="w-6 h-6 text-indigo-600" />
                      <h4 className="text-2xl font-bold text-slate-900 dark:text-white">Key Coursework</h4>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {edu.coursework.map((course, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-3 p-4 bg-slate-50 dark:bg-slate-700 rounded-xl border border-slate-200 dark:border-slate-600 hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-300 hover:shadow-md"
                        >
                          <div className="w-2 h-2 rounded-full bg-blue-600" />
                          <span className="text-slate-700 dark:text-slate-300 font-medium">{course}</span>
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

      {/* Work Experience Section - Clean & Modern */}
      <section id="work-experience" className="py-20 bg-white dark:bg-slate-900">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200 px-4 py-2">
              Professional Experience
            </Badge>
            <h2 className="text-4xl lg:text-6xl font-black mb-6">
              <span className="text-slate-900 dark:text-white">Work </span>
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Experience</span>
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Hands-on experience in machine learning research and enterprise software development
            </p>
          </div>

          <div className="space-y-8">
            {workExperience.map((job, index) => (
              <Card
                key={index}
                className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              >
                <CardContent className="p-10">
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-8">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 bg-purple-100 dark:bg-purple-900 rounded-xl">
                          <Briefcase className="w-8 h-8 text-purple-600 dark:text-purple-400" />
                        </div>
                      </div>
                      
                      <h4 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-3">
                        {job.title}
                      </h4>
                      <p className="text-2xl font-semibold text-purple-600 dark:text-purple-400 mb-2">{job.company}</p>
                      
                      <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                        <Clock className="w-5 h-5 text-pink-600" />
                        <span className="font-semibold text-lg">{job.period}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    {job.achievements.map((achievement, i) => (
                      <div key={i} className="flex items-start gap-4 p-4 bg-slate-50 dark:bg-slate-700 rounded-xl">
                        <span className="min-w-[8px] h-[8px] rounded-full bg-purple-600 mt-3 flex-shrink-0" />
                        <span className="text-slate-700 dark:text-slate-300 leading-relaxed text-lg">{achievement}</span>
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
        className={`fixed right-6 bottom-6 p-4 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-2xl transition-all duration-300 z-50 hover:scale-110 ${
          showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
        }`}
      >
        <ChevronUp className="w-6 h-6" />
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