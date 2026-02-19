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
    // Wait for all sections to mount before setting up global snap
    const timer = setTimeout(() => {
      const pinned = ScrollTrigger.getAll()
        .filter(st => st.vars.pin)
        .sort((a, b) => a.start - b.start);
      
      const maxScroll = ScrollTrigger.maxScroll(window);
      if (!maxScroll || pinned.length === 0) return;

      const pinnedRanges = pinned.map(st => ({
        start: st.start / maxScroll,
        end: (st.end ?? st.start) / maxScroll,
        center: (st.start + ((st.end ?? st.start) - st.start) * 0.5) / maxScroll,
      }));

      ScrollTrigger.create({
        snap: {
          snapTo: (value: number) => {
            const inPinned = pinnedRanges.some(r => value >= r.start - 0.02 && value <= r.end + 0.02);
            if (!inPinned) return value;
            
            const target = pinnedRanges.reduce((closest, r) =>
              Math.abs(r.center - value) < Math.abs(closest - value) ? r.center : closest,
              pinnedRanges[0]?.center ?? 0
            );
            return target;
          },
          duration: { min: 0.15, max: 0.35 },
          delay: 0,
          ease: "power2.out"
        }
      });
    }, 500);

    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, []);

  return (
    <div ref={mainRef} className="relative bg-[#0B0C10]">
      {/* Grain overlay */}
      <div className="grain-overlay" />
      
      {/* Navigation */}
      <Navigation />
      
      {/* Sections */}
      <main className="relative">
        <HeroSection className="z-10" />
        <MarketOpportunitySection className="z-20" />
        <MarketPricingSection className="z-30" />
        <RegulatorySection className="z-40" />
        <PreFlightGatesSection className="z-50" />
        <ExecutionRoadmapSection className="z-[60]" />
        <FinancialModelSection className="z-[70]" />
        <RiskRegisterSection className="z-[80]" />
        <DecisionFrameworkSection className="z-[90]" />
        <ScaleSignalsSection className="z-[100]" />
        <FinalAssessmentSection className="z-[110]" />
        <ContactSection className="z-[120]" />
      </main>
    </div>
  );
}

export default App;
