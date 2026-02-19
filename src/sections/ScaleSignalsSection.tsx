import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckCircle2, TrendingUp } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface ScaleSignalsSectionProps {
  className?: string;
}

const ScaleSignalsSection = ({ className = '' }: ScaleSignalsSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const hairlineRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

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
        listRef.current,
        { x: '60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0.08
      );

      // Signal items
      const signalItems = listRef.current?.querySelectorAll('.signal-item');
      if (signalItems) {
        scrollTl.fromTo(
          signalItems,
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.02, ease: 'power2.out' },
          0.15
        );
      }

      // Checkmarks
      const checkmarks = listRef.current?.querySelectorAll('.signal-check');
      if (checkmarks) {
        scrollTl.fromTo(
          checkmarks,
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
        listRef.current,
        { x: 0, opacity: 1 },
        { x: '12vw', opacity: 0, ease: 'power2.in' },
        0.7
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const signals = [
    {
      title: 'Both pilot units sold within 21 days at 78k+',
      description: 'Demonstrates market demand and pricing acceptance',
    },
    {
      title: 'Customs clearance under 12 days without DMT uplift',
      description: 'Operational chain is working efficiently',
    },
    {
      title: 'Net margin confirmed above 22%',
      description: 'After all actual costs including warranty reserve',
    },
    {
      title: 'BNPL provider active and generating sales',
      description: 'ValU or Sympl integrated and converting customers',
    },
    {
      title: 'Broker relationship operational (3+ clearances)',
      description: 'Customs broker has delivered successful electronic device clearances',
    },
    {
      title: 'Repeat EU supplier confirmed with 30-day terms',
      description: 'Supplier relationship established with favorable payment terms',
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
        <span className="label-mono">Section 07 — Decision Framework</span>
      </div>

      {/* Headline */}
      <h2
        ref={headlineRef}
        className="absolute left-[6vw] top-[18vh] w-[40vw] text-[clamp(32px,3.6vw,56px)] font-semibold text-[#F4F6FA]"
      >
        Green light to scale.
      </h2>

      {/* Body copy */}
      <p
        ref={bodyRef}
        className="absolute left-[6vw] top-[36vh] w-[30vw] text-[clamp(14px,1.1vw,16px)] text-[#A6ACB8] leading-relaxed"
      >
        Scale only after the pilot proves the operational chain. These six signals 
        must all be present before expanding to 10 units/month.
      </p>

      {/* Left image card */}
      <div
        ref={imageRef}
        className="absolute left-[6vw] top-[54vh] w-[34vw] h-[28vh] rounded-lg overflow-hidden"
      >
        <img
          src="/scale_growth_plant.jpg"
          alt="Growth"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C10]/60 to-transparent" />
      </div>

      {/* Right signals list */}
      <div
        ref={listRef}
        className="absolute left-[44vw] top-[18vh] w-[50vw]"
      >
        <div className="space-y-3">
          {signals.map((signal, index) => (
            <div
              key={index}
              className="signal-item p-4 bg-[#14161B] border border-[rgba(184,255,44,0.2)] rounded-lg"
            >
              <div className="flex items-start gap-4">
                <div className="signal-check flex-shrink-0 w-8 h-8 rounded-full bg-[rgba(184,255,44,0.15)] flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-[#B8FF2C]" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-[#B8FF2C]" />
                    <h3 className="text-base font-semibold text-[#F4F6FA]">{signal.title}</h3>
                  </div>
                  <p className="text-sm text-[#A6ACB8] mt-1 leading-relaxed">
                    {signal.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Scale metrics */}
        <div className="mt-6 grid grid-cols-3 gap-3">
          <div className="p-4 bg-[#14161B] border border-[rgba(244,246,250,0.08)] rounded-lg text-center">
            <div className="text-2xl font-bold text-[#B8FF2C]">10</div>
            <div className="text-xs text-[#A6ACB8] mt-1">Units/Month at Scale</div>
          </div>
          <div className="p-4 bg-[#14161B] border border-[rgba(244,246,250,0.08)] rounded-lg text-center">
            <div className="text-2xl font-bold text-[#F4F6FA]">~35.5k</div>
            <div className="text-xs text-[#A6ACB8] mt-1">Landed Cost/Unit</div>
          </div>
          <div className="p-4 bg-[#14161B] border border-[rgba(244,246,250,0.08)] rounded-lg text-center">
            <div className="text-2xl font-bold text-[#F4F6FA]">40–45%</div>
            <div className="text-xs text-[#A6ACB8] mt-1">Net Margin</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScaleSignalsSection;
