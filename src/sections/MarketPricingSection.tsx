import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface MarketPricingSectionProps {
  className?: string;
}

const MarketPricingSection = ({ className = '' }: MarketPricingSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const hairlineRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const tableRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);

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
        0.08
      );

      scrollTl.fromTo(
        tableRef.current,
        { x: '60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0.1
      );

      // Table rows stagger
      const rows = tableRef.current?.querySelectorAll('.table-row');
      if (rows) {
        scrollTl.fromTo(
          rows,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.02, ease: 'power2.out' },
          0.16
        );
      }

      scrollTl.fromTo(
        ctaRef.current,
        { y: 10, opacity: 0 },
        { y: 0, opacity: 1, ease: 'power2.out' },
        0.25
      );

      // EXIT (70% - 100%)
      scrollTl.fromTo(
        [labelRef.current, headlineRef.current, bodyRef.current],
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

      scrollTl.fromTo(
        ctaRef.current,
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.75
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const pricingData = [
    {
      channel: '3DSmart-shop.com',
      price: '80,000 – 85,000',
      type: 'Global version, no local warranty',
      profile: 'Enthusiasts, small studios',
    },
    {
      channel: 'Lancer3D.com',
      price: '78,000 – 84,000',
      type: 'Grey market / parallel import',
      profile: 'Makers, small businesses',
    },
    {
      channel: 'OLX / Facebook grey market',
      price: '65,000 – 74,000',
      type: 'Suitcase import, no receipt',
      profile: 'Price-sensitive individuals',
    },
    {
      channel: 'Your positioning',
      price: '80,000 – 85,000 cash / 90,000+ BNPL',
      type: 'Formal import, warranty, e-invoice',
      profile: 'Corporates, universities, professionals',
      highlight: true,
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
        <span className="label-mono">Section 01 — Market Intelligence</span>
      </div>

      {/* Headline */}
      <h2
        ref={headlineRef}
        className="absolute left-[6vw] top-[18vh] w-[46vw] text-[clamp(32px,3.6vw,56px)] font-semibold text-[#F4F6FA]"
      >
        Live market pricing (verified February 2026).
      </h2>

      {/* Body copy */}
      <p
        ref={bodyRef}
        className="absolute left-[6vw] top-[34vh] w-[28vw] text-[clamp(14px,1.1vw,16px)] text-[#A6ACB8] leading-relaxed"
      >
        Two established retailers are already selling at 80k–85k EGP. 
        Your edge is legitimacy: formal receipt, VAT e-invoice, written 
        warranty, and after-sales support.
      </p>

      {/* Table panel */}
      <div
        ref={tableRef}
        className="absolute left-[40vw] top-[18vh] w-[54vw] h-auto"
      >
        <div className="bg-[#14161B] border border-[rgba(244,246,250,0.08)] rounded-lg overflow-hidden">
          {/* Table header */}
          <div className="grid grid-cols-[1.5fr_1fr_1.5fr_1.5fr] gap-4 px-6 py-4 bg-[rgba(244,246,250,0.03)] border-b border-[rgba(244,246,250,0.08)]">
            <span className="font-mono text-xs uppercase tracking-[0.08em] text-[#A6ACB8]">Channel / Seller</span>
            <span className="font-mono text-xs uppercase tracking-[0.08em] text-[#A6ACB8]">Price (EGP)</span>
            <span className="font-mono text-xs uppercase tracking-[0.08em] text-[#A6ACB8]">Product Type</span>
            <span className="font-mono text-xs uppercase tracking-[0.08em] text-[#A6ACB8]">Buyer Profile</span>
          </div>

          {/* Table rows */}
          {pricingData.map((row, index) => (
            <div
              key={index}
              className={`table-row grid grid-cols-[1.5fr_1fr_1.5fr_1.5fr] gap-4 px-6 py-4 ${
                index % 2 === 1 ? 'bg-[rgba(244,246,250,0.02)]' : ''
              } ${row.highlight ? 'bg-[rgba(184,255,44,0.05)]' : ''} ${
                index < pricingData.length - 1 ? 'border-b border-[rgba(244,246,250,0.05)]' : ''
              }`}
            >
              <span className={`text-sm ${row.highlight ? 'text-[#B8FF2C] font-medium' : 'text-[#F4F6FA]'}`}>
                {row.channel}
              </span>
              <span className="text-sm text-[#F4F6FA] font-mono">{row.price}</span>
              <span className="text-sm text-[#A6ACB8]">{row.type}</span>
              <span className="text-sm text-[#A6ACB8]">{row.profile}</span>
            </div>
          ))}
        </div>

        {/* Key insight box */}
        <div className="mt-6 p-4 bg-[#14161B] border border-[rgba(184,255,44,0.2)] rounded-lg">
          <div className="flex items-start gap-3">
            <div className="w-1.5 h-1.5 rounded-full bg-[#B8FF2C] mt-2 flex-shrink-0" />
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.08em] text-[#B8FF2C]">Key Strategic Insight</span>
              <p className="text-sm text-[#A6ACB8] mt-2 leading-relaxed">
                You are not entering an empty market. Two established retailers are already selling at 80,000–85,000 EGP. 
                This validates your price ceiling with real market data. Your competitive advantage is NOT price — it is 
                product legitimacy: formal receipt, VAT e-invoice, written warranty, and after-sales support.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <button
        ref={ctaRef}
        className="absolute left-[6vw] top-[60vh] flex items-center gap-2 text-[#B8FF2C] font-medium text-sm hover:underline"
      >
        View demand validation protocol
        <ArrowRight className="w-4 h-4" />
      </button>
    </section>
  );
};

export default MarketPricingSection;
