/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform, useSpring, AnimatePresence } from "motion/react";
import { 
  Watch, 
  Cpu, 
  ShieldCheck, 
  ChevronRight, 
  Menu, 
  X, 
  Instagram, 
  Twitter, 
  Youtube,
  Clock,
  Zap,
  Layers
} from "lucide-react";
import { useRef, useState, useEffect } from "react";

const NAV_LINKS = [
  { name: "Collection", href: "#collection" },
  { name: "Engineering", href: "#engineering" },
  { name: "Process", href: "#process" },
  { name: "Contact", href: "#contact" },
];

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeVideo, setActiveVideo] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 1.2]);
  const opacity = useTransform(scrollYProgress, [0, 0.1, 0.2], [1, 1, 0]);
  
  // Smooth scroll progress
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div ref={containerRef} className="relative bg-[#0D0D0D] min-h-screen text-white font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 px-6 md:px-12 py-6 md:py-8 flex justify-between items-center transition-all duration-300 glass border-b border-white/5 md:bg-transparent md:border-none md:glass-none">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center gap-2"
        >
          <span className="text-xl md:text-2xl font-bold tracking-tighter uppercase mb-0">
            Muneeb <span className="text-brand">Watch</span>
          </span>
        </motion.div>

        <div className="hidden md:flex gap-12">
          {NAV_LINKS.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              className="text-[11px] uppercase tracking-[0.2em] opacity-60 font-medium hover:opacity-100 transition-opacity"
            >
              {link.name}
            </motion.a>
          ))}
        </div>

        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="w-11 h-11 flex items-center justify-center border border-white/10 rounded-sm md:hidden bg-white/5 active:scale-95 transition-transform"
          aria-label="Toggle Menu"
        >
          {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 bg-[#0D0D0D] flex flex-col items-start justify-center px-10 gap-10 md:hidden"
          >
            {NAV_LINKS.map((link, i) => (
              <motion.a 
                key={link.name}
                href={link.href}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => setIsMenuOpen(false)}
                className="text-4xl sm:text-5xl font-light tracking-tight hover:text-brand transition-colors italic font-serif"
              >
                {link.name}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative h-[90vh] md:h-screen flex items-end px-6 md:px-12 pb-16 md:pb-24 overflow-hidden">
        <motion.div 
          style={{ opacity }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-[#0D0D0D]/20 to-transparent z-10" />
          <video 
            autoPlay 
            muted 
            loop 
            playsInline
            className="w-full h-full object-cover opacity-40 brightness-75 scale-110"
          >
            <source src="/watch_video.mp4" type="video/mp4" />
            <source src="https://assets.mixkit.co/videos/preview/mixkit-mechanical-watch-gears-in-slow-motion-4556-large.mp4" type="video/mp4" />
          </video>
        </motion.div>

        <div className="relative z-20 w-full max-w-[1440px] mx-auto">
          <div className="grid grid-cols-12 gap-4 md:gap-8 items-end">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="col-span-12 lg:col-span-8"
            >
              <h1 className="text-5xl sm:text-7xl md:text-[8rem] lg:text-[10rem] font-light leading-[0.9] md:leading-[0.85] tracking-tight mb-8 md:mb-12">
                The <span className="italic font-serif">Art</span> of <br/>
                <span className="text-brand font-medium">Motion</span> Time.
              </h1>
              <p className="text-xs sm:text-sm text-white/40 max-w-xs md:max-w-sm leading-relaxed mb-10 md:mb-12">
                Premium 3D watch animations designed for high-end digital experiences. 
                Optimized for the next generation of mobile performance.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 items-start sm:items-center">
                 <button className="text-brand text-[10px] md:text-xs font-mono tracking-[0.3em] uppercase border-b border-brand pb-2 hover:opacity-70 transition-opacity min-h-[44px] flex items-center">
                    Explore Showcase
                 </button>
                 <div className="hidden sm:block w-12 h-[1px] bg-white/20"></div>
                 <span className="text-[9px] md:text-[10px] uppercase tracking-widest text-white/40 font-mono">MW-2026 MOBILE EDITION</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Animation Showcase Grid */}
      <section id="collection" className="py-20 md:py-32 px-6 md:px-12">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex justify-between items-end mb-12 md:mb-16 border-b border-white/10 pb-6 md:pb-8">
            <h2 className="text-2xl md:text-3xl font-light tracking-tight uppercase">Showcase // <span className="text-brand italic font-serif">Portfolio</span></h2>
            <span className="hidden sm:inline-block text-[9px] md:text-[10px] uppercase tracking-widest text-white/40">Discover Depth</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-6">
            {[
              { 
                tag: "01. Mechanical", 
                title: "Internal Motion", 
                img: "https://images.unsplash.com/photo-1547996160-81dfa63595dd?q=80&w=1000&auto=format&fit=crop",
                type: "secondary"
              },
              { 
                tag: "02. Material", 
                title: "Titanium Chassis", 
                img: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?q=80&w=1000&auto=format&fit=crop",
                type: "accent"
              },
              { 
                tag: "03. Macro", 
                title: "Chronograph", 
                img: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=1000&auto=format&fit=crop",
                type: "secondary"
              }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                style={{ scale: 1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`relative group overflow-hidden border rounded-sm aspect-[4/5] ${
                  item.type === "accent" ? "border-brand/30 bg-brand/[0.05]" : "border-white/10 bg-white/[0.03]"
                }`}
              >
                <img 
                  src={item.img} 
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-50 grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000"
                  referrerPolicy="no-referrer"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${
                  item.type === "accent" ? "from-brand/20" : "from-black/60"
                } to-transparent`} />
                
                <div className="absolute bottom-0 left-0 p-8 w-full z-10">
                  <div className="flex justify-between items-end">
                    <div>
                      <span className="text-[10px] uppercase tracking-widest text-brand block mb-2 font-mono">{item.tag}</span>
                      <h3 className="text-xl font-medium tracking-tight uppercase">{item.title}</h3>
                    </div>
                    <div className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-500 ${
                      item.type === "accent" ? "bg-brand border-brand shadow-[0_0_20px_rgba(197,160,89,0.3)]" : "border-white/20 group-hover:bg-white group-hover:border-white"
                    }`}>
                      <ChevronRight size={16} className={item.type === "accent" ? "text-black" : "text-white group-hover:text-black"} />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Scrolling Watch Animation Section */}
      <section className="relative h-[250vh] md:h-[200vh] bg-black overflow-hidden px-6 md:px-12">
        <div className="sticky top-0 h-screen flex items-center justify-center">
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-6 md:px-12 z-10">
            <motion.div 
               style={{ 
                 opacity: useTransform(smoothProgress, [0.35, 0.45, 0.55, 0.65], [0, 1, 1, 0]),
                 y: useTransform(smoothProgress, [0.35, 0.5], [30, 0])
               }}
               className="text-center"
            >
              <h2 className="text-3xl md:text-6xl font-light tracking-tight mb-3 md:mb-4">ENGINEERED <span className="text-brand italic font-serif">DEPTH</span></h2>
              <p className="text-[9px] md:text-sm text-white/40 font-mono tracking-widest uppercase">Caliber-M1 Structure</p>
            </motion.div>
          </div>

          <div className="relative w-full max-w-lg md:max-w-4xl aspect-[3/4] md:aspect-square flex items-center justify-center">
            <motion.div
              style={{
                rotateZ: useTransform(smoothProgress, [0.3, 0.6], [0, 90]), // Reduced rotation for mobile clarity
                scale: useTransform(smoothProgress, [0.3, 0.45, 0.55, 0.7], [0.8, 1.1, 1.1, 1.3]),
                opacity: useTransform(smoothProgress, [0.3, 0.35, 0.65, 1], [0, 1, 1, 1]),
              }}
              className="relative w-full h-full flex items-center justify-center"
            >
              {/* Using the user's video for the scrolling animation */}
              <div className="relative w-full aspect-square md:w-3/4 md:h-3/4">
                <video 
                  autoPlay 
                  muted 
                  loop 
                  playsInline
                  className="absolute inset-0 w-full h-full object-contain z-10 grayscale brightness-125"
                >
                  <source src="/watch_video.mp4" type="video/mp4" />
                  <img 
                    src="https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?q=80&w=1000&auto=format&fit=crop" 
                    alt="Watch Dial"
                    className="w-full h-full object-contain"
                    referrerPolicy="no-referrer"
                  />
                </video>
              </div>
              
              {/* Interactive Gear Layouts */}
              {[
                { r: 200, dr: 180, d: 0.1 },
                { r: -150, dr: -180, d: 0.2 },
                { r: 400, dr: 360, d: 0.3 }
              ].map((gear, i) => (
                <motion.div
                  key={i}
                  style={{
                    rotateZ: useTransform(smoothProgress, [0.3, 0.7], [0, gear.dr]),
                    scale: useTransform(smoothProgress, [0.4, 0.6], [1, 1.05 + gear.d])
                  }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <div className="w-[80%] h-[80%] md:w-full md:h-full border border-brand/20 rounded-full scale-110 opacity-20" />
                </motion.div>
              ))}
            </motion.div>
          </div>
          
          {/* Specification Labels */}
          <div className="absolute inset-0 p-6 md:p-12 flex flex-col justify-between pointer-events-none">
             <div className="flex justify-between items-start mt-20 md:mt-0">
                <motion.div 
                  style={{ opacity: useTransform(smoothProgress, [0.4, 0.45], [0, 1]) }}
                  className="glass p-4 md:p-6 rounded-sm border-brand/30"
                >
                  <span className="text-brand text-[7px] md:text-[8px] font-mono tracking-[0.3em] uppercase block mb-1">OPTIC</span>
                  <p className="text-[9px] md:text-[10px] leading-tight text-white/60">SAPPHIRE CRYSTAL <br className="hidden md:block"/> ANTI-REFLECTIVE</p>
                </motion.div>
                <motion.div 
                  style={{ opacity: useTransform(smoothProgress, [0.55, 0.6], [0, 1]) }}
                  className="glass p-4 md:p-6 rounded-sm border-brand/30"
                >
                   <span className="text-brand text-[7px] md:text-[8px] font-mono tracking-[0.3em] uppercase block mb-1">POWER</span>
                   <p className="text-[9px] md:text-[10px] leading-tight text-white/60">72-HR RESERVE <br className="hidden md:block"/> DUAL BARREL</p>
                </motion.div>
             </div>
          </div>
        </div>
      </section>

      {/* Engineering Story */}
      <section id="engineering" className="py-20 md:py-32 bg-white/[0.02] border-y border-white/5 px-6 md:px-12">
        <div className="max-w-[1440px] mx-auto grid grid-cols-12 gap-8 md:gap-12 items-center">
          <div className="col-span-12 lg:col-span-5 order-2 lg:order-1">
            <span className="text-brand text-[10px] md:text-xs font-mono tracking-[0.4em] uppercase mb-4 md:mb-6 block">Industrial Process</span>
            <h2 className="text-4xl md:text-7xl font-light tracking-tight leading-[1] md:leading-[0.9] mb-6 md:mb-8">
              Forged by <br />
              <span className="italic font-serif">Robotic</span> Hands.
            </h2>
            <p className="text-xs md:text-base text-white/40 mb-10 md:mb-12 leading-relaxed max-w-md">
              We leverage the absolute precision of automated assembly lines to create timepieces that are mathematically flawless. 
              Muneeb Watch is where traditional skill meets 21st-century robotics.
            </p>
            <div className="grid grid-cols-2 gap-8 md:gap-12 border-t border-white/10 pt-8 md:pt-12">
               <div>
                 <span className="block text-2xl md:text-3xl font-light mb-1 md:mb-2">0.001<span className="text-brand text-sm italic font-serif ml-1">ms</span></span>
                 <span className="text-[9px] md:text-[10px] uppercase tracking-widest text-white/30">Calibration Lag</span>
               </div>
               <div>
                 <span className="block text-2xl md:text-3xl font-light mb-1 md:mb-2">99.9<span className="text-brand text-sm italic font-serif ml-1">%</span></span>
                 <span className="text-[9px] md:text-[10px] uppercase tracking-widest text-white/30">Yield Accuracy</span>
               </div>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-7 order-1 lg:order-2">
            <div className="aspect-[4/3] md:aspect-video glass rounded-sm overflow-hidden relative">
               <video 
                  autoPlay 
                  muted 
                  loop 
                  playsInline
                  className="w-full h-full object-cover grayscale opacity-60"
                >
                  <source src="/watch_video.mp4" type="video/mp4" />
                  <source src="https://assets.mixkit.co/videos/preview/mixkit-close-up-of-a-robotic-arm-working-in-a-lab-41680-large.mp4" type="video/mp4" />
                </video>
                <div className="absolute top-8 right-8 flex flex-col items-end gap-2">
                   <div className="w-12 h-12 glass flex items-center justify-center rounded-sm">
                      <Cpu size={18} className="text-brand" />
                   </div>
                   <span className="text-[10px] font-mono tracking-widest text-white/60">SYSTEM STATUS: ACTIVE</span>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Details */}
      <footer id="contact" className="px-6 md:px-12 py-16 md:py-24 border-t border-white/5">
        <div className="max-w-[1440px] mx-auto">
          <div className="mb-16 md:mb-24 flex flex-col lg:flex-row justify-between items-start gap-12 md:gap-24">
             <div className="max-w-md w-full">
                <span className="text-xl md:text-2xl font-bold tracking-tighter uppercase block mb-6 md:mb-8">
                  Muneeb <span className="text-brand">Studios</span>
                </span>
                <p className="text-white/40 text-xs md:text-sm leading-relaxed mb-8 md:mb-12">
                  Specializing in commercial-grade 3D rendering and horological engineering. 
                  Licensed for global reach and unlimited digital integration.
                </p>
                <div className="flex flex-col sm:flex-row gap-8 sm:gap-12">
                   <div className="flex flex-col gap-2">
                      <span className="text-[9px] md:text-[10px] uppercase tracking-widest text-white/30">Email</span>
                      <span className="text-xs md:text-sm font-light hover:text-brand transition-colors cursor-pointer">HELLO@MUNEEB.WATCH</span>
                   </div>
                   <div className="flex flex-col gap-2">
                      <span className="text-[9px] md:text-[10px] uppercase tracking-widest text-white/30">Social</span>
                      <span className="text-xs md:text-sm font-light hover:text-brand transition-colors cursor-pointer">@MUNEEBWATCH</span>
                   </div>
                </div>
             </div>
             <div className="flex flex-wrap gap-12 sm:gap-24 w-full lg:w-auto">
                <div className="flex flex-col gap-4 md:gap-6 min-w-[120px]">
                   <span className="text-[9px] md:text-[10px] uppercase tracking-widest text-white/30 font-bold border-b border-white/5 pb-2">Menu</span>
                   <ul className="flex flex-col gap-3 md:gap-4 text-[10px] md:text-xs tracking-widest uppercase text-white/60">
                      <li><a href="#" className="hover:text-brand transition-colors">Archive</a></li>
                      <li><a href="#" className="hover:text-brand transition-colors">Licensing</a></li>
                      <li><a href="#" className="hover:text-brand transition-colors">Studio</a></li>
                   </ul>
                </div>
                <div className="flex flex-col gap-4 md:gap-6 min-w-[120px]">
                   <span className="text-[9px] md:text-[10px] uppercase tracking-widest text-white/30 font-bold border-b border-white/5 pb-2">Studio</span>
                   <ul className="flex flex-col gap-3 md:gap-4 text-[10px] md:text-xs tracking-widest uppercase text-white/60">
                      <li><a href="#" className="hover:text-brand transition-colors">Process</a></li>
                      <li><a href="#" className="hover:text-brand transition-colors">Awards</a></li>
                      <li><a href="#" className="hover:text-brand transition-colors">Careers</a></li>
                   </ul>
                </div>
             </div>
          </div>

          <div className="pt-10 md:pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-[9px] md:text-[10px] uppercase tracking-widest text-white/40 font-semibold gap-6 md:gap-8">
            <div className="flex flex-wrap justify-center md:justify-start gap-4 md:gap-12 items-center">
               <span className="text-white">Commercial Grade 4K</span>
               <div className="w-1 h-1 rounded-full bg-white/20 hidden md:block"></div>
               <span>AI-CALIBRATED</span>
            </div>
            <div className="flex flex-col md:flex-row gap-4 md:gap-12 text-center md:text-right">
              <span className="hidden sm:block">Global Usage Rights</span>
              <span className="text-white">© 2026 MUNEEB WATCH STUDIOS</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
