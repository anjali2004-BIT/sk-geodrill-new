import Navbar from './components/Navbar';
import Hero from './components/Hero';
import './components/Sections.css';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import EquipmentSection from './components/EquipmentSection';
import DrillingProcessSection from './components/DrillingProcessSection';
import IndustriesSection from './components/IndustriesSection';
import ProjectsSection from './components/ProjectsSection';
import CapabilitiesSection from './components/CapabilitiesSection';
import SafetySection from './components/SafetySection';
import WhyChooseUsSection from './components/WhyChooseUsSection';
import GallerySection from './components/GallerySection';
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
        <EquipmentSection />
        <DrillingProcessSection />
        <IndustriesSection />
        <ProjectsSection />
        <CapabilitiesSection />
        <SafetySection />
        <WhyChooseUsSection />
        <GallerySection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default App;
