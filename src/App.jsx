import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import BusinessSection from './components/BusinessSection';
import ProjectsSection from './components/ProjectsSection';
import ProgramsSection from './components/ProgramsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

const SECTION_IDS = ['about', 'business', 'project', 'program', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="site-shell">
      <Header activeSection={activeSection} />
      <main>
        <Hero />
        <AboutSection />
        <BusinessSection />
        <ProjectsSection />
        <ProgramsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

