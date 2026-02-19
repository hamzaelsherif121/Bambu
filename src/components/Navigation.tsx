import { useEffect, useState } from 'react';

const Navigation = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsVisible(scrollY > window.innerHeight * 0.5);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  const navItems = [
    { id: 'overview', label: 'Overview' },
    { id: 'market', label: 'Market' },
    { id: 'compliance', label: 'Compliance' },
    { id: 'model', label: 'Model' },
    { id: 'risks', label: 'Risks' },
    { id: 'decision', label: 'Decision' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[2000] transition-all duration-500 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full'
      }`}
    >
      <div className="bg-[#0B0C10]/90 backdrop-blur-md border-b border-[rgba(244,246,250,0.08)]">
        <div className="flex items-center justify-between px-[6vw] py-4">
          {/* Logo */}
          <div className="font-mono text-xs uppercase tracking-[0.08em] text-[#A6ACB8]">
            Cairovan Advisory
          </div>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`font-mono text-xs uppercase tracking-[0.08em] transition-colors ${
                  activeSection === item.id
                    ? 'text-[#B8FF2C]'
                    : 'text-[#A6ACB8] hover:text-[#F4F6FA]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
