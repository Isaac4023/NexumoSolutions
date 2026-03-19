import { motion } from "motion/react";
import { 
  Code2, 
  Cpu, 
  ShieldCheck, 
  Cloud, 
  Users, 
  Mail, 
  Phone, 
  ChevronRight, 
  Menu, 
  X,
  ArrowRight,
  CheckCircle2
} from "lucide-react";
import { useState } from "react";

const LOGO_URL = "./images/logo.png";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const services = [
    {
      title: "Enterprise Software Development",
      description: "Custom large-scale software solutions tailored to your business needs.",
      icon: <Code2 className="w-8 h-8 text-nexumo-green" />,
    },
    {
      title: "Digital Transformation",
      description: "Modernizing your business processes with cutting-edge digital tools.",
      icon: <Cpu className="w-8 h-8 text-nexumo-green" />,
    },
    {
      title: "Cloud Infrastructure",
      description: "Robust and scalable cloud solutions for your growing enterprise.",
      icon: <Cloud className="w-8 h-8 text-nexumo-green" />,
    },
    {
      title: "Cybersecurity",
      description: "Protecting your digital assets with advanced security protocols.",
      icon: <ShieldCheck className="w-8 h-8 text-nexumo-green" />,
    },
  ];

  const team = [
    "Angel Isai Camarena Carreón",
    "Andrea Reyes García",
    "Jesús Noriega Valenzuela",
    "Manuel Isaac Delgado López"
  ];

  return (
    <div className="min-h-screen font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3">
              <img 
                src={LOGO_URL} 
                alt="Nexumo Solutions Logo" 
                className="h-12 w-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              <a href="#about" className="text-sm font-medium hover:text-nexumo-green transition-colors">About</a>
              <a href="#services" className="text-sm font-medium hover:text-nexumo-green transition-colors">Services</a>
              <a href="#team" className="text-sm font-medium hover:text-nexumo-green transition-colors">Team</a>
              <a href="#contact" className="bg-nexumo-blue text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-opacity-90 transition-all">
                Contact Us
              </a>
            </div>

            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-white border-b border-gray-100 px-4 py-6 flex flex-col gap-4"
          >
            <a href="#about" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium">About</a>
            <a href="#services" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium">Services</a>
            <a href="#team" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium">Team</a>
            <a href="#contact" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium text-nexumo-green">Contact Us</a>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-4">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-nexumo-green/10 text-nexumo-green text-xs font-bold uppercase tracking-wider mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-nexumo-green opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-nexumo-green"></span>
              </span>
              Innovating for SMEs
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold leading-[1.1] mb-6">
              Digital Transformation <br />
              <span className="text-nexumo-green">Simplified.</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-lg">
              Nexumo Solutions provides enterprise-level technology consulting and software development tailored specifically for small and medium-sized enterprises.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#contact" className="bg-nexumo-blue text-white px-8 py-4 rounded-full font-semibold flex items-center gap-2 hover:gap-4 transition-all group">
                Start Your Project <ArrowRight className="w-5 h-5" />
              </a>
              <a href="#services" className="border border-nexumo-blue text-nexumo-blue px-8 py-4 rounded-full font-semibold hover:bg-nexumo-blue hover:text-white transition-all">
                Our Services
              </a>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square bg-gradient-to-br from-nexumo-blue to-nexumo-teal rounded-3xl overflow-hidden shadow-2xl relative group">
              <img 
                src="https://picsum.photos/seed/tech/800/800" 
                alt="Technology" 
                className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white/10 backdrop-blur-xl p-8 rounded-2xl border border-white/20 text-white text-center">
                  <div className="text-4xl font-bold mb-2">100%</div>
                  <div className="text-sm uppercase tracking-widest opacity-80">Digital Excellence</div>
                </div>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-nexumo-green rounded-2xl -z-10 animate-pulse"></div>
            <div className="absolute -top-6 -right-6 w-24 h-24 border-4 border-nexumo-teal rounded-full -z-10"></div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-3xl font-bold mb-6">Empowering SMEs through Technology</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Nexumo Solutions was founded to bridge the gap in the Mexican software development sector. While major technology providers focus on large corporations, we see an opportunity to position ourselves strategically by offering flexible pricing structures and personalized services tailored to small and medium-sized enterprises (SMEs).
              </p>
              <div className="space-y-4">
                {[
                  "Personalized enterprise-level technology consulting",
                  "Agile methodologies for rapid delivery",
                  "Flexible pricing models for growing businesses",
                  "Robust cloud and cybersecurity infrastructure"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="text-nexumo-green w-5 h-5" />
                    <span className="font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="bg-nexumo-blue p-12 rounded-[2rem] text-white relative overflow-hidden">
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold mb-4 italic text-nexumo-green">"Our Mission"</h3>
                  <p className="text-xl leading-relaxed opacity-90">
                    To democratize access to high-end digital transformation services, ensuring that SMEs have the tools they need to compete in a global market.
                  </p>
                </div>
                <div className="absolute top-0 right-0 w-64 h-64 bg-nexumo-green/10 rounded-full -mr-32 -mt-32"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Expertise</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We offer a comprehensive suite of services designed to accelerate your digital journey.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="p-8 rounded-2xl border border-gray-100 hover:border-nexumo-green/30 hover:shadow-xl transition-all group"
              >
                <div className="mb-6 p-4 bg-gray-50 rounded-xl group-hover:bg-nexumo-green/10 transition-colors inline-block">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-24 bg-nexumo-blue text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col lg:flex-row justify-between items-end mb-16 gap-8">
            <div>
              <h2 className="text-4xl font-bold mb-4">The Minds Behind <br /> <span className="text-nexumo-green">Nexumo</span></h2>
              <p className="text-white/60 max-w-md">
                Our team of dedicated professionals is committed to delivering excellence in every project.
              </p>
            </div>
            <div className="flex gap-4">
              <div className="px-6 py-3 bg-white/5 rounded-full border border-white/10 text-sm">
                Innovation Driven
              </div>
              <div className="px-6 py-3 bg-white/5 rounded-full border border-white/10 text-sm">
                Agile Focused
              </div>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((name, i) => (
              <div key={i} className="group relative overflow-hidden rounded-2xl aspect-[3/4] bg-white/5 border border-white/10 p-8 flex flex-col justify-end">
                <div className="absolute top-8 right-8 text-nexumo-green opacity-20 group-hover:opacity-100 transition-opacity">
                  <Users className="w-12 h-12" />
                </div>
                <div className="relative z-10">
                  <div className="text-nexumo-green text-xs font-bold uppercase tracking-widest mb-2">Founder / Partner</div>
                  <h3 className="text-xl font-bold">{name}</h3>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-nexumo-blue via-transparent to-transparent opacity-60"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-gray-100">
            <div className="grid lg:grid-cols-2">
              <div className="p-12 lg:p-20 bg-nexumo-blue text-white">
                <h2 className="text-4xl font-bold mb-8">Let's build something <br /> <span className="text-nexumo-green">extraordinary.</span></h2>
                <p className="text-white/70 mb-12">
                  Ready to start your digital transformation? Get in touch with us today for a personalized consultation.
                </p>
                <div className="space-y-8">
                  <div className="flex items-center gap-6 group">
                    <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-nexumo-green group-hover:text-nexumo-blue transition-all">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-widest opacity-50 mb-1">Email Us</div>
                      <a href="mailto:st4034@utr.edu.mx" className="text-xl font-medium hover:text-nexumo-green transition-colors">st4034@utr.edu.mx</a>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 group">
                    <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:bg-nexumo-green group-hover:text-nexumo-blue transition-all">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-widest opacity-50 mb-1">Call Us</div>
                      <a href="tel:4496064209" className="text-xl font-medium hover:text-nexumo-green transition-colors">449-606-4209</a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-12 lg:p-20">
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-gray-700">Full Name</label>
                      <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-nexumo-green focus:ring-2 focus:ring-nexumo-green/20 outline-none transition-all" placeholder="John Doe" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-gray-700">Email Address</label>
                      <input type="email" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-nexumo-green focus:ring-2 focus:ring-nexumo-green/20 outline-none transition-all" placeholder="john@example.com" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Subject</label>
                    <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-nexumo-green focus:ring-2 focus:ring-nexumo-green/20 outline-none transition-all appearance-none bg-white">
                      <option>Software Development</option>
                      <option>Digital Transformation</option>
                      <option>IT Consulting</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">Message</label>
                    <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-nexumo-green focus:ring-2 focus:ring-nexumo-green/20 outline-none transition-all resize-none" placeholder="Tell us about your project..."></textarea>
                  </div>
                  <button className="w-full bg-nexumo-blue text-white py-4 rounded-xl font-bold hover:bg-opacity-90 transition-all shadow-lg shadow-nexumo-blue/20">
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <img 
              src={LOGO_URL} 
              alt="Nexumo Solutions Logo" 
              className="h-8 w-auto"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex gap-8 text-sm text-gray-500">
            <a href="#" className="hover:text-nexumo-green transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-nexumo-green transition-colors">Terms of Service</a>
          </div>
          <div className="text-sm text-gray-400">
            © {new Date().getFullYear()} Nexumo Solutions. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
