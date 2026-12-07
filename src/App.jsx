import { MotionConfig } from 'framer-motion';
import AmbientSpaceScene from './components/AmbientSpaceScene';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import SkillsPhysics from './components/SkillsPhysics';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import JourneyEducation from './components/JourneyEducation';
import DelhiVisit from './components/DelhiVisit';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#040714] text-slate-100">
        <AmbientSpaceScene />
        <Navbar />
        <main>
          <Hero />
          <About />
          <SkillsPhysics />
          <Experience />
          <Projects />
          <Certifications />
          <JourneyEducation />
          <DelhiVisit />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
