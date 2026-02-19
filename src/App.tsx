import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './App.css';

// Section imports
import HeroSection from './sections/HeroSection';
import MarketOpportunitySection from './sections/MarketOpportunitySection';
import MarketPricingSection from './sections/MarketPricingSection';
import RegulatorySection from './sections/RegulatorySection';
import PreFlightGatesSection from './sections/PreFlightGatesSection';
import ExecutionRoadmapSection from './sections/ExecutionRoadmapSection';
import FinancialModelSection from './sections/FinancialModelSection';
import RiskRegisterSection from './sections/RiskRegisterSection';
import DecisionFrameworkSection from './sections/DecisionFrameworkSection';
import ScaleSignalsSection from './sections/ScaleSignalsSection';
import FinalAssessmentSection from './sections/FinalAssessmentSection';
import ContactSection from './sections/ContactSection';
import Navigation from './components/Navigation';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return () => {
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, []);

  return (
    <div ref={mainRef} className="bg-[#0B0C10]">
      {/* Grain overlay */}
      <div className="grain-overlay" />

      {/* Navigation */}
      <Navigation />

      {/* Sections */}
      <main>
        <HeroSection />
        <MarketOpportunitySection />
        <MarketPricingSection />
        <RegulatorySection />
        <PreFlightGatesSection />
        <ExecutionRoadmapSection />
        <FinancialModelSection />
        <RiskRegisterSection />
        <DecisionFrameworkSection />
        <ScaleSignalsSection />
        <FinalAssessmentSection />
        <ContactSection />
      </main>
    </div>
  );
}

export default App;
