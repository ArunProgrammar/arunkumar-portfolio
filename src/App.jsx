import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Experience from "./components/Experience.jsx";
import Skills from "./components/Skills.jsx";
import EngineeringFocus from "./components/EngineeringFocus.jsx";
import CareerDirection from "./components/CareerDirection.jsx";
import Education from "./components/Education.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <EngineeringFocus />
        <CareerDirection />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
