import { MotionConfig } from 'framer-motion';
import IntroLoader from './components/IntroLoader';
import AmbientBackground from './components/AmbientBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import TechStack from './components/TechStack';
import Projects from './components/Projects';
import Journey from './components/Journey';
import CodingProfiles from './components/CodingProfiles';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <IntroLoader />
      <AmbientBackground />
      <div className="site-shell">
        <Navbar />
        <main>
          <Hero />
          <About />
          <TechStack />
          <Projects />
          <CodingProfiles />
          <Journey />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
