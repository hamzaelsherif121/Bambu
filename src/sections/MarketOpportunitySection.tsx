import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface MarketOpportunitySectionProps {
  className?: string;
}

const MarketOpportunitySection = ({ className = '' }: MarketOpportunitySectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const hairlineRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const metricBandRef = useRef<HTMLDivElement>(null);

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
        { y: '18vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'power2.out' },
        0.1
      );

      scrollTl.fromTo(
        imageRef.current,
        { x: '55vw', opacity: 0, scale: 1.04 },
        { x: 0, opacity: 1, scale: 1, ease: 'power2.out' },
        0.08
      );

      scrollTl.fromTo(
        metricBandRef.current,
        { y: '22vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'power2.out' },
        0.12
      );

      // SETTLE (30% - 70%) - hold

      // EXIT (70% - 100%)
      scrollTl.fromTo(
        [labelRef.current, headlineRef.current, bodyRef.current],
        { x: 0, opacity: 1 },
        { x: '-14vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        imageRef.current,
        { x: 0, opacity: 1 },
        { x: '14vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        metricBandRef.current,
        { y: 0, opacity: 1 },
        { y: '10vh', opacity: 0, ease: 'power2.in' },
        0.75
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const metrics = [
    { value: '80k+', label: 'Target Selling Price', sublabel: 'Verified market rate', accent: true },
    { value: '~36k', label: 'Landed Cost at Scale', sublabel: 'Per unit / 10 mo.', accent: false },
    { value: '40–45%', label: 'Net Margin at Scale', sublabel: 'After all costs', accent: false },
    { value: '150k', label: 'Pilot Capital Needed', sublabel: 'Minimum buffer', accent: false },
  ];

  return (
    <section
      ref={sectionRef}
      id="market"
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
        <span className="label-mono">Section 01 — Market Intelligence</span>
      </div>

      {/* Headline */}
      <h2
        ref={headlineRef}
        className="absolute left-[6vw] top-[18vh] w-[44vw] text-[clamp(32px,3.6vw,56px)] font-semibold text-[#F4F6FA]"
      >
        A validated, price-tolerant market.
      </h2>

      {/* Body copy */}
      <p
        ref={bodyRef}
        className="absolute left-[6vw] top-[40vh] w-[30vw] text-[clamp(14px,1.1vw,16px)] text-[#A6ACB8] leading-relaxed"
      >
        Egypt's 3D printing segment is accelerating across architecture, prototyping, 
        and engineering education. The prosumer tier (40k–120k EGP) shows the lowest 
        price sensitivity and the highest margin potential.
      </p>

      {/* Left image card */}
      <div
        ref={imageRef}
        className="absolute left-[6vw] top-[56vh] w-[34vw] h-[26vh] rounded-lg overflow-hidden"
      >
        <img
          src="/market_printer_workspace.jpg"
          alt="3D Printer workspace"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C10]/60 to-transparent" />
      </div>

      {/* Right image card */}
      <div className="absolute right-[6vw] top-[18vh] w-[40vw] h-[46vh] rounded-lg overflow-hidden">
        <img
          src="/pricing_office_meeting.jpg"
          alt="Market analysis"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C10]/80 via-transparent to-transparent" />
      </div>

      {/* Bottom metric band */}
      <div
        ref={metricBandRef}
        className="absolute bottom-0 left-0 right-0 h-[18vh] bg-[#14161B] border-t border-[rgba(244,246,250,0.08)]"
      >
        <div className="h-full grid grid-cols-4">
          {metrics.map((metric, index) => (
            <div
              key={index}
              className={`flex flex-col justify-center px-[4vw] ${
                index > 0 ? 'border-l border-[rgba(244,246,250,0.08)]' : ''
              }`}
            >
              <span className={`text-[clamp(28px,2.8vw,44px)] font-bold ${
                metric.accent ? 'text-[#B8FF2C]' : 'text-[#F4F6FA]'
              }`}>
                {metric.value}
              </span>
              <span className="text-sm font-medium text-[#F4F6FA] mt-1">
                {metric.label}
              </span>
              <span className="text-xs text-[#A6ACB8] mt-0.5">
                {metric.sublabel}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MarketOpportunitySection;
