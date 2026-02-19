import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Send, MapPin, Mail, Building2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface ContactSectionProps {
  className?: string;
}

const ContactSection = ({ className = '' }: ContactSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    message: '',
  });

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Flowing section - simple fade in animations
      gsap.fromTo(
        contentRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'top 55%',
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        formRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            end: 'top 45%',
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        footerRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 90%',
            end: 'top 70%',
            scrub: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    alert('Thank you for your inquiry. We will be in touch shortly.');
  };

  return (
    <section
      ref={sectionRef}
      className={`relative bg-[#0B0C10] min-h-screen ${className}`}
    >
      {/* Top divider */}
      <div className="absolute top-0 left-0 right-0 hairline" />

      <div className="pt-[10vh] pb-[8vh] px-[6vw]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left column - Content */}
          <div ref={contentRef}>
            <h2 className="text-[clamp(32px,3.6vw,56px)] font-semibold text-[#F4F6FA] mb-6">
              Start with the first three questions.
            </h2>
            <p className="text-[clamp(14px,1.1vw,16px)] text-[#A6ACB8] leading-relaxed mb-8">
              Call three customs brokers. Ask about ACI compliance, HS code classification, 
              and DMT strategy. The one who answers fluently is your strongest insurance.
            </p>

            {/* Contact info */}
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <Building2 className="w-5 h-5 text-[#B8FF2C]" />
                <span className="text-[#F4F6FA]">Cairovan Advisory Group</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-[#B8FF2C]" />
                <span className="text-[#A6ACB8]">Trade & Logistics Practice — Cairo, Egypt</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#B8FF2C]" />
                <a href="mailto:strategy@cairovan.group" className="text-[#A6ACB8] hover:text-[#B8FF2C] transition-colors">
                  strategy@cairovan.group
                </a>
              </div>
            </div>

            {/* Image */}
            <div className="w-full h-[240px] rounded-lg overflow-hidden">
              <img
                src="/contact_office_phone.jpg"
                alt="Contact"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right column - Form */}
          <div ref={formRef}>
            <div className="p-8 bg-[#14161B] border border-[rgba(244,246,250,0.08)] rounded-lg">
              <h3 className="text-xl font-semibold text-[#F4F6FA] mb-6">
                Request a Consultation
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm text-[#A6ACB8] mb-2">Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-[#0B0C10] border border-[rgba(244,246,250,0.1)] rounded-lg text-[#F4F6FA] placeholder-[#A6ACB8] focus:outline-none focus:border-[#B8FF2C] transition-colors"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-[#A6ACB8] mb-2">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-[#0B0C10] border border-[rgba(244,246,250,0.1)] rounded-lg text-[#F4F6FA] placeholder-[#A6ACB8] focus:outline-none focus:border-[#B8FF2C] transition-colors"
                    placeholder="your@email.com"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-[#A6ACB8] mb-2">Organization</label>
                  <input
                    type="text"
                    value={formData.organization}
                    onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                    className="w-full px-4 py-3 bg-[#0B0C10] border border-[rgba(244,246,250,0.1)] rounded-lg text-[#F4F6FA] placeholder-[#A6ACB8] focus:outline-none focus:border-[#B8FF2C] transition-colors"
                    placeholder="Company or organization"
                  />
                </div>
                <div>
                  <label className="block text-sm text-[#A6ACB8] mb-2">Message</label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-3 bg-[#0B0C10] border border-[rgba(244,246,250,0.1)] rounded-lg text-[#F4F6FA] placeholder-[#A6ACB8] focus:outline-none focus:border-[#B8FF2C] transition-colors resize-none"
                    placeholder="Tell us about your import project..."
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-[#B8FF2C] text-[#0B0C10] font-medium rounded-lg hover:bg-[#a8ef1c] transition-colors"
                >
                  <Send className="w-4 h-4" />
                  Request a Consultation
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer
        ref={footerRef}
        className="border-t border-[rgba(244,246,250,0.08)] py-8 px-[6vw]"
      >
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="font-mono text-xs text-[#A6ACB8]">
            © 2026 Cairovan Advisory Group. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <span className="font-mono text-xs text-[#A6ACB8]">Trade & Logistics Practice</span>
            <span className="text-[rgba(244,246,250,0.2)]">|</span>
            <span className="font-mono text-xs text-[#A6ACB8]">Cairo, Egypt</span>
            <span className="text-[rgba(244,246,250,0.2)]">|</span>
            <span className="font-mono text-xs text-[#B8FF2C]">Classification: Restricted</span>
          </div>
        </div>
      </footer>
    </section>
  );
};

export default ContactSection;
