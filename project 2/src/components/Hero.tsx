import { Shield, ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            'url(https://images.pexels.com/photos/8761470/pexels-photo-8761470.jpeg?auto=compress&cs=tinysrgb&w=1920)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/95 to-black/70" />
      </div>

      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-[#D4AF37]/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-[#C9A227]/20 rounded-full blur-3xl animate-pulse" />

      <svg
        className="absolute right-0 top-1/4 w-1/2 h-1/2 opacity-30"
        viewBox="0 0 500 500"
      >
        <path
          d="M 250 50 Q 400 150 350 300 T 250 450"
          fill="none"
          stroke="url(#goldGradient)"
          strokeWidth="3"
          className="animate-draw"
        />
        <defs>
          <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#C9A227" />
          </linearGradient>
        </defs>
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-3 px-4 py-2 bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-full backdrop-blur-sm">
              <Shield className="w-5 h-5 text-[#D4AF37]" />
              <span className="text-sm font-semibold text-[#D4AF37]">
                15+ Years Experience
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Secure{' '}
              <span className="bg-gradient-to-r from-[#D4AF37] to-[#C9A227] bg-clip-text text-transparent">
                Your Home
              </span>
              <br />& Business with{' '}
              <span className="bg-gradient-to-r from-[#D4AF37] to-[#C9A227] bg-clip-text text-transparent">
                Expert
              </span>
              <br />
              Camera Solutions
            </h1>

            <p className="text-xl text-gray-400 leading-relaxed">
              Professional security camera installation for advanced surveillance.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="group px-8 py-4 bg-gradient-to-r from-[#D4AF37] to-[#C9A227] text-black font-semibold rounded-lg hover:shadow-2xl hover:shadow-[#D4AF37]/50 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2">
                Get a Free Quote
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 border-2 border-[#D4AF37] text-[#D4AF37] font-semibold rounded-lg hover:bg-[#D4AF37]/10 hover:shadow-lg hover:shadow-[#D4AF37]/30 transition-all duration-300">
                Learn More
              </button>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="relative w-full h-[500px] rounded-2xl overflow-hidden shadow-2xl shadow-[#D4AF37]/20">
              <img
                src="https://images.pexels.com/photos/5864245/pexels-photo-5864245.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Technician installing security camera"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
