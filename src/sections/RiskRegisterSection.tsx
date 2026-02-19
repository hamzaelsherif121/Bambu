import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AlertCircle, AlertTriangle, Info } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface RiskRegisterSectionProps {
  className?: string;
}

const RiskRegisterSection = ({ className = '' }: RiskRegisterSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const hairlineRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top center',
          end: 'bottom center',
          scrub: 0.6,
        },
      });

      // ENTRANCE (0% - 30%)
      scrollTl.fromTo(
        hairlineRef.current,
        { scaleX: 0 },
        { scaleX: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        [labelRef.current, headlineRef.current],
        { x: '-50vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0.05
      );

      scrollTl.fromTo(
        bodyRef.current,
        { x: '-30vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0.1
      );

      scrollTl.fromTo(
        imageRef.current,
        { y: '40vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'power2.out' },
        0.12
      );

      scrollTl.fromTo(
        gridRef.current,
        { x: '60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0.08
      );

      // Risk cards stagger
      const riskCards = gridRef.current?.querySelectorAll('.risk-card');
      if (riskCards) {
        scrollTl.fromTo(
          riskCards,
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.015, ease: 'power2.out' },
          0.18
        );
      }

      // EXIT (70% - 100%)
      scrollTl.fromTo(
        [labelRef.current, headlineRef.current, bodyRef.current, imageRef.current],
        { x: 0, opacity: 1 },
        { x: '-12vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        gridRef.current,
        { x: 0, opacity: 1 },
        { x: '12vw', opacity: 0, ease: 'power2.in' },
        0.7
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const criticalRisks = [
    { name: 'DMT Revaluation', impact: 'CIF declared at ~22k vs DMT ref at 30–38k = +4,000–10,000 EGP/unit' },
    { name: 'GOEIC Factory Hold', impact: 'Shipment frozen 2–6 months; demurrage compounds; forced return' },
    { name: 'ACI Non-Compliance', impact: 'Shipment denied entry at Cairo Airport since January 2026' },
    { name: 'NTRA Reclassification', impact: 'HS 8485.20 → 8517 telecom: duty 30–60%; seizure possible' },
  ];

  const highRisks = [
    { name: 'NAFEZA / ACID Rejection', impact: 'Shipment blocked at origin; storage fees accumulate' },
    { name: 'Hard Currency Block', impact: 'Cannot pay supplier; order cancelled; relationship damage' },
    { name: 'LC Policy Reversal', impact: '100% cash collateral frozen 30–60 days' },
    { name: 'FX Devaluation', impact: '+10–35% on FOB cost during 45–65 day cash cycle' },
    { name: 'Competitor Price War', impact: 'Forced below 75k sell price; margin disappears' },
  ];

  const moderateRisks = [
    { name: 'Warranty / DOA Bleed', impact: 'One failed unit at ~50k landed cost = 3 units profit erased' },
    { name: 'Demurrage Overage', impact: '0.5–1%/day after free period; 15-day hold = 8,000–15,000 EGP' },
    { name: 'E-Invoice Penalty', impact: '20,000–100,000 EGP fine per violation' },
    { name: 'Supplier Fraud', impact: 'Total loss of 40,000+ EGP' },
  ];

  return (
    <section
      ref={sectionRef}
      id="risks"
      className={`relative w-full min-h-screen bg-[#0B0C10] ${className}`}
    >
      {/* Top divider */}
      <div
        ref={hairlineRef}
        className="absolute top-[10vh] left-0 right-0 hairline origin-left"
      />

      {/* Section label */}
      <div
        ref={labelRef}
        className="absolute left-[6vw] top-[12vh]"
      >
        <span className="label-mono">Section 06 — Risk Register</span>
      </div>

      {/* Headline */}
      <h2
        ref={headlineRef}
        className="absolute left-[6vw] top-[18vh] w-[40vw] text-[clamp(32px,3.6vw,56px)] font-semibold text-[#F4F6FA]"
      >
        Fifteen risks, ranked by severity.
      </h2>

      {/* Body copy */}
      <p
        ref={bodyRef}
        className="absolute left-[6vw] top-[36vh] w-[30vw] text-[clamp(14px,1.1vw,16px)] text-[#A6ACB8] leading-relaxed"
      >
        Every risk has a specific mitigation. The top four are critical: DMT revaluation, 
        GOEIC hold, ACI non-compliance, and NTRA reclassification.
      </p>

      {/* Left image card */}
      <div
        ref={imageRef}
        className="absolute left-[6vw] top-[54vh] w-[34vw] h-[28vh] rounded-lg overflow-hidden"
      >
        <img
          src="/risk_warning_signs.jpg"
          alt="Risk warnings"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C10]/60 to-transparent" />
      </div>

      {/* Right risk grid */}
      <div
        ref={gridRef}
        className="absolute left-[44vw] top-[18vh] w-[50vw]"
      >
        <div className="grid grid-cols-3 gap-3">
          {/* Critical column */}
          <div>
            <div className="flex items-center gap-2 mb-3 pb-2 border-b border-red-500/30">
              <AlertCircle className="w-4 h-4 text-red-400" />
              <span className="text-xs font-mono uppercase tracking-[0.08em] text-red-400">Critical</span>
            </div>
            <div className="space-y-2">
              {criticalRisks.map((risk, index) => (
                <div
                  key={index}
                  className="risk-card p-3 bg-[rgba(220,50,50,0.08)] border border-[rgba(220,50,50,0.2)] rounded-lg"
                >
                  <h4 className="text-sm font-medium text-[#F4F6FA]">{risk.name}</h4>
                  <p className="text-xs text-[#A6ACB8] mt-1 leading-relaxed">{risk.impact}</p>
                </div>
              ))}
            </div>
          </div>

          {/* High column */}
          <div>
            <div className="flex items-center gap-2 mb-3 pb-2 border-b border-orange-500/30">
              <AlertTriangle className="w-4 h-4 text-orange-400" />
              <span className="text-xs font-mono uppercase tracking-[0.08em] text-orange-400">High</span>
            </div>
            <div className="space-y-2">
              {highRisks.map((risk, index) => (
                <div
                  key={index}
                  className="risk-card p-3 bg-[rgba(244,246,250,0.03)] border border-[rgba(244,246,250,0.08)] rounded-lg"
                >
                  <h4 className="text-sm font-medium text-[#F4F6FA]">{risk.name}</h4>
                  <p className="text-xs text-[#A6ACB8] mt-1 leading-relaxed">{risk.impact}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Moderate column */}
          <div>
            <div className="flex items-center gap-2 mb-3 pb-2 border-b border-[rgba(244,246,250,0.2)]">
              <Info className="w-4 h-4 text-[#A6ACB8]" />
              <span className="text-xs font-mono uppercase tracking-[0.08em] text-[#A6ACB8]">Moderate</span>
            </div>
            <div className="space-y-2">
              {moderateRisks.map((risk, index) => (
                <div
                  key={index}
                  className="risk-card p-3 bg-[rgba(244,246,250,0.02)] border border-[rgba(244,246,250,0.05)] rounded-lg"
                >
                  <h4 className="text-sm font-medium text-[#F4F6FA]">{risk.name}</h4>
                  <p className="text-xs text-[#A6ACB8] mt-1 leading-relaxed">{risk.impact}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RiskRegisterSection;
