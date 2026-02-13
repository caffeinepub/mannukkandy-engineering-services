import { useEffect } from 'react';
import SiteHeader from './components/site/SiteHeader';
import HeroSection from './components/site/HeroSection';
import AboutSection from './components/site/AboutSection';
import ServicesSection from './components/site/ServicesSection';
import HighlightsSection from './components/site/HighlightsSection';
import ProjectsSection from './components/site/ProjectsSection';
import ContactSection from './components/site/ContactSection';
import InquiriesSection from './components/inquiries/InquiriesSection';
import SiteFooter from './components/site/SiteFooter';
import { Toaster } from '@/components/ui/sonner';

function App() {
  useEffect(() => {
    // Smooth scroll behavior for anchor links
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a[href^="#"]');
      if (anchor) {
        e.preventDefault();
        const href = anchor.getAttribute('href');
        if (href && href !== '#') {
          const element = document.querySelector(href);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <section id="home">
          <HeroSection />
        </section>
        <section id="about">
          <AboutSection />
        </section>
        <section id="services">
          <ServicesSection />
        </section>
        <HighlightsSection />
        <section id="projects">
          <ProjectsSection />
        </section>
        <section id="contact">
          <ContactSection />
        </section>
        <section id="inquiries" className="py-12 bg-muted/30">
          <InquiriesSection />
        </section>
      </main>
      <SiteFooter />
      <Toaster />
    </div>
  );
}

export default App;
