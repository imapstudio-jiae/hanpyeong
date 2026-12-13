import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProgramsSection from './components/ProgramsSection';
import AboutSection from './components/AboutSection';
import ActivitiesSection from './components/ActivitiesSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import AdminPage from './components/AdminPage';
import { PROGRAMS_DATA } from './data/programsData';
import {
  DEFAULT_SITE_SETTINGS,
  fetchPublicPrograms,
  fetchSiteSettings,
} from './lib/siteDataService';

const SECTION_IDS = ['about', 'programs', 'activities', 'contact'];

export default function App() {
  const isAdminRoute =
    typeof window !== 'undefined' &&
    (window.location.pathname === '/admin' || window.location.pathname.startsWith('/admin/'));

  const [activeSection, setActiveSection] = useState('');
  const [programs, setPrograms] = useState(PROGRAMS_DATA.items);
  const [siteSettings, setSiteSettings] = useState(DEFAULT_SITE_SETTINGS);

  useEffect(() => {
    if (isAdminRoute) return undefined;

    let cancelled = false;
    Promise.all([fetchPublicPrograms(), fetchSiteSettings()]).then(
      ([loadedPrograms, loadedSettings]) => {
        if (cancelled) return;
        setPrograms(loadedPrograms);
        setSiteSettings(loadedSettings);
      }
    );

    return () => {
      cancelled = true;
    };
  }, [isAdminRoute]);

  useEffect(() => {
    if (isAdminRoute) return undefined;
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
        rootMargin: '-20% 0px -60% 0px',
        threshold: [0.1, 0.35],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isAdminRoute]);

  if (isAdminRoute) {
    return <AdminPage />;
  }

  return (
    <div>
      {siteSettings.notice_enabled && siteSettings.notice_banner && (
        <div className="notice-banner" role="region" aria-label="공지사항">
          <div className="container">{siteSettings.notice_banner}</div>
        </div>
      )}
      <Header activeSection={activeSection} />
      <main>
        <Hero settings={siteSettings} />
        <ProgramsSection programs={programs} />
        <AboutSection settings={siteSettings} />
        <ActivitiesSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
