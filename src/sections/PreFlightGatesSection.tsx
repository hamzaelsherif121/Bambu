import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckSquare, Clock } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface PreFlightGatesSectionProps {
  className?: string;
}

const PreFlightGatesSection = ({ className = '' }: PreFlightGatesSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const hairlineRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const gatesListRef = useRef<HTMLDivElement>(null);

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
        gatesListRef.current,
        { x: '60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0.08
      );

      // Gate items stagger
      const gateItems = gatesListRef.current?.querySelectorAll('.gate-item');
      if (gateItems) {
        scrollTl.fromTo(
          gateItems,
          { x: '6vw', opacity: 0 },
          { x: 0, opacity: 1, stagger: 0.02, ease: 'power2.out' },
          0.15
        );
      }

      // Checkboxes scale
      const checkboxes = gatesListRef.current?.querySelectorAll('.gate-checkbox');
      if (checkboxes) {
        scrollTl.fromTo(
          checkboxes,
          { scale: 0.6 },
          { scale: 1, stagger: 0.02, ease: 'back.out(1.7)' },
          0.2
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
        gatesListRef.current,
        { x: 0, opacity: 1 },
        { x: '12vw', opacity: 0, ease: 'power2.in' },
        0.7
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const gates = [
    {
      code: 'G1',
      title: 'GOEIC Verification',
      requirement: 'Customs broker confirms Bambu Lab Shenzhen (or EU distributor) is GOEIC-registered. Written confirmation required.',
      timeline: 'Week 1 — Before supplier contact',
    },
    {
      code: 'G2',
      title: 'NTRA Clearance Position',
      requirement: 'Customs broker provides written position on NTRA status for WiFi-enabled HS 8485.20 machinery.',
      timeline: 'Week 1 — Before payment',
    },
    {
      code: 'G3',
      title: 'Legal Entity + NAFEZA',
      requirement: 'Commercial registry, VAT registration, E-Token from MCDR/Egypt Trust, and NAFEZA importer credentials all active.',
      timeline: 'Weeks 1–5 (allow full timeline)',
    },
    {
      code: 'G4',
      title: 'Bank Import File',
      requirement: 'Approved import file open at your bank with commercial registry and tax card. FX transfer pre-approved.',
      timeline: 'Weeks 2–5 (start immediately)',
    },
    {
      code: 'G5',
      title: 'ACI-Compliant Forwarder',
      requirement: 'EU freight forwarder confirmed capable of submitting OCI Consignor Code on House AWBs for Egypt-bound shipments.',
      timeline: 'Week 2–3',
    },
    {
      code: 'G6',
      title: 'Market Validation Complete',
      requirement: 'Demand validation protocol complete. Real clearing prices confirmed above 70,000 EGP from primary research.',
      timeline: 'Week 1–2',
    },
  ];

  return (
    <section
      ref={sectionRef}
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
        <span className="label-mono">Section 03 — Pre-Flight Gates</span>
      </div>

      {/* Headline */}
      <h2
        ref={headlineRef}
        className="absolute left-[6vw] top-[18vh] w-[44vw] text-[clamp(32px,3.6vw,56px)] font-semibold text-[#F4F6FA]"
      >
        Six sequential hard blockers.
      </h2>

      {/* Body copy */}
      <p
        ref={bodyRef}
        className="absolute left-[6vw] top-[36vh] w-[30vw] text-[clamp(14px,1.1vw,16px)] text-[#A6ACB8] leading-relaxed"
      >
        Do not order until all gates are cleared. Timeline: 5–7 weeks for a new entity. 
        These are not parallel tasks — some depend on the output of others.
      </p>

      {/* Left image card */}
      <div
        ref={imageRef}
        className="absolute left-[6vw] top-[54vh] w-[34vw] h-[28vh] rounded-lg overflow-hidden"
      >
        <img
          src="/gates_checklist_desk.jpg"
          alt="Checklist"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C10]/60 to-transparent" />
      </div>

      {/* Right gates list */}
      <div
        ref={gatesListRef}
        className="absolute left-[44vw] top-[18vh] w-[50vw]"
      >
        <div className="space-y-3">
          {gates.map((gate, index) => (
            <div
              key={index}
              className="gate-item p-4 bg-[#14161B] border border-[rgba(244,246,250,0.08)] rounded-lg"
            >
              <div className="flex items-start gap-4">
                <div className="gate-checkbox flex-shrink-0 w-6 h-6 rounded border-2 border-[#B8FF2C] bg-[rgba(184,255,44,0.1)] flex items-center justify-center">
                  <CheckSquare className="w-4 h-4 text-[#B8FF2C]" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <span className="px-2 py-0.5 text-[10px] font-mono font-medium bg-[rgba(184,255,44,0.15)] text-[#B8FF2C] rounded">
                      {gate.code}
                    </span>
                    <h3 className="text-base font-semibold text-[#F4F6FA]">{gate.title}</h3>
                  </div>
                  <p className="text-sm text-[#A6ACB8] mt-2 leading-relaxed">
                    {gate.requirement}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <Clock className="w-3 h-3 text-[#A6ACB8]" />
                    <span className="text-xs text-[#A6ACB8] font-mono">{gate.timeline}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Warning box */}
        <div className="mt-4 p-4 bg-[rgba(220,50,50,0.08)] border border-[rgba(220,50,50,0.2)] rounded-lg">
          <div className="flex items-start gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 flex-shrink-0" />
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.08em] text-red-400">Stop — Non-Negotiable</span>
              <p className="text-sm text-[#A6ACB8] mt-2 leading-relaxed">
                If the demand validation protocol reveals that actual clearing prices are consistently 
                below 70,000 EGP, the margin does not support the import cost structure. Do not proceed.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PreFlightGatesSection;
