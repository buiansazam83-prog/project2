import { Phone, Mail, MapPin, Send } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      value: '+44 20 1234 5678',
      link: 'tel:+442012345678',
    },
    {
      icon: Mail,
      title: 'Email',
      value: 'info@exawicom.com',
      link: 'mailto:info@exawicom.com',
    },
    {
      icon: MapPin,
      title: 'Address',
      value: 'London, United Kingdom',
      link: '#',
    },
  ];

  return (
    <section
      id="contact"
      className="relative py-24 bg-gradient-to-b from-[#0a0a0a] to-[#0f0f0f]"
    >
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-[#D4AF37] to-[#C9A227] bg-clip-text text-transparent">
            Contact Us
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#D4AF37] to-[#C9A227] mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="bg-gradient-to-br from-[#1a1a1a] to-[#0f0f0f] backdrop-blur-xl border border-[#D4AF37]/20 rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-6 text-white">
              Send us a message
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-black/50 border border-[#D4AF37]/30 rounded-lg focus:outline-none focus:border-[#D4AF37] transition-colors text-white placeholder-gray-500"
                  placeholder="John Doe"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-black/50 border border-[#D4AF37]/30 rounded-lg focus:outline-none focus:border-[#D4AF37] transition-colors text-white placeholder-gray-500"
                  placeholder="+44 20 1234 5678"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  rows={5}
                  className="w-full px-4 py-3 bg-black/50 border border-[#D4AF37]/30 rounded-lg focus:outline-none focus:border-[#D4AF37] transition-colors text-white placeholder-gray-500 resize-none"
                  placeholder="Tell us about your security needs..."
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full px-8 py-4 bg-gradient-to-r from-[#D4AF37] to-[#C9A227] text-black font-semibold rounded-lg hover:shadow-2xl hover:shadow-[#D4AF37]/50 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2"
              >
                Send Message
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>

          <div className="space-y-6">
            <div className="bg-gradient-to-br from-[#1a1a1a] to-[#0f0f0f] backdrop-blur-xl border border-[#D4AF37]/20 rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6 text-white">
                Get in Touch
              </h3>
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <a
                    key={index}
                    href={info.link}
                    className="group flex items-start gap-4 p-4 rounded-lg hover:bg-[#D4AF37]/5 transition-colors duration-300"
                  >
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#D4AF37]/20 to-[#C9A227]/20 flex items-center justify-center border border-[#D4AF37]/30 group-hover:border-[#D4AF37]/60 group-hover:scale-110 transition-all duration-300">
                      <info.icon className="w-6 h-6 text-[#D4AF37]" strokeWidth={1.5} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-300 mb-1">
                        {info.title}
                      </h4>
                      <p className="text-white group-hover:text-[#D4AF37] transition-colors">
                        {info.value}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-[#1a1a1a] to-[#0f0f0f] backdrop-blur-xl border border-[#D4AF37]/20 rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-4 text-white">
                Business Hours
              </h3>
              <div className="space-y-3 text-gray-300">
                <div className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span className="text-[#D4AF37]">9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span className="text-[#D4AF37]">10:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span className="text-gray-500">Closed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
