import { ArrowRight } from 'lucide-react';

export default function RecentProjects() {
  const projects = [
    {
      title: 'Office Surveillance',
      image:
        'https://images.pexels.com/photos/6003574/pexels-photo-6003574.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Complete security system for corporate office',
    },
    {
      title: 'Residential Setup',
      image:
        'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Smart home security with 24/7 monitoring',
    },
    {
      title: 'Store Security',
      image:
        'https://images.pexels.com/photos/1005638/pexels-photo-1005638.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Retail surveillance and loss prevention',
    },
  ];

  return (
    <section
      id="gallery"
      className="relative py-24 bg-gradient-to-b from-[#0f0f0f] to-[#0a0a0a]"
    >
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-[#D4AF37] to-[#C9A227] bg-clip-text text-transparent">
            Recent Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#D4AF37] to-[#C9A227] mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl cursor-pointer"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />

              <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#D4AF37]/50 rounded-2xl transition-colors duration-300" />

              <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-2xl font-bold mb-2 text-white group-hover:text-[#D4AF37] transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {project.description}
                </p>
              </div>

              <div className="absolute top-4 right-4 w-12 h-12 bg-[#D4AF37]/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ArrowRight className="w-6 h-6 text-[#D4AF37]" />
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button className="group px-8 py-4 border-2 border-[#D4AF37] text-[#D4AF37] font-semibold rounded-lg hover:bg-[#D4AF37] hover:text-black transition-all duration-300 hover:shadow-lg hover:shadow-[#D4AF37]/50 inline-flex items-center gap-2">
            View Gallery
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
