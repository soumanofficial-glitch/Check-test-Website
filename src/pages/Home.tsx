import { motion } from "motion/react";
import { ArrowRight, Droplets, Sun, CloudRain, Shield, Award, Users, MapPin, Phone, MessageSquare, Mail, Leaf } from "lucide-react";
import { Link } from "react-router-dom";

const fadeIn = {
  initial: { opacity: 0, y: 25 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" }
};

const staggerContainer = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true },
  transition: { staggerChildren: 0.1 }
};

export default function Home() {
  const customPhone = "+91 90518 78901";
  const customWhatsApp = "+91 90518 78901";
  const customEmail = "contact@greenviewagrotech.com";

  return (
    <div className="overflow-hidden bg-[#fafbfa]">
      {/* 🔷 HERO SECTION */}
      <section className="relative h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <motion.img
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 10, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=2000"
            alt="Drip Irrigation Sustainable Agriculture"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-transparent z-0" />
        </div>

        {/* Floating background blur effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-emerald-500/10 blur-3xl rounded-full" />
          <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-green-600/10 blur-3xl rounded-full" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl text-white"
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-5 py-2 rounded-full text-xs sm:text-sm font-bold uppercase tracking-widest mb-6"
            >
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
              </span>
              Modern Farming Solutions
            </motion.div>
            
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold leading-[1.1] mb-6 tracking-tight drop-shadow-sm">
              Growing Better Farms, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-emerald-300 to-green-300">
                One Field at a Time.
              </span>
            </h1>
            
            <p className="text-lg sm:text-xl text-gray-200 mb-8 max-w-2xl leading-relaxed font-medium drop-shadow-sm">
              We bring the right technology to your farmland — from drip irrigation and polyhouses to solar pumps — so you grow more, spend less, and worry less.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="/services"
                  className="w-full sm:w-auto bg-green-600 hover:bg-green-500 text-white px-8 py-4 sm:px-10 sm:py-5 rounded-full font-bold text-base sm:text-lg flex items-center justify-center gap-2 transition-all shadow-xl shadow-green-600/30"
                >
                  Explore Our Services <ArrowRight className="w-5 h-5" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="/contact"
                  className="w-full sm:w-auto bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white px-8 py-4 sm:px-10 sm:py-5 rounded-full font-bold text-base sm:text-lg flex items-center justify-center transition-all"
                >
                  Talk to Us
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scrolldown hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-1">
          <span className="text-[10px] text-white/50 uppercase tracking-[0.2em] font-bold">Scroll Details</span>
          <motion.div 
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-1"
          >
            <div className="w-1 h-2 bg-green-400 rounded-full" />
          </motion.div>
        </div>
      </section>

      {/* 🔷 WHO WE ARE (Short Intro Strip) */}
      <section className="relative py-16 bg-white border-b border-gray-150 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-3xl p-8 sm:p-12 border border-green-100 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-green-100/50 rounded-bl-full pointer-events-none" />
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center">
              <div className="shrink-0 bg-green-600 p-4 rounded-2xl text-white shadow-lg">
                <Leaf className="w-10 h-10" />
              </div>
              <div className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-950 tracking-tight">Who We Are</h2>
                <p className="text-gray-700 text-base sm:text-lg leading-relaxed max-w-5xl">
                  At <strong>Green View Agro Tech</strong>, we're not just equipment suppliers. We sit with farmers, understand their land, and then put together the right solution — whether that's a drip line on half an acre or a full polyhouse setup for protected cultivation. Based in West Bengal, we've been working on the ground with farmers and private clients across the region, and we take every project personally.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 🔷 WHAT WE DO (3 Service Tiles) */}
      <section className="py-24 bg-[#fafbfa]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-green-600 font-bold uppercase tracking-widest text-xs bg-green-50 px-4 py-1.5 rounded-full inline-block mb-4">Our Core Expertise</span>
            <h2 className="text-3xl sm:text-5xl font-black text-gray-900 tracking-tight leading-tight">What We Do</h2>
            <p className="text-lg text-gray-600 mt-4 font-medium">Providing robust, field-tested components and end-to-end setups.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* Tile 1 — Irrigation */}
            <motion.div 
              variants={fadeIn}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="bg-white rounded-3xl border border-gray-150 p-8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full"
            >
              <div className="bg-blue-50 text-blue-600 p-4 rounded-2xl w-fit mb-6">
                <Droplets className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-gray-950 mb-4">Irrigation Systems</h3>
              <p className="text-gray-600 leading-relaxed mb-6 flex-grow">
                Drip, sprinkler, mini & micro, pop-up, foggers — we supply, design, and install. We work with trusted brands like <strong>Premier Irrigation Adritec</strong>, <strong>Jain Irrigation</strong>, and <strong>Netafim</strong>.
              </p>
              <Link 
                to="/services?tab=irrigation" 
                className="text-green-600 font-bold flex items-center gap-2 hover:gap-3 transition-all mt-auto"
              >
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            {/* Tile 2 — Polyhouse */}
            <motion.div 
              variants={fadeIn}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="bg-white rounded-3xl border border-gray-150 p-8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full"
            >
              <div className="bg-emerald-50 text-emerald-600 p-4 rounded-2xl w-fit mb-6">
                <Sun className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-gray-950 mb-4">Polyhouse Construction</h3>
              <p className="text-gray-600 leading-relaxed mb-6 flex-grow">
                We build polyhouses from the ground up — structure, cladding, ventilation, irrigation inside. Both private agricultural projects and government-linked work across West Bengal and neighbouring states.
              </p>
              <Link 
                to="/services?tab=polyhouse" 
                className="text-green-600 font-bold flex items-center gap-2 hover:gap-3 transition-all mt-auto"
              >
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            {/* Tile 3 — Solar Pumping */}
            <motion.div 
              variants={fadeIn}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="bg-white rounded-3xl border border-gray-150 p-8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full"
            >
              <div className="bg-amber-50 text-amber-600 p-4 rounded-2xl w-fit mb-6">
                <CloudRain className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-gray-950 mb-4">Solar Pumping Systems</h3>
              <p className="text-gray-600 leading-relaxed mb-6 flex-grow">
                Surface or submersible, subsidy or private — we install solar pump systems that work reliably, harvest optimum sunlight, and cut your electricity costs from day one.
              </p>
              <Link 
                to="/services?tab=solar" 
                className="text-green-600 font-bold flex items-center gap-2 hover:gap-3 transition-all mt-auto"
              >
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>

          <div className="text-center mt-12">
            <Link 
              to="/services" 
              className="inline-flex items-center gap-2 bg-gray-900 border border-transparent hover:bg-black text-white font-bold py-4 px-10 rounded-full transition-all duration-200"
            >
              See All Services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 🔷 WHY FARMERS TRUST US */}
      <section className="py-24 bg-white border-y border-gray-150 relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-green-500/[0.02] rounded-l-full pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <span className="text-green-600 font-bold uppercase tracking-widest text-xs bg-green-50 px-4 py-1.5 rounded-full inline-block">Real Accountability</span>
              <h2 className="text-3xl sm:text-5xl font-black text-gray-900 tracking-tight leading-tight">
                Why Farmers Trust Us
              </h2>
              <p className="text-lg text-gray-600 font-medium">
                We believe in providing honest advice, reliable machinery, and continuous local maintenance.
              </p>

              <div className="space-y-4 pt-4">
                {[
                  "We don't just sell — we install and stand behind our work.",
                  "Authorized dealer of Premier Irrigation Adritec Pvt. Ltd. & Jain Irrigation Systems Ltd.",
                  "Government subsidy support (PDMC and other schemes).",
                  "Experienced installation team — not outsourced labor, our own people.",
                  "We work across West Bengal and neighbouring states."
                ].map((reason, idx) => (
                  <div key={idx} className="flex gap-4 items-start">
                    <div className="bg-green-100 p-1 rounded-full text-green-600 shrink-0 mt-1">
                      <Shield className="w-5 h-5" />
                    </div>
                    <span className="text-gray-700 font-semibold">{reason}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-green-100 rounded-2xl z-0" />
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-emerald-50 rounded-2xl z-0" />
              <img 
                src="https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=1200" 
                alt="Agricultural fields and irrigation setup" 
                className="relative z-10 w-full h-[450px] object-cover rounded-3xl shadow-xl border border-gray-150"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-6 right-6 bg-white py-4 px-6 rounded-2xl shadow-xl z-20 border border-gray-150 flex items-center gap-3">
                <div className="bg-green-100 p-2.5 rounded-xl text-green-600">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-extrabold text-gray-950 text-lg leading-tight">100% On-Ground</h4>
                  <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">No Outsourced Labor</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 🔷 BRANDS WE WORK WITH (Logo Strip) */}
      <section className="py-16 bg-[#fafbfa] border-b border-gray-150">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs uppercase tracking-[0.2em] font-bold text-gray-400 mb-8">Brands We Work With</p>
          <div className="flex flex-wrap items-center justify-around gap-8 sm:gap-12 opacity-85">
            {[
              { name: "Premier Irrigation Adritec", title: "Authorized Dealer" },
              { name: "Jain Irrigation Systems", title: "Authorized Dealer" },
              { name: "Netafim", title: "Premium Sourcing" }
            ].map((brand) => (
              <div key={brand.name} className="flex flex-col items-center bg-white border border-gray-150 py-4 px-8 rounded-2xl shadow-sm text-center min-w-[200px]">
                <span className="text-lg font-extrabold text-gray-900 leading-none">{brand.name}</span>
                <span className="text-[10px] font-bold text-green-600 uppercase tracking-widest mt-1.5">{brand.title}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 🔷 QUICK CONTACT STRIP */}
      <section className="py-16 bg-gradient-to-r from-green-900 to-emerald-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-15 mix-blend-overlay">
          <img 
            src="https://images.unsplash.com/photo-1591857177580-dc82b9ac4e1e?auto=format&fit=crop&q=80&w=1000" 
            alt="Field background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-10">
            <div className="space-y-4 max-w-xl text-center lg:text-left">
              <h2 className="text-2xl sm:text-3.5xl font-extrabold tracking-tight">Have a project in mind? Let's talk.</h2>
              <p className="text-green-100 text-sm sm:text-base">
                Whether you have simple questions about subsidy eligibility or want a comprehensive polyhouse estimate, we are standing by to help.
              </p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6 w-full lg:w-auto">
              {/* Call */}
              <a 
                href={`tel:${customPhone.replace(/\s+/g, '')}`}
                className="flex items-center gap-3 bg-white text-green-950 font-bold px-6 py-4 rounded-2xl hover:bg-green-50 transition-colors shadow-lg shadow-black/10 text-sm sm:text-base shrink-0"
              >
                <div className="bg-green-100 p-1.5 rounded-xl text-green-600">
                  <Phone className="w-4 h-4" />
                </div>
                <span>Call: {customPhone}</span>
              </a>

              {/* WhatsApp */}
              <a 
                href={`https://wa.me/${customWhatsApp.replace(/[+\s]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-[#25D366] text-white font-bold px-6 py-4 rounded-2xl hover:bg-[#20ba5a] transition-colors shadow-lg shadow-black/10 text-sm sm:text-base shrink-0"
              >
                <MessageSquare className="w-5 h-5 fill-current" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
