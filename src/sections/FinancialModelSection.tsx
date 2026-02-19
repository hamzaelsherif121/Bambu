import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface FinancialModelSectionProps {
  className?: string;
}

const FinancialModelSection = ({ className = '' }: FinancialModelSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const hairlineRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const [activeTab, setActiveTab] = useState<'pilot' | 'scale'>('pilot');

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

      // Cost bars
      const costBars = panelRef.current?.querySelectorAll('.cost-bar');
      if (costBars) {
        scrollTl.fromTo(
          costBars,
          { scaleX: 0 },
          { scaleX: 1, stagger: 0.02, ease: 'power2.out' },
          0.16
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

  const pilotData = [
    { label: 'FOB Price (2 units)', value: 40260, color: '#F4F6FA' },
    { label: 'Air Freight', value: 34000, color: '#A6ACB8' },
    { label: 'Insurance', value: 374, color: '#A6ACB8' },
    { label: 'Customs Duty (7.5%)', value: 5598, color: '#B8FF2C' },
    { label: 'VAT (14%)', value: 11238, color: '#B8FF2C' },
    { label: 'Broker / Clearance', value: 3000, color: '#A6ACB8' },
    { label: 'Storage / Demurrage', value: 1800, color: '#A6ACB8' },
    { label: 'Documentation', value: 1500, color: '#A6ACB8' },
    { label: 'ACI Surcharge', value: 750, color: '#A6ACB8' },
    { label: 'Domestic Transport', value: 600, color: '#A6ACB8' },
  ];

  const scaleData = [
    { label: 'FOB Price (10 units)', value: 202575, color: '#F4F6FA' },
    { label: 'Air Freight', value: 72400, color: '#A6ACB8' },
    { label: 'Insurance', value: 1375, color: '#A6ACB8' },
    { label: 'Customs Duty (7.5%)', value: 20726, color: '#B8FF2C' },
    { label: 'VAT (14%)', value: 41865, color: '#B8FF2C' },
    { label: 'Broker / Clearance', value: 8000, color: '#A6ACB8' },
    { label: 'Storage / Demurrage', value: 2000, color: '#A6ACB8' },
    { label: 'Documentation', value: 2000, color: '#A6ACB8' },
    { label: 'ACI + Compliance', value: 1000, color: '#A6ACB8' },
    { label: 'Domestic Transport', value: 1500, color: '#A6ACB8' },
  ];

  const currentData = activeTab === 'pilot' ? pilotData : scaleData;
  const totalCost = currentData.reduce((sum, item) => sum + item.value, 0);
  const perUnitCost = activeTab === 'pilot' ? totalCost / 2 : totalCost / 10;

  return (
    <section
      ref={sectionRef}
      id="model"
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
        <span className="label-mono">Section 05 — Financial Model</span>
      </div>

      {/* Headline */}
      <h2
        ref={headlineRef}
        className="absolute left-[6vw] top-[18vh] w-[40vw] text-[clamp(32px,3.6vw,56px)] font-semibold text-[#F4F6FA]"
      >
        Market-verified economics.
      </h2>

      {/* Body copy */}
      <p
        ref={bodyRef}
        className="absolute left-[6vw] top-[36vh] w-[30vw] text-[clamp(14px,1.1vw,16px)] text-[#A6ACB8] leading-relaxed"
      >
        At 2-unit pilot, margins are thin by design. Real margin appears at 5–10 units/month 
        when freight consolidates and fixed costs amortise.
      </p>

      {/* Left image card */}
      <div
        ref={imageRef}
        className="absolute left-[6vw] top-[54vh] w-[34vw] h-[28vh] rounded-lg overflow-hidden"
      >
        <img
          src="/finance_calculator_coins.jpg"
          alt="Finance"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C10]/60 to-transparent" />
      </div>

      {/* Right cost panel */}
      <div
        ref={panelRef}
        className="absolute left-[44vw] top-[18vh] w-[50vw]"
      >
        {/* Tabs */}
        <div className="flex gap-2 mb-4">
          <button
            onClick={() => setActiveTab('pilot')}
            className={`px-4 py-2 text-sm font-medium rounded transition-colors ${
              activeTab === 'pilot'
                ? 'bg-[#B8FF2C] text-[#0B0C10]'
                : 'bg-[#14161B] text-[#A6ACB8] hover:text-[#F4F6FA]'
            }`}
          >
            Pilot (2 units)
          </button>
          <button
            onClick={() => setActiveTab('scale')}
            className={`px-4 py-2 text-sm font-medium rounded transition-colors ${
              activeTab === 'scale'
                ? 'bg-[#B8FF2C] text-[#0B0C10]'
                : 'bg-[#14161B] text-[#A6ACB8] hover:text-[#F4F6FA]'
            }`}
          >
            Scale (10 units)
          </button>
        </div>

        {/* Cost breakdown */}
        <div className="p-5 bg-[#14161B] border border-[rgba(244,246,250,0.08)] rounded-lg">
          <div className="space-y-3">
            {currentData.map((item, index) => {
              const percentage = (item.value / totalCost) * 100;
              return (
                <div key={index} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-[#A6ACB8]">{item.label}</span>
                    <span className="text-[#F4F6FA] font-mono">
                      {item.value.toLocaleString()} EGP
                    </span>
                  </div>
                  <div className="h-2 bg-[rgba(244,246,250,0.05)] rounded-full overflow-hidden">
                    <div
                      className="cost-bar h-full rounded-full origin-left"
                      style={{ 
                        width: `${percentage}%`,
                        backgroundColor: item.color
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Total */}
          <div className="mt-6 pt-4 border-t border-[rgba(244,246,250,0.1)]">
            <div className="flex justify-between items-center">
              <span className="text-sm text-[#A6ACB8]">Total Landed Cost</span>
              <span className="text-xl font-bold text-[#F4F6FA] font-mono">
                {totalCost.toLocaleString()} EGP
              </span>
            </div>
            <div className="flex justify-between items-center mt-2">
              <span className="text-sm text-[#A6ACB8]">Per Unit Landed Cost</span>
              <span className="text-lg font-semibold text-[#B8FF2C] font-mono">
                {perUnitCost.toLocaleString()} EGP
              </span>
            </div>
          </div>
        </div>

        {/* Key metrics */}
        <div className="grid grid-cols-3 gap-3 mt-4">
          <div className="p-4 bg-[#14161B] border border-[rgba(244,246,250,0.08)] rounded-lg text-center">
            <div className="text-2xl font-bold text-[#B8FF2C]">80k+</div>
            <div className="text-xs text-[#A6ACB8] mt-1">Target Sell Price</div>
          </div>
          <div className="p-4 bg-[#14161B] border border-[rgba(244,246,250,0.08)] rounded-lg text-center">
            <div className="text-2xl font-bold text-[#F4F6FA]">
              {activeTab === 'pilot' ? '~22%' : '40–45%'}
            </div>
            <div className="text-xs text-[#A6ACB8] mt-1">Net Margin</div>
          </div>
          <div className="p-4 bg-[#14161B] border border-[rgba(244,246,250,0.08)] rounded-lg text-center">
            <div className="text-2xl font-bold text-[#F4F6FA]">
              {activeTab === 'pilot' ? '45–65' : '30–45'}
            </div>
            <div className="text-xs text-[#A6ACB8] mt-1">Days Cash Cycle</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinancialModelSection;
