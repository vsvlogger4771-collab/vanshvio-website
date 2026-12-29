import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BackgroundLogoWatermark } from './components/BackgroundLogoWatermark';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { HowItWorks } from './components/HowItWorks';
import { LogoIntroSplash } from './components/LogoIntroSplash';
import { Navbar } from './components/Navbar';
import { PortfolioSection } from './components/PortfolioSection';
import { ServicesSection, type ServiceFilter } from './components/ServicesSection';
import { WhatsAppIcon } from './components/WhatsAppIcon';
import { WhyChooseUs } from './components/WhyChooseUs';
import { GENERAL_PROJECT_URL } from './utils/whatsapp';

export default function App() {
  const [activeServiceCategory, setActiveServiceCategory] = useState<ServiceFilter>('All');

  return (
    <div className="relative min-h-screen bg-white text-[#0B1530]">
      <LogoIntroSplash />
      <BackgroundLogoWatermark />

      <Navbar />

      <main>
        <Hero />
        <ServicesSection
          activeCategory={activeServiceCategory}
          onCategoryChange={setActiveServiceCategory}
        />
        <PortfolioSection />
        <WhyChooseUs />
        <AboutSection />
        <HowItWorks />
        <ContactSection />
      </main>

      <div className="relative z-10">
        <Footer onSelectCategory={setActiveServiceCategory} />
      </div>

      {/* Compact Floating WhatsApp Shortcut */}
      <a
        href={GENERAL_PROJECT_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Vanshvio on WhatsApp"
        className="fixed bottom-4 right-4 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#16A34A] text-white shadow-[0_12px_28px_-6px_rgba(22,163,74,0.65)] transition-transform duration-200 hover:scale-105 hover:bg-[#15803D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A] focus-visible:ring-offset-2 sm:bottom-6 sm:right-6 sm:h-14 sm:w-14"
      >
        <WhatsAppIcon className="h-6 w-6 sm:h-7 sm:w-7" />
      </a>
    </div>
  );
}
