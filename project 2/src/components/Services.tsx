import { Camera, Home, Building2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

export default function Services() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const services = [
    {
      icon: Camera,
      title: 'CCTV Installation',
      description:
        'Expert setup of CCTV cameras for home and business security.',
      delay: '0ms',
    },
    {
      icon: Home,
      title: 'Home Security Systems',
      description:
        'Complete alarm and surveillance systems to protect your home.',
      delay: '150ms',
    },
    {
      icon: Building2,
      title: 'Business Surveillance',
      description:
        'Advanced surveillance solutions tailored for businesses of all sizes.',
      delay: '300ms',
    },
  ];

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative py-24 overflow-hidden bg-gradient-to-b from-[#0a0a0a] via-[#0f0f0f] to-[#0a0a0a]"
    >
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-2 h-2 bg-[#D4AF37] rounded-full animate-pulse" />
        <div className="absolute top-40 right-20 w-1 h-1 bg-[#C9A227] rounded-full animate-pulse" />
        <div className="absolute bottom-32 left-1/4 w-1.5 h-1.5 bg-[#D4AF37] rounded-full animate-pulse" />
        <div className="absolute bottom-20 right-1/3 w-2 h-2 bg-[#C9A227] rounded-full animate-pulse" />
      </div>

      <div className="absolute top-1/3 left-0 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-[#C9A227]/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-[#D4AF37] to-[#C9A227] bg-clip-text text-transparent">
            Our Services
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#D4AF37] to-[#C9A227] mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`service-card group relative bg-gradient-to-br from-[#1a1a1a] to-[#0f0f0f] backdrop-blur-xl border border-[#D4AF37]/20 rounded-2xl p-8 hover:border-[#D4AF37]/50 transition-all duration-500 hover:shadow-2xl hover:shadow-[#D4AF37]/20 hover:-translate-y-2 ${
                isVisible ? 'slide-in-right' : 'opacity-0 translate-x-20'
              }`}
              style={{
                animationDelay: isVisible ? service.delay : '0ms',
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative">
                <div className="w-20 h-20 mb-6 rounded-full bg-gradient-to-br from-[#D4AF37]/20 to-[#C9A227]/20 flex items-center justify-center border border-[#D4AF37]/30 group-hover:scale-110 group-hover:border-[#D4AF37]/60 transition-all duration-300">
                  <service.icon className="w-10 h-10 text-[#D4AF37]" strokeWidth={1.5} />
                </div>

                <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-[#D4AF37] transition-colors duration-300">
                  {service.title}
                </h3>

                <p className="text-gray-400 leading-relaxed mb-6">
                  {service.description}
                </p>

                <button className="inline-flex items-center gap-2 text-[#D4AF37] font-semibold group-hover:gap-3 transition-all duration-300">
                  Learn More
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
