import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => (
  <div id="top">
    <Navigation />
    <Hero />
    <About />
    <Projects />
    <Experience />
    <Skills />
    <Contact />
    <Footer />
  </div>
);

export default Index;
