import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Skills from "@/components/Skills";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => (
  <div id="top" className="backdrop">
    <Navigation />
    <Hero />
    <About />
    <Projects />
    <Experience />
    <Education />
    <Skills />
    <Contact />
    <Footer />
  </div>
);

export default Index;
