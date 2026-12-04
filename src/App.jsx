import Navbar from './components/Navbar';
import Hero from './components/Hero';
import './components/Sections.css';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import DrillingProcessSection from './components/DrillingProcessSection';
import IndustriesSection from './components/IndustriesSection';
import CapabilitiesSection from './components/CapabilitiesSection';
import ProjectScopesSection from './components/ProjectScopesSection';
import CoverageSection from './components/CoverageSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton'; 

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <ServicesSection />
        <DrillingProcessSection />
        <IndustriesSection />
        <CapabilitiesSection />
        <ProjectScopesSection />
        <CoverageSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default App;
