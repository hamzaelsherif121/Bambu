import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Package, FileText, ClipboardCheck, TrendingUp } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface ExecutionRoadmapSectionProps {
  className?: string;
}

const ExecutionRoadmapSection = ({ className = '' }: ExecutionRoadmapSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const hairlineRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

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
        timelineRef.current,
        { x: '60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0.08
      );

      // Timeline line
      const timelineLine = timelineRef.current?.querySelector('.timeline-line');
      if (timelineLine) {
        scrollTl.fromTo(
          timelineLine,
          { scaleY: 0 },
          { scaleY: 1, ease: 'power2.out' },
          0.1
        );
      }

      // Phase blocks stagger
      const phaseBlocks = timelineRef.current?.querySelectorAll('.phase-block');
      if (phaseBlocks) {
        scrollTl.fromTo(
          phaseBlocks,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.02, ease: 'power2.out' },
          0.16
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
        timelineRef.current,
        { x: 0, opacity: 1 },
        { x: '14vw', opacity: 0, ease: 'power2.in' },
        0.7
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const phases = [
    {
      icon: Package,
      title: 'Sourcing & Entity Setup',
      timeline: 'Weeks 1–5',
      description: 'Source exclusively from EU-authorised distributors. Open bank import file, obtain commercial registry, VAT registration, and NAFEZA credentials.',
      tasks: ['GOEIC verification', 'Supplier selection', 'Entity setup', 'Bank import file'],
    },
    {
      icon: FileText,
      title: 'Documentation & Shipping',
      timeline: 'Weeks 5–7',
      description: 'Generate ACID number via NAFEZA. Supplier uploads documents to CargoX. Forwarder submits OCI Consignor Code on House AWB.',
      tasks: ['ACID generation', 'CargoX upload', 'AWB with OCI code', 'Document legalization'],
    },
    {
      icon: ClipboardCheck,
      title: 'Customs Clearance',
      timeline: 'Weeks 7–10',
      description: 'Submit customs declaration. Risk algorithm assigns clearance pathway. Budget for Yellow or Red channel inspection.',
      tasks: ['NAFEZA declaration', 'DMT valuation defense', 'Duty & VAT payment', 'Cargo release'],
    },
    {
      icon: TrendingUp,
      title: 'Sales & Commercialisation',
      timeline: 'Week 10+',
      description: 'Direct sales, BNPL installments, B2B direct. E-invoice compliance mandatory. Warranty reserve: 8–10% of revenue.',
      tasks: ['BNPL integration', 'E-invoice setup', 'Warranty program', 'After-sales support'],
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
        <span className="label-mono">Section 04 — Execution Roadmap</span>
      </div>

      {/* Headline */}
      <h2
        ref={headlineRef}
        className="absolute left-[6vw] top-[18vh] w-[40vw] text-[clamp(32px,3.6vw,56px)] font-semibold text-[#F4F6FA]"
      >
        From sourcing to commercialisation.
      </h2>

      {/* Body copy */}
      <p
        ref={bodyRef}
        className="absolute left-[6vw] top-[36vh] w-[30vw] text-[clamp(14px,1.1vw,16px)] text-[#A6ACB8] leading-relaxed"
      >
        EU sourcing is recommended: lower inspection rates, simpler GOEIC verification, 
        and reliable CargoX documentation. The price differential (~500 EGP per unit) 
        is insignificant relative to the customs friction it avoids.
      </p>

      {/* Left image card */}
      <div
        ref={imageRef}
        className="absolute left-[6vw] top-[54vh] w-[34vw] h-[28vh] rounded-lg overflow-hidden"
      >
        <img
          src="/roadmap_logistics_truck.jpg"
          alt="Logistics"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C10]/60 to-transparent" />
      </div>

      {/* Right timeline panel */}
      <div
        ref={timelineRef}
        className="absolute left-[44vw] top-[18vh] w-[50vw]"
      >
        <div className="relative">
          {/* Vertical timeline line */}
          <div 
            className="timeline-line absolute left-[27px] top-0 bottom-0 w-px bg-[rgba(184,255,44,0.3)] origin-top"
          />

          {/* Phase blocks */}
          <div className="space-y-4">
            {phases.map((phase, index) => (
              <div
                key={index}
                className="phase-block relative pl-16"
              >
                {/* Icon on timeline */}
                <div className="absolute left-0 top-0 w-[54px] h-[54px] rounded-full bg-[#14161B] border-2 border-[#B8FF2C] flex items-center justify-center">
                  <phase.icon className="w-5 h-5 text-[#B8FF2C]" />
                </div>

                {/* Content card */}
                <div className="p-4 bg-[#14161B] border border-[rgba(244,246,250,0.08)] rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-base font-semibold text-[#F4F6FA]">{phase.title}</h3>
                    <span className="px-2 py-0.5 text-[10px] font-mono bg-[rgba(184,255,44,0.15)] text-[#B8FF2C] rounded">
                      {phase.timeline}
                    </span>
                  </div>
                  <p className="text-sm text-[#A6ACB8] leading-relaxed mb-3">
                    {phase.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {phase.tasks.map((task, taskIndex) => (
                      <span
                        key={taskIndex}
                        className="px-2 py-1 text-xs text-[#A6ACB8] bg-[rgba(244,246,250,0.05)] rounded"
                      >
                        {task}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExecutionRoadmapSection;
