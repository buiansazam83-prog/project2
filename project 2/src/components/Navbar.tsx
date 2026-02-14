import { Shield } from 'lucide-react';

interface NavbarProps {
  scrolled: boolean;
}

export default function Navbar({ scrolled }: NavbarProps) {
  const menuItems = ['Home', 'Services', 'About Us', 'Gallery', 'Contact'];

  const scrollToSection = (item: string) => {
    const sectionId = item.toLowerCase().replace(' ', '-');
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-black/70 backdrop-blur-lg shadow-lg shadow-black/50'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-3">
            <Shield className="w-10 h-10 text-[#D4AF37]" strokeWidth={1.5} />
            <div className="flex flex-col">
              <span className="text-xl font-bold bg-gradient-to-r from-[#D4AF37] to-[#C9A227] bg-clip-text text-transparent">
                exa wicom
              </span>
              <span className="text-xs text-gray-400 tracking-wider">LTD</span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {menuItems.map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="relative text-sm font-medium text-gray-300 hover:text-[#D4AF37] transition-colors duration-300 group"
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-[#D4AF37] to-[#C9A227] group-hover:w-full transition-all duration-300" />
              </button>
            ))}
          </div>

          <button className="hidden md:block px-6 py-2.5 bg-gradient-to-r from-[#D4AF37] to-[#C9A227] text-black font-semibold rounded-lg hover:shadow-lg hover:shadow-[#D4AF37]/50 transition-all duration-300 hover:scale-105">
            Get a Free Quote
          </button>

          <button className="md:hidden text-[#D4AF37]">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}
