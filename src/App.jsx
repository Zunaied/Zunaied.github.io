import { useEffect, useRef, useState } from 'react';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Experience from './components/Experience.jsx';
import Education from './components/Education.jsx';
import Skills from './components/Skills.jsx';
import Certifications from './components/Certifications.jsx';
import Projects from './components/Projects.jsx';
import Writing from './components/Writing.jsx';
import Contact from './components/Contact.jsx';

export default function App() {
  const [scrollDir, setScrollDir] = useState('down');
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrollDir(y < lastY.current ? 'up' : 'down');
      lastY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="bg-[#0A0A0B] text-[#E4E4E7] min-h-screen overflow-x-hidden font-body">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav scrollDir={scrollDir} />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Education />
        <Skills />
        <Certifications />
        <Projects />
        <Writing />
        <Contact />
      </main>
    </div>
  );
}
