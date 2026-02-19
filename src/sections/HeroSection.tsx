import { useEffect, useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Download } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  className?: string;
}

const HeroSection = ({ className = '' }: HeroSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const hairlineRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const stampRef = useRef<HTMLDivElement>(null);

  // Load animation (auto-play on mount)
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.2 });

      // Hairline draw
      tl.fromTo(
        hairlineRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.6, ease: 'power2.out' },
        0
      );

      // Logo fade in
      tl.fromTo(
        logoRef.current,
        { y: -12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' },
        0.1
      );

      // Eyebrow
      tl.fromTo(
        eyebrowRef.current,
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' },
        0.2
      );

      // Headline words
      if (headlineRef.current) {
        const words = headlineRef.current.querySelectorAll('.word');
        tl.fromTo(
          words,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, stagger: 0.03, ease: 'power2.out' },
          0.3
        );
      }

      // Subheadline
      tl.fromTo(
        subheadlineRef.current,
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' },
        0.5
      );

      // Meta
      tl.fromTo(
        metaRef.current,
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out' },
        0.6
      );

      // CTAs
      tl.fromTo(
        ctaRef.current,
        { scale: 0.96, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.5, ease: 'power2.out' },
        0.7
      );

      // Stamp
      tl.fromTo(
        stampRef.current,
        { x: '8vw', opacity: 0 },
        { x: 0, opacity: 1, duration: 0.7, ease: 'power2.out' },
        0.4
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Scroll-driven exit animation
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset all elements when scrolling back to top
            gsap.set([hairlineRef.current, logoRef.current, eyebrowRef.current, 
              headlineRef.current, subheadlineRef.current, metaRef.current, 
              ctaRef.current, stampRef.current], { 
              opacity: 1, x: 0, y: 0, scale: 1 
            });
          }
        },
      });

      // EXIT phase (70% - 100%)
      scrollTl.fromTo(
        headlineRef.current,
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        [eyebrowRef.current, subheadlineRef.current, metaRef.current],
        { x: 0, opacity: 1 },
        { x: '-12vw', opacity: 0, ease: 'power2.in' },
        0.72
      );

      scrollTl.fromTo(
        stampRef.current,
        { x: 0, opacity: 1 },
        { x: '10vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        ctaRef.current,
        { y: 0, opacity: 1 },
        { y: '6vh', opacity: 0, ease: 'power2.in' },
        0.75
      );

      scrollTl.fromTo(
        hairlineRef.current,
        { opacity: 1 },
        { opacity: 0.3, ease: 'power2.in' },
        0.8
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const headlineWords = 'Bambu Lab A1 Combo — Egypt Market Entry & Import Execution Strategy'.split(' ');

  return (
    <section
      ref={sectionRef}
      id="overview"
      className={`section-pinned ${className}`}
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/hero_cargo_port.jpg"
          alt="Cargo port"
          className="w-full h-full object-cover"
        />
        <div 
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(circle at 50% 40%, rgba(11,12,16,0.35), rgba(11,12,16,0.85))'
          }}
        />
      </div>

      {/* Top hairline */}
      <div
        ref={hairlineRef}
        className="absolute top-[10vh] left-0 right-0 hairline origin-left"
      />

      {/* Logo */}
      <div
        ref={logoRef}
        className="absolute left-[6vw] top-[6vh]"
      >
        <span className="font-mono text-xs uppercase tracking-[0.08em] text-[#A6ACB8]">
          Cairovan Advisory
        </span>
      </div>

      {/* Eyebrow */}
      <div
        ref={eyebrowRef}
        className="absolute left-[6vw] top-[16vh]"
      >
        <span className="label-mono">
          Cairovan Advisory Group — Trade & Logistics Practice
        </span>
      </div>

      {/* Main Headline */}
      <h1
        ref={headlineRef}
        className="absolute left-[6vw] top-[22vh] w-[62vw] text-[clamp(36px,4.5vw,72px)] font-semibold text-[#F4F6FA] leading-[0.98]"
      >
        {headlineWords.map((word, i) => (
          <span key={i} className="word inline-block mr-[0.3em]">
            {word}
          </span>
        ))}
      </h1>

      {/* Subheadline */}
      <p
        ref={subheadlineRef}
        className="absolute left-[6vw] top-[52vh] w-[34vw] text-[clamp(14px,1.1vw,16px)] text-[#A6ACB8] leading-relaxed"
      >
        An execution-ready import and commercialisation plan built from live market data 
        and current Egyptian customs law. All financial projections verified as of February 2026.
      </p>

      {/* Meta block */}
      <div
        ref={metaRef}
        className="absolute left-[6vw] top-[68vh]"
      >
        <div className="font-mono text-xs text-[#A6ACB8] space-y-1">
          <div>Cairo, Egypt</div>
          <div>February 2026</div>
          <div className="text-[#B8FF2C]">Classification: Restricted</div>
        </div>
      </div>

      {/* CTA Row */}
      <div
        ref={ctaRef}
        className="absolute left-[6vw] top-[82vh] flex gap-4"
      >
        <button className="flex items-center gap-2 px-6 py-3 bg-[#B8FF2C] text-[#0B0C10] font-medium text-sm rounded hover:bg-[#a8ef1c] transition-colors">
          Review the Model
          <ArrowRight className="w-4 h-4" />
        </button>
        <button className="flex items-center gap-2 px-6 py-3 border border-[rgba(244,246,250,0.2)] text-[#F4F6FA] font-medium text-sm rounded hover:bg-[rgba(244,246,250,0.05)] transition-colors">
          <Download className="w-4 h-4" />
          Download PDF
        </button>
      </div>

      {/* Document Stamp Graphic */}
      <div
        ref={stampRef}
        className="absolute right-[6vw] top-[24vh] w-[34vw] h-[52vh]"
      >
        <div className="relative w-full h-full">
          {/* Paper layers */}
          <div className="absolute inset-0 bg-[#14161B] border border-[rgba(244,246,250,0.1)] rounded-sm transform rotate-1" />
          <div className="absolute inset-0 bg-[#0f1115] border border-[rgba(244,246,250,0.08)] rounded-sm transform -rotate-1 translate-x-2 translate-y-2" />
          
          {/* Content */}
          <div className="absolute inset-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="h-px bg-[rgba(244,246,250,0.1)]" />
              <div className="h-px bg-[rgba(244,246,250,0.06)]" />
              <div className="h-px bg-[rgba(244,246,250,0.04)]" />
            </div>
            
            {/* Watermark */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span 
                className="text-[clamp(48px,6vw,80px)] font-bold text-[rgba(244,246,250,0.03)] tracking-widest transform -rotate-12"
                style={{ fontFamily: 'Space Grotesk' }}
              >
                RESTRICTED
              </span>
            </div>

            {/* Stats */}
            <div className="space-y-4 mt-8">
              <div className="flex justify-between items-baseline">
                <span className="font-mono text-xs text-[#A6ACB8]">Target Price</span>
                <span className="text-2xl font-semibold text-[#B8FF2C]">80k+ EGP</span>
              </div>
              <div className="h-px bg-[rgba(244,246,250,0.08)]" />
              <div className="flex justify-between items-baseline">
                <span className="font-mono text-xs text-[#A6ACB8]">Landed Cost</span>
                <span className="text-xl font-semibold text-[#F4F6FA]">~36k EGP</span>
              </div>
              <div className="h-px bg-[rgba(244,246,250,0.08)]" />
              <div className="flex justify-between items-baseline">
                <span className="font-mono text-xs text-[#A6ACB8]">Net Margin</span>
                <span className="text-xl font-semibold text-[#F4F6FA]">40–45%</span>
              </div>
              <div className="h-px bg-[rgba(244,246,250,0.08)]" />
              <div className="flex justify-between items-baseline">
                <span className="font-mono text-xs text-[#A6ACB8]">Pilot Capital</span>
                <span className="text-xl font-semibold text-[#F4F6FA]">150k EGP</span>
              </div>
            </div>

            <div className="space-y-3 mt-auto">
              <div className="h-px bg-[rgba(244,246,250,0.04)]" />
              <div className="h-px bg-[rgba(244,246,250,0.06)]" />
              <div className="h-px bg-[rgba(244,246,250,0.1)]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
