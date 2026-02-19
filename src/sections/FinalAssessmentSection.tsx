import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Target, Lightbulb, Shield } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface FinalAssessmentSectionProps {
  className?: string;
}

const FinalAssessmentSection = ({ className = '' }: FinalAssessmentSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const hairlineRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const tableRef = useRef<HTMLDivElement>(null);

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
        tableRef.current,
        { x: '60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0.08
      );

      // Table rows
      const tableRows = tableRef.current?.querySelectorAll('.decision-row');
      if (tableRows) {
        scrollTl.fromTo(
          tableRows,
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.03, ease: 'power2.out' },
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
        tableRef.current,
        { x: 0, opacity: 1 },
        { x: '12vw', opacity: 0, ease: 'power2.in' },
        0.7
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const decisions = [
    {
      icon: Shield,
      decision: 'Customs broker',
      rightChoice: 'Pay for expertise — someone with recent Cairo Airport electronics experience who answered every ACI and NTRA question fluently',
      consequence: 'Every customs risk becomes a real loss event, not a managed one',
    },
    {
      icon: Lightbulb,
      decision: 'Pilot mindset',
      rightChoice: 'Treat the 2-unit pilot as an operational learning exercise with known thin margins — not as your first profit event',
      consequence: 'Disappointment at pilot margin causes premature exit before the business reaches viable scale',
    },
    {
      icon: Target,
      decision: 'Competitive positioning',
      rightChoice: 'Own the legitimate segment: corporate, institutional, BNPL. Do not price-war with grey market sellers.',
      consequence: 'Racing to the bottom destroys the margin that justifies the entire customs overhead',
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
        <span className="label-mono">Final Strategic Assessment</span>
      </div>

      {/* Headline */}
      <h2
        ref={headlineRef}
        className="absolute left-[6vw] top-[18vh] w-[46vw] text-[clamp(32px,3.6vw,56px)] font-semibold text-[#F4F6FA]"
      >
        The opportunity is real. The execution is hard.
      </h2>

      {/* Body copy */}
      <p
        ref={bodyRef}
        className="absolute left-[6vw] top-[40vh] w-[34vw] text-[clamp(14px,1.1vw,16px)] text-[#A6ACB8] leading-relaxed"
      >
        The margin at scale is attractive. The operational challenge is Egypt's customs infrastructure. 
        Three decisions determine the outcome.
      </p>

      {/* Left image card */}
      <div
        ref={imageRef}
        className="absolute left-[6vw] top-[60vh] w-[34vw] h-[24vh] rounded-lg overflow-hidden"
      >
        <img
          src="/final_assessment_architecture.jpg"
          alt="Architecture"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C10]/60 to-transparent" />
      </div>

      {/* Right decision table */}
      <div
        ref={tableRef}
        className="absolute left-[44vw] top-[18vh] w-[50vw]"
      >
        <div className="space-y-4">
          {decisions.map((item, index) => (
            <div
              key={index}
              className="decision-row p-5 bg-[#14161B] border border-[rgba(244,246,250,0.08)] rounded-lg"
            >
              <div className="flex items-start gap-4">
                <div className="p-2 bg-[rgba(184,255,44,0.1)] rounded-lg flex-shrink-0">
                  <item.icon className="w-5 h-5 text-[#B8FF2C]" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-[#F4F6FA] mb-2">{item.decision}</h3>
                  <div className="space-y-2">
                    <div>
                      <span className="text-xs font-mono uppercase tracking-[0.08em] text-[#B8FF2C]">Right Choice</span>
                      <p className="text-sm text-[#A6ACB8] leading-relaxed mt-1">{item.rightChoice}</p>
                    </div>
                    <div>
                      <span className="text-xs font-mono uppercase tracking-[0.08em] text-red-400">Consequence of Getting It Wrong</span>
                      <p className="text-sm text-[#A6ACB8] leading-relaxed mt-1">{item.consequence}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* First action */}
        <div className="mt-6 p-5 bg-[rgba(184,255,44,0.08)] border border-[rgba(184,255,44,0.2)] rounded-lg">
          <h4 className="text-sm font-mono uppercase tracking-[0.08em] text-[#B8FF2C] mb-3">Your First Action Tomorrow</h4>
          <p className="text-sm text-[#F4F6FA] leading-relaxed">
            Call three customs brokers. Ask them these three questions in sequence:
          </p>
          <ol className="mt-3 space-y-2">
            <li className="flex items-start gap-2 text-sm text-[#A6ACB8]">
              <span className="text-[#B8FF2C] font-mono">1.</span>
              Are you ACI-compliant for Egypt air freight — can you submit OCI Consignor Codes on House AWBs?
            </li>
            <li className="flex items-start gap-2 text-sm text-[#A6ACB8]">
              <span className="text-[#B8FF2C] font-mono">2.</span>
              What HS code do you file for FDM 3D printers and what is the current Egyptian duty rate?
            </li>
            <li className="flex items-start gap-2 text-sm text-[#A6ACB8]">
              <span className="text-[#B8FF2C] font-mono">3.</span>
              What is your strategy if customs assigns a DMT reference price above my declared value?
            </li>
          </ol>
          <p className="text-sm text-[#A6ACB8] mt-3">
            The broker who answers all three fluently, specifically, and without hesitation is your strongest insurance.
          </p>
        </div>
      </div>
    </section>
  );
};

export default FinalAssessmentSection;
