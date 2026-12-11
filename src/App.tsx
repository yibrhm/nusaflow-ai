import { useCallback, useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ValueProposition } from './components/ValueProposition';
import { Services, type ServiceOption } from './components/Services';
import { Solutions } from './components/Solutions';
import { HowItWorks } from './components/HowItWorks';
import { Testimonials } from './components/Testimonials';
import { About } from './components/About';
import { CallToAction } from './components/CallToAction';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

const TRACKED_SECTIONS = [
  'beranda',
  'layanan',
  'solusi',
  'tentang-kami',
  'kontak',
];

function getScrollBehavior(): ScrollBehavior {
  if (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return 'auto';
  }
  return 'smooth';
}

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('beranda');
  const [selectedService, setSelectedService] =
    useState<ServiceOption>('AI Chatbot');
  const [serviceSelectionCount, setServiceSelectionCount] = useState<number>(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const scrollToSection = useCallback((sectionId: string) => {
    if (TRACKED_SECTIONS.includes(sectionId)) {
      setActiveSection(sectionId);
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: getScrollBehavior(), block: 'start' });
    }
  }, []);

  const handleSelectServiceAndScroll = useCallback(
    (service: ServiceOption) => {
      setSelectedService(service);
      setServiceSelectionCount((prev) => prev + 1);
      scrollToSection('kontak');
    },
    [scrollToSection]
  );

  useEffect(() => {
    const updateOnScroll = () => {
      const scrollY = window.scrollY;
      setShowBackToTop(scrollY > 420);

      const nearBottom =
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 48;
      if (nearBottom) {
        setActiveSection('kontak');
        return;
      }

      const scrollOffset = scrollY + 140;
      let current = TRACKED_SECTIONS[0];

      for (const id of TRACKED_SECTIONS) {
        const element = document.getElementById(id);
        if (element && element.offsetTop <= scrollOffset) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    updateOnScroll();
    window.addEventListener('scroll', updateOnScroll, { passive: true });
    window.addEventListener('resize', updateOnScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateOnScroll);
      window.removeEventListener('resize', updateOnScroll);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#334155]">
      <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

      <main>
        <Hero
          onExploreServices={() => scrollToSection('layanan')}
          onConsultNow={() => scrollToSection('kontak')}
        />
        <ValueProposition />
        <Services onSelectService={handleSelectServiceAndScroll} />
        <Solutions />
        <HowItWorks />
        <Testimonials />
        <About />
        <CallToAction onDiscussClick={() => scrollToSection('kontak')} />
        <Contact
          preselectedService={selectedService}
          selectionTick={serviceSelectionCount}
        />
      </main>

      <Footer
        onNavigate={scrollToSection}
        onSelectService={handleSelectServiceAndScroll}
      />

      {showBackToTop && (
        <button
          type="button"
          onClick={() =>
            window.scrollTo({ top: 0, behavior: getScrollBehavior() })
          }
          aria-label="Kembali ke atas"
          className="fixed bottom-5 right-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-[#153B70] shadow-md transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#EAF2FF] hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] cursor-pointer"
        >
          <ArrowUp className="h-5 w-5" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
