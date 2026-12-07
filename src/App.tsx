import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProfessionalOverview } from './components/ProfessionalOverview';
import { ProfessionalExperience } from './components/ProfessionalExperience';
import { EngineeringInitiatives } from './components/EngineeringInitiatives';
import { EngineeringCapabilities } from './components/EngineeringCapabilities';
import { TechnologyEcosystem } from './components/TechnologyEcosystem';
import { ProfessionalGrowth } from './components/ProfessionalGrowth';
import { BeyondEngineering } from './components/BeyondEngineering';
import { Footer } from './components/Footer';

export function App() {
  return (
    <div className="min-h-screen bg-[#101820] text-[#F4F0E8]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-[#D6B779] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#101820]"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection />
        <ProfessionalOverview />
        <ProfessionalExperience />
        <EngineeringInitiatives />
        <EngineeringCapabilities />
        <TechnologyEcosystem />
        <ProfessionalGrowth />
        <BeyondEngineering />
      </main>

      <Footer />
    </div>
  );
}

export default App;
