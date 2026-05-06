import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, Star, Plus, X, Sprout, Trees, BadgeCheck, Clock, ThumbsUp, Shovel, Trees as TreesIcon } from 'lucide-react';

const SERVICES = [
  { id: 1, title: 'Lawn Mowing', description: 'We keep your grass neat, green, and perfectly cut every time so you can enjoy your weekend.', icon: Sprout },
  { id: 2, title: 'Yard Cleanup', description: 'We remove leaves, branches, and debris to keep your yard pristine year-round.', icon: Trees },
  { id: 3, title: 'New Mulch', description: 'Fresh mulch applied to your garden beds for a vibrant, professional look.', icon: Shovel },
  { id: 4, title: 'Patio Building', description: 'Custom stone and paver patios designed and built for your ultimate outdoor living space.', icon: TreesIcon },
  { id: 5, title: 'Bush Trimming', description: 'Expert shaping and pruning for all your shrubs and bushes.', icon: Trees },
  { id: 6, title: 'Flower Planting', description: 'Beautiful seasonal flowers planted to enhance your landscape.', icon: Sprout },
];

const FAQS = [
  { id: 1, question: 'Do you work in my New York neighborhood?', answer: 'Yes, we service most neighborhoods in the greater New York area, including the suburbs.' },
  { id: 2, question: 'How long does a project take?', answer: 'It depends on the scope, but most standard landscaping and yard cleanup projects are completed within 1-2 weeks from the start date.' },
  { id: 3, question: 'Are you licensed to do patio work?', answer: 'Absolutely. We are fully licensed, bonded, and insured for all hardscaping and landscaping work.' },
  { id: 4, question: 'How do I get started?', answer: 'Simply fill out our estimate form or give us a call to schedule your initial at-home consultation.' },
];

const CropMark = ({ position }: { position: 'tl' | 'tr' | 'bl' | 'br' }) => {
  const positioning = {
    tl: '-top-1.5 -left-1.5',
    tr: '-top-1.5 -right-1.5',
    bl: '-bottom-1.5 -left-1.5',
    br: '-bottom-1.5 -right-1.5',
  };
  return (
    <span className={`absolute ${positioning[position]} w-2 h-2 bg-white/30 rounded-none z-10`}></span>
  );
};

const EmphasizedText = ({ children }: { children: React.ReactNode }) => (
  <span className="relative inline-block text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.4)', textStroke: '1px rgba(255,255,255,0.4)' }}>
    {children}
    <CropMark position="tl" />
    <CropMark position="tr" />
    <CropMark position="bl" />
    <CropMark position="br" />
  </span>
);

export default function App() {
  const [openService, setOpenService] = useState<number>(1);
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-black text-white font-sans flex flex-col items-center w-full overflow-hidden">
      <div className="w-full max-w-[1400px] border-x border-white/10 flex flex-col items-stretch relative">

        {/* Fixed Header - Always on top */}
        <nav className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-[1400px] z-[100] border-b border-x border-white/10 bg-black/90 backdrop-blur-xl">
          <div className="flex items-center justify-between h-20 w-full px-6">
            <div className="flex items-center gap-3 font-black tracking-tighter text-2xl text-white uppercase">
              <div className="w-10 h-10 bg-white text-black flex items-center justify-center border border-white/20">
                L/
              </div>
              LANDSCAPE
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              <span className="text-[10px] tracking-widest uppercase font-bold text-white/70 hover:text-white transition-colors cursor-pointer">Services</span>
              <span className="text-[10px] tracking-widest uppercase font-bold text-white/70 hover:text-white transition-colors cursor-pointer">Archive</span>
              <span className="text-[10px] tracking-widest uppercase font-bold text-white/70 hover:text-white transition-colors cursor-pointer">Data Queries</span>
              <button className="px-6 py-3 ml-4 bg-white/10 hover:bg-white text-white hover:text-black transition-colors text-[10px] uppercase tracking-widest font-bold backdrop-blur-md border border-white/20">
                Init System
              </button>
            </div>
            
            <button className="md:hidden w-12 h-12 flex items-center justify-center border border-white/20 bg-black/40 backdrop-blur-md">
              <Menu className="w-6 h-6 text-white" />
            </button>
          </div>
        </nav>
        
        {/* Hero Section (Video Protagonist — Full Viewport) */}
        <section className="relative w-[100vw] h-[100svh] bg-black overflow-hidden" style={{ marginLeft: 'calc((100vw - 100%) / -2)', marginRight: 'calc((100vw - 100%) / -2)' }}>

          {/* Full Screen YouTube Video — No overlays */}
          <div className="absolute inset-0 z-0 bg-black overflow-hidden">
            <iframe
              src="https://www.youtube.com/embed/y9j-BL5ocW8?autoplay=1&mute=1&loop=1&controls=0&showinfo=0&rel=0&modestbranding=1&playlist=y9j-BL5ocW8&playsinline=1&disablekb=1&fs=0&iv_load_policy=3"
              allow="autoplay; encrypted-media"
              allowFullScreen
              title="Video promocional Publimex"
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-0 pointer-events-none"
              style={{
                width: 'max(177.78vh, 100vw)',
                height: 'max(56.25vw, 100vh)',
              }}
            />
          </div>

          {/* Bottom Info Bar — Only content floating on the video */}
          <div className="absolute bottom-0 left-0 right-0 z-10 p-4 md:p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/10 backdrop-blur-md border border-white/20 max-w-[1400px] mx-auto">
              <div className="bg-black/40 p-4 md:p-6 flex flex-col gap-1">
                <span className="text-[10px] text-white/50 tracking-widest uppercase font-mono">Module 01</span>
                <span className="text-sm md:text-base font-bold tracking-widest uppercase text-white">System Mowing</span>
              </div>
              <div className="bg-black/40 p-4 md:p-6 flex flex-col gap-1">
                <span className="text-[10px] text-white/50 tracking-widest uppercase font-mono">Module 02</span>
                <span className="text-sm md:text-base font-bold tracking-widest uppercase text-white">Patio Arrays</span>
              </div>
              <div className="bg-black/40 p-4 md:p-6 flex flex-col gap-1">
                <span className="text-[10px] text-white/50 tracking-widest uppercase font-mono">Module 03</span>
                <span className="text-sm md:text-base font-bold tracking-widest uppercase text-white">Pruning Arch</span>
              </div>
              <div className="bg-black/40 p-4 md:p-6 flex items-center justify-center hover:bg-white/5 transition-colors cursor-pointer group">
                <span className="text-xs font-bold tracking-widest uppercase text-white flex items-center gap-2">
                  All Systems <Plus className="w-4 h-4 text-white/50 group-hover:text-white transition-colors" />
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Services / What We Do Best */}
        <section className="flex flex-col border-b border-white/10">
          <div className="p-8 md:p-16 border-b border-white/10 flex items-end gap-12">
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-[0.85]">
              What We Do <br/><EmphasizedText>Best</EmphasizedText>
            </h2>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="border-b lg:border-b-0 lg:border-r border-white/10 p-6 md:p-12 relative min-h-[400px] bg-[#050505]">
              <img 
                src="https://images.unsplash.com/photo-1590212151175-e58edd96185b?w=800&q=80" 
                alt="Lawn Mower" 
                className="absolute inset-6 md:inset-12 w-[calc(100%-3rem)] md:w-[calc(100%-6rem)] h-[calc(100%-3rem)] md:h-[calc(100%-6rem)] object-cover opacity-60 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-700 pointer-events-auto cursor-crosshair" 
              />
              <div className="absolute top-8 left-8 pointer-events-none">
                <span className="text-[10px] tracking-widest uppercase text-white/40 font-mono bg-black/40 backdrop-blur-md px-2 py-1 border border-white/10">Camera: 01</span>
              </div>
            </div>
            
            <div className="flex flex-col">
              {SERVICES.map((service) => (
                <div key={service.id} className="border-b border-white/10 last:border-0 cursor-pointer overflow-hidden bg-black hover:bg-[#0a0a0a] transition-colors" onClick={() => setOpenService(service.id === openService ? 0 : service.id)}>
                  <div className="py-6 px-6 md:px-10 flex items-center justify-between">
                    <div className="flex items-center gap-6 text-sm font-bold tracking-widest uppercase text-white">
                      <div className="text-[10px] text-white/40 font-mono w-6">0{service.id}</div>
                      {service.title}
                    </div>
                    {openService === service.id ? <X className="w-5 h-5 text-white/40" /> : <Plus className="w-5 h-5 text-white/40" />}
                  </div>
                  <AnimatePresence>
                    {openService === service.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6 px-6 md:px-10 pl-[5.5rem] text-white/50 text-xs tracking-wide leading-relaxed max-w-md">
                          {service.description}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section className="grid grid-cols-1 md:grid-cols-2 border-b border-white/10 bg-[#0a0a0a]">
          <div className="p-6 md:p-12 border-b md:border-b-0 md:border-r border-white/10">
            <div className="relative group overflow-hidden cursor-pointer border border-white/10">
              <img src="https://images.unsplash.com/photo-1560749003-f4b1e17e2dff?w=800&q=80" alt="Beautiful lawn" className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105 opacity-60 grayscale group-hover:opacity-100 group-hover:grayscale-0" />
              <div className="absolute top-4 left-4 border border-white/20 bg-black/40 backdrop-blur-md px-2 py-1 flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-[8px] uppercase tracking-widest font-mono text-white/80">REC_01</span>
              </div>
            </div>
          </div>
          <div className="p-6 md:p-12">
            <div className="relative group overflow-hidden cursor-pointer border border-white/10">
              <img src="https://images.unsplash.com/photo-1628624747186-a941c476b7ef?w=800&q=80" alt="Patio" className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105 opacity-60 grayscale group-hover:opacity-100 group-hover:grayscale-0" />
              <div className="absolute top-4 left-4 border border-white/20 bg-black/40 backdrop-blur-md px-2 py-1 flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-[8px] uppercase tracking-widest font-mono text-white/80">REC_02</span>
              </div>
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                <span className="px-6 py-2 border border-white/20 bg-black/40 text-xs font-bold tracking-widest uppercase text-white hover:bg-white hover:text-black transition-colors">View Source</span>
              </div>
            </div>
          </div>
        </section>

        {/* Banner CTA */}
        <section className="border-b border-white/10 bg-black p-6 md:p-12">
          <div className="border border-white/10 bg-[#050505] relative overflow-hidden py-24 px-6 md:px-12 flex flex-col items-center text-center">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/5 via-transparent to-transparent pointer-events-none"></div>
            
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-6 max-w-3xl relative z-10 leading-[0.9]">
              Deploy Your<br/> <EmphasizedText>Landscape</EmphasizedText>
            </h2>
            <p className="text-white/50 mb-10 max-w-md relative z-10 text-sm tracking-widest font-mono">
              Initialize a spatial sequence. Get a free production estimate today.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-6 relative z-10">
              <button className="bg-white text-black px-8 py-4 text-xs font-bold tracking-widest uppercase inline-flex items-center gap-3 hover:bg-white/80 transition-colors w-full sm:w-auto justify-center">
                INITIALIZE <div className="w-0 h-0 border-t-[4px] border-t-transparent border-l-[6px] border-l-black border-b-[4px] border-b-transparent"></div>
              </button>
              <button className="bg-transparent border border-white/20 text-white px-8 py-4 text-xs font-bold tracking-widest uppercase inline-flex items-center gap-3 hover:bg-white/10 transition-colors w-full sm:w-auto justify-center">
                VIEW ARCHIVE
              </button>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="border-b border-white/10 bg-black">
          <div className="p-8 md:p-16 border-b border-white/10 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.85] uppercase">
              System <br/>
              <EmphasizedText>Advantages</EmphasizedText>
            </h2>
            <div className="text-[10px] tracking-widest uppercase text-white/40 font-mono text-right hidden sm:block">
              <p>v2.4 Core Architecture</p>
              <p>Uptime: 99.9%</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 bg-black border-b border-white/10">
            {/* Col 1 */}
            <div className="flex flex-col lg:border-r border-white/10">
              <div className="p-8 md:p-12 bg-black hover:bg-[#0a0a0a] transition-colors flex-1 border-b border-white/10 group cursor-default">
                <p className="text-[10px] tracking-widest uppercase font-mono text-white/30 mb-8 border border-white/10 px-2 py-1 inline-block">Module_01</p>
                <h3 className="text-sm font-bold tracking-widest uppercase mb-3 text-white group-hover:text-white/80 transition-colors">15+ Years Uptime</h3>
                <p className="text-white/50 leading-relaxed text-xs tracking-wide">Consistent execution over time. We've been rendering physical plots since before most digital frameworks existed.</p>
              </div>
              <div className="p-8 md:p-12 bg-black hover:bg-[#0a0a0a] transition-colors flex-1 border-b lg:border-b-0 border-white/10 group cursor-default">
                 <p className="text-[10px] tracking-widest uppercase font-mono text-white/30 mb-8 border border-white/10 px-2 py-1 inline-block">Module_02</p>
                <h3 className="text-sm font-bold tracking-widest uppercase mb-3 text-white group-hover:text-white/80 transition-colors">Licensed Protocol</h3>
                <p className="text-white/50 leading-relaxed text-xs tracking-wide">Authenticated NARI verified deployment. Fully licensed structural methodology.</p>
              </div>
            </div>
            
            {/* Col 2 - Image Center */}
            <div className="relative group overflow-hidden border-b lg:border-b-0 lg:border-r border-white/10 min-h-[500px]">
              <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(0,0,0,0.4),rgba(0,0,0,0.1))] bg-[length:100%_2px,100%_100%] z-10 pointer-events-none"></div>
              <img src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&q=80" className="absolute inset-0 w-full h-full object-cover grayscale opacity-40 transition-all duration-700 group-hover:opacity-70 group-hover:grayscale-0" alt="Grass" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent z-0 flex flex-col justify-end p-8 pb-12 items-center">
                <h3 className="text-white text-2xl font-black tracking-tighter uppercase mb-6 text-center leading-snug">System Ready<br/>To Deploy</h3>
                <button className="bg-transparent border border-white/20 text-white px-6 py-3 text-[10px] tracking-widest uppercase font-bold flex items-center gap-3 hover:bg-white/10 transition-colors w-max">
                  INITIALIZE <div className="w-0 h-0 border-t-[4px] border-t-transparent border-l-[6px] border-l-white border-b-[4px] border-b-transparent"></div>
                </button>
              </div>
            </div>
            
            {/* Col 3 */}
            <div className="flex flex-col">
              <div className="p-8 md:p-12 bg-black hover:bg-[#0a0a0a] transition-colors flex-1 border-b border-white/10 group cursor-default">
                <p className="text-[10px] tracking-widest uppercase font-mono text-white/30 mb-8 border border-white/10 px-2 py-1 inline-block">Module_03</p>
                <h3 className="text-sm font-bold tracking-widest uppercase mb-3 text-white group-hover:text-white/80 transition-colors">90+ Environments</h3>
                <p className="text-white/50 leading-relaxed text-xs tracking-wide">Extensive portfolio of deployed spatial projects across the New York grid.</p>
              </div>
              <div className="p-8 md:p-12 bg-black hover:bg-[#0a0a0a] transition-colors flex-1 border-b lg:border-b-0 border-white/10 group cursor-default">
                <p className="text-[10px] tracking-widest uppercase font-mono text-white/30 mb-8 border border-white/10 px-2 py-1 inline-block">Module_04</p>
                <h3 className="text-sm font-bold tracking-widest uppercase mb-3 text-white group-hover:text-white/80 transition-colors">Synchronized</h3>
                <p className="text-white/50 leading-relaxed text-xs tracking-wide">Zero physical lag. We execute operations on schedule without exception.</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="py-24 flex flex-col items-center px-4 bg-[#0a0a0a]">
          <div className="w-full max-w-3xl">
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase text-center mb-16 text-white text-transparent" style={{ WebkitTextStroke: '1px rgba(255,255,255,1)' }}>
              Data Queries
            </h2>
            
            <div className="border border-white/10 bg-black">
              {FAQS.map((faq) => (
                <div key={faq.id} className="border-b border-white/10 last:border-0 cursor-pointer overflow-hidden hover:bg-[#0f0f0f] transition-colors" onClick={() => setOpenFAQ(openFAQ === faq.id ? null : faq.id)}>
                  <div className="py-6 px-6 md:px-8 flex items-center justify-between">
                    <span className="text-xs font-bold tracking-widest uppercase text-white/80"><span className="text-[10px] text-white/30 font-mono mr-4">Q_0{faq.id}</span> {faq.question}</span>
                    <div className="flex-shrink-0 ml-4">
                      {openFAQ === faq.id ? <X className="w-4 h-4 text-white/50" /> : <Plus className="w-4 h-4 text-white/50" />}
                    </div>
                  </div>
                  <AnimatePresence>
                    {openFAQ === faq.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6 px-6 md:px-8 pl-[4.5rem] md:pl-[5.25rem] text-white/50 text-xs tracking-wide leading-relaxed mt-2">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/10 py-8 px-6 lg:px-12 bg-black flex flex-col lg:flex-row items-center justify-between gap-8 relative z-10 w-full backdrop-blur-xl">
           <div className="flex items-center gap-3 font-bold tracking-tighter text-xl text-white">
              <div className="w-8 h-8 rounded-sm bg-white flex items-center justify-center">
                <div className="w-4 h-4 border-2 border-black" />
              </div>
              <span className="tracking-tighter">LANDSCAPE</span>
            </div>
            
            <div className="flex items-center gap-6 md:gap-10 text-[10px] font-bold tracking-[0.2em] text-white/40 uppercase">
              <span className="hover:text-white transition-colors cursor-pointer">Platform</span>
              <span className="hover:text-white transition-colors cursor-pointer">Showcase</span>
              <span className="hover:text-white transition-colors cursor-pointer">Archive</span>
            </div>

            <div className="text-white/30 font-mono text-[10px] tracking-widest uppercase">
              SYS_REQ: {new Date().getFullYear()} // OK
            </div>
        </footer>

      </div>
    </div>
  );
}
