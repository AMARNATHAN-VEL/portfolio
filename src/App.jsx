import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Services from "./components/sections/Services";
import Projects from "./components/sections/Projects";
import ResumeCTA from "./components/sections/ResumeCTA";
import Testimonials from "./components/sections/Testimonials";
import Contact from "./components/sections/Contact";

const App = () => {
  return (
    <div className="bg-background text-on-surface">
      <Navbar />
      <main className="pt-16">
        <Hero />
        <About />
        <Skills />
        <Services />
        <Projects />
        <ResumeCTA />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
