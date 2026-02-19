import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AlertTriangle, Wifi, Factory, Plane } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface RegulatorySectionProps {
  className?: string;
}

const RegulatorySection = ({ className = '' }: RegulatorySectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const hairlineRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const riskPanelRef = useRef<HTMLDivElement>(null);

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
        riskPanelRef.current,
        { x: '60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0.08
      );

      // Risk items stagger
      const riskItems = riskPanelRef.current?.querySelectorAll('.risk-item');
      if (riskItems) {
        scrollTl.fromTo(
          riskItems,
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.02, ease: 'power2.out' },
          0.18
        );
      }

      // EXIT (70% - 100%)
      scrollTl.fromTo(
        [labelRef.current, headlineRef.current, bodyRef.current, imageRef.current],
        { x: 0, opacity: 1 },
        { x: '-14vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        riskPanelRef.current,
        { x: 0, opacity: 1 },
        { x: '14vw', opacity: 0, ease: 'power2.in' },
        0.7
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const riskItems = [
    {
      icon: AlertTriangle,
      title: 'HS Code 8485.20',
      description: 'Use the correct classification. Machines for additive manufacturing by plastics or rubber deposit.',
      critical: true,
    },
    {
      icon: Wifi,
      title: 'NTRA WiFi Risk',
      description: 'Avoid telecom reclassification. WiFi/BT must be described as auxiliary connectivity only.',
      critical: true,
    },
    {
      icon: Factory,
      title: 'GOEIC Factory Registration',
      description: 'Verify before payment. If Bambu Lab Shenzhen is not registered, source from EU distributor.',
      critical: true,
    },
    {
      icon: Plane,
      title: 'ACI (Air) Mandate',
      description: 'OCI Consignor Code required since Jan 2026. Shipment denied entry without compliant ACI.',
      critical: true,
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="compliance"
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
        <span className="label-mono">Section 02 — Regulatory & Compliance</span>
      </div>

      {/* Headline */}
      <h2
        ref={headlineRef}
        className="absolute left-[6vw] top-[18vh] w-[40vw] text-[clamp(32px,3.6vw,56px)] font-semibold text-[#F4F6FA]"
      >
        Regulatory architecture is the primary risk.
      </h2>

      {/* Body copy */}
      <p
        ref={bodyRef}
        className="absolute left-[6vw] top-[40vh] w-[30vw] text-[clamp(14px,1.1vw,16px)] text-[#A6ACB8] leading-relaxed"
      >
        Egypt's customs framework is designed to extract value at every stage. 
        Success depends on pre-shipment verification, correct classification, 
        and a broker who can defend your declaration.
      </p>

      {/* Left image card */}
      <div
        ref={imageRef}
        className="absolute left-[6vw] top-[56vh] w-[34vw] h-[26vh] rounded-lg overflow-hidden"
      >
        <img
          src="/compliance_documents.jpg"
          alt="Compliance documents"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C10]/60 to-transparent" />
      </div>

      {/* Right risk panel */}
      <div
        ref={riskPanelRef}
        className="absolute left-[44vw] top-[18vh] w-[50vw]"
      >
        <div className="space-y-4">
          {riskItems.map((risk, index) => (
            <div
              key={index}
              className="risk-item p-5 bg-[#14161B] border border-[rgba(244,246,250,0.08)] rounded-lg hover:border-[rgba(184,255,44,0.3)] transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className={`p-2 rounded ${risk.critical ? 'bg-[rgba(184,255,44,0.1)]' : 'bg-[rgba(244,246,250,0.05)]'}`}>
                  <risk.icon className={`w-5 h-5 ${risk.critical ? 'text-[#B8FF2C]' : 'text-[#A6ACB8]'}`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-semibold text-[#F4F6FA]">{risk.title}</h3>
                    {risk.critical && (
                      <span className="px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider bg-[rgba(184,255,44,0.15)] text-[#B8FF2C] rounded">
                        Critical
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-[#A6ACB8] mt-2 leading-relaxed">
                    {risk.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* HS Code table */}
        <div className="mt-6 p-5 bg-[#14161B] border border-[rgba(244,246,250,0.08)] rounded-lg">
          <h4 className="font-mono text-xs uppercase tracking-[0.08em] text-[#A6ACB8] mb-4">HS Code Classification</h4>
          <div className="space-y-3">
            <div className="flex justify-between items-center py-2 border-b border-[rgba(244,246,250,0.05)]">
              <div>
                <span className="text-[#B8FF2C] font-mono font-medium">8485.20</span>
                <span className="text-sm text-[#A6ACB8] ml-3">Additive manufacturing machines — plastics/rubber deposit (FDM)</span>
              </div>
              <span className="px-2 py-1 text-xs bg-[rgba(184,255,44,0.15)] text-[#B8FF2C] rounded">CORRECT</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-[rgba(244,246,250,0.05)]">
              <div>
                <span className="text-[#A6ACB8] font-mono">8479.89</span>
                <span className="text-sm text-[#A6ACB8] ml-3">Machines with specific industrial functions — general</span>
              </div>
              <span className="px-2 py-1 text-xs bg-[rgba(244,246,250,0.08)] text-[#A6ACB8] rounded">Incorrect</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <div>
                <span className="text-[#A6ACB8] font-mono">8517.xx</span>
                <span className="text-sm text-[#A6ACB8] ml-3">Telecom/radio equipment</span>
              </div>
              <span className="px-2 py-1 text-xs bg-[rgba(220,50,50,0.15)] text-red-400 rounded">Catastrophic</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RegulatorySection;
