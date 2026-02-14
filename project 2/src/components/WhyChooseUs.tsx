import { Users, Award, HeadphonesIcon } from 'lucide-react';

export default function WhyChooseUs() {
  const features = [
    {
      icon: Users,
      title: 'Experienced Technicians',
      description:
        'Our certified professionals have over 15 years of industry experience.',
    },
    {
      icon: Award,
      title: 'High-Quality Equipment',
      description:
        'We use only premium, industry-leading security camera systems.',
    },
    {
      icon: HeadphonesIcon,
      title: '24/7 Reliable Support',
      description:
        'Round-the-clock customer support and maintenance services.',
    },
  ];

  return (
    <section
      id="about-us"
      className="relative py-24 bg-gradient-to-b from-[#0a0a0a] to-[#0f0f0f]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-[#D4AF37] to-[#C9A227] bg-clip-text text-transparent">
            Why Choose Us
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#D4AF37] to-[#C9A227] mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-[#1a1a1a] to-[#0f0f0f] backdrop-blur-xl border border-[#D4AF37]/20 rounded-2xl p-8 hover:border-[#D4AF37]/50 transition-all duration-300 hover:shadow-2xl hover:shadow-[#D4AF37]/30 hover:-translate-y-2"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative text-center">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#D4AF37]/20 to-[#C9A227]/20 flex items-center justify-center border border-[#D4AF37]/30 group-hover:scale-110 group-hover:border-[#D4AF37]/60 group-hover:shadow-lg group-hover:shadow-[#D4AF37]/40 transition-all duration-300">
                  <feature.icon className="w-10 h-10 text-[#D4AF37]" strokeWidth={1.5} />
                </div>

                <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-[#D4AF37] transition-colors duration-300">
                  {feature.title}
                </h3>

                <p className="text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
