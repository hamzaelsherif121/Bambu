import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { XCircle, PauseCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface DecisionFrameworkSectionProps {
  className?: string;
}

const DecisionFrameworkSection = ({ className = '' }: DecisionFrameworkSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const hairlineRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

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
        panelRef.current,
        { x: '60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0.08
      );

      // Hard stop items
      const stopItems = panelRef.current?.querySelectorAll('.stop-item');
      if (stopItems) {
        scrollTl.fromTo(
          stopItems,
          { x: '4vw', opacity: 0 },
          { x: 0, opacity: 1, stagger: 0.02, ease: 'power2.out' },
          0.15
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
        panelRef.current,
        { x: 0, opacity: 1 },
        { x: '12vw', opacity: 0, ease: 'power2.in' },
        0.7
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const hardStops = [
    'GOEIC registration for the source factory cannot be confirmed before supplier payment.',
    'NTRA compliance position for WiFi-enabled HS 8485.20 machinery cannot be obtained in writing before shipment.',
    'Your freight forwarder cannot confirm ACI compliance and OCI Consignor Code capability in writing.',
    'Bank import file cannot be opened and FX transfer pre-approved within 30 days of starting.',
    'Demand validation protocol finds real clearing prices consistently below 70,000 EGP.',
    'You cannot maintain 100,000 EGP untouched liquidity buffer through the entire pilot cycle.',
    'Per-unit landed cost consistently exceeds 58,000 EGP — no sell price recovers this.',
  ];

  const pausePoints = [
    'Landed cost per unit exceeds 54,000 EGP — move to consolidated air at higher volume',
    'DMT revaluation adds more than 20% to expected duties — resolve before ordering next batch',
    'First unit unsold after 30 days — halt reorder; re-run demand validation',
    'CBE reinstates LC for electronics — activate LC-ready bank account',
    'Customs clearance takes longer than 20 days — evaluate demurrage cost vs abandonment',
  ];

  return (
    <section
      ref={sectionRef}
      id="decision"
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
        <span className="label-mono">Section 07 — Decision Framework</span>
      </div>

      {/* Headline */}
      <h2
        ref={headlineRef}
        className="absolute left-[6vw] top-[18vh] w-[40vw] text-[clamp(32px,3.6vw,56px)] font-semibold text-[#F4F6FA]"
      >
        Hard stops and pause points.
      </h2>

      {/* Body copy */}
      <p
        ref={bodyRef}
        className="absolute left-[6vw] top-[36vh] w-[30vw] text-[clamp(14px,1.1vw,16px)] text-[#A6ACB8] leading-relaxed"
      >
        If any hard stop is true, do not proceed. These are not negotiating positions — 
        they are business-ending conditions that no mitigation resolves after the fact.
      </p>

      {/* Left image card */}
      <div
        ref={imageRef}
        className="absolute left-[6vw] top-[54vh] w-[34vw] h-[28vh] rounded-lg overflow-hidden"
      >
        <img
          src="/decision_stopwatch.jpg"
          alt="Decision timing"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C10]/60 to-transparent" />
      </div>

      {/* Right rules panel */}
      <div
        ref={panelRef}
        className="absolute left-[44vw] top-[18vh] w-[50vw]"
      >
        {/* Hard Stops */}
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-3">
            <XCircle className="w-5 h-5 text-red-400" />
            <span className="text-sm font-mono uppercase tracking-[0.08em] text-red-400">Hard Stop Conditions</span>
          </div>
          <div className="space-y-2">
            {hardStops.map((stop, index) => (
              <div
                key={index}
                className="stop-item p-3 bg-[rgba(220,50,50,0.08)] border border-red-500/30 rounded-lg"
              >
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 flex-shrink-0" />
                  <p className="text-sm text-[#F4F6FA] leading-relaxed">{stop}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pause & Reassess */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <PauseCircle className="w-5 h-5 text-orange-400" />
            <span className="text-sm font-mono uppercase tracking-[0.08em] text-orange-400">Pause & Reassess</span>
          </div>
          <div className="space-y-2">
            {pausePoints.map((point, index) => (
              <div
                key={index}
                className="stop-item p-3 bg-[rgba(244,246,250,0.03)] border border-[rgba(244,246,250,0.1)] rounded-lg"
              >
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-2 flex-shrink-0" />
                  <p className="text-sm text-[#A6ACB8] leading-relaxed">{point}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DecisionFrameworkSection;
