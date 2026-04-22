import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const CTA = () => {
  return (
    <section className="relative py-32 px-6 overflow-hidden bg-[#050505] flex flex-col items-center justify-center min-h-[80vh] border-t border-white/5">
      {/* Background Gradients (Grainy Blue) */}
      <div 
        className="absolute top-0 left-0 w-[800px] h-[800px] bg-[#005a8a] rounded-full blur-[150px] opacity-30 -translate-x-1/2 -translate-y-1/4 pointer-events-none"
      />
      <div 
        className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-[#008cba] rounded-full blur-[150px] opacity-20 translate-x-1/3 translate-y-1/3 pointer-events-none"
      />
      {/* Noise Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.25] mix-blend-overlay pointer-events-none z-0" 
        style={{ backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")' }}
      />

      <div className="relative z-10 flex flex-col items-center w-full max-w-4xl mx-auto text-center">
        {/* Logo / Wing Graphic */}
        <div className="mb-16 relative flex items-center justify-center">
          {/* Abstract Wings SVG */}
          <svg className="absolute w-[240px] md:w-[320px] h-auto opacity-30 text-gray-300" viewBox="0 0 200 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M100 30 C 80 20, 40 20, 10 25 C 30 28, 60 28, 85 33 C 70 38, 40 38, 20 45 C 50 40, 80 38, 95 30 Z" fill="currentColor" />
            <path d="M100 30 C 120 20, 160 20, 190 25 C 170 28, 140 28, 115 33 C 130 38, 160 38, 180 45 C 150 40, 120 38, 105 30 Z" fill="currentColor" />
            <path d="M100 30 C 80 22, 50 22, 20 30 M 100 30 C 120 22, 150 22, 180 30" stroke="currentColor" strokeWidth="0.5" />
            <path d="M100 30 C 85 25, 60 25, 30 37 M 100 30 C 115 25, 140 25, 170 37" stroke="currentColor" strokeWidth="0.5" />
          </svg>
          
          {/* Center Logo Bubble */}
          <div className="relative w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#030b14] border border-blue-500/30 flex items-center justify-center z-10 shadow-[0_0_30px_rgba(30,58,138,0.4)]">
            <div className="absolute inset-0 rounded-full bg-blue-500/10 blur-sm" />
            <span className="font-bold text-white md:text-lg tracking-tighter" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              SW
            </span>
          </div>
        </div>

        {/* Heading */}
        <div className="relative mb-16 px-4 md:px-12">
          <h2 className="text-3xl md:text-5xl lg:text-7xl font-bold text-white leading-[1.2] tracking-tight uppercase" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            <span className="block text-lg md:text-2xl lg:text-3xl font-light text-gray-300 tracking-[0.15em] mb-4">
              From concept to <span className="font-bold text-white tracking-widest">Creation</span>
            </span>
            Let's make it <span className="font-black text-white relative inline-block whitespace-nowrap">
              Happen!
              {/* Rotating "OPEN TO WORK" badge */}
              <div className="absolute -right-16 md:-right-24 lg:-right-28 top-1/2 -translate-y-1/2 w-16 h-16 md:w-24 md:h-24 lg:w-28 lg:h-28 animate-[spin_10s_linear_infinite] z-20">
                <div className="w-full h-full rounded-full bg-[#020813] border border-blue-900/50 flex items-center justify-center relative shadow-[0_0_20px_rgba(30,58,138,0.3)]">
                  {/* Star in center */}
                  <svg className="w-4 h-4 md:w-6 md:h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" />
                  </svg>
                  {/* Circular Text SVG */}
                  <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full">
                    <path id="circlePath" d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" fill="none" />
                    <text className="text-[11px] font-bold fill-white uppercase tracking-widest" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                      <textPath href="#circlePath" startOffset="0%">
                        • open to work • open to work 
                      </textPath>
                    </text>
                  </svg>
                </div>
              </div>
            </span>
          </h2>
        </div>

        {/* Button */}
        <Link 
          to="/" 
          onClick={() => {
            setTimeout(() => {
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }, 100);
          }}
          className="flex items-center gap-4 pl-6 pr-2 py-2 rounded-full bg-[#111] border border-white/10 hover:bg-[#1a1a1a] hover:border-white/20 transition-all mb-20 group shadow-lg"
        >
          <span className="text-sm font-semibold text-gray-200 tracking-wide">Get In Touch</span>
          <div className="w-8 h-8 rounded-full bg-gray-200 group-hover:bg-white flex items-center justify-center text-black transition-colors">
            <ArrowRight className="w-4 h-4" />
          </div>
        </Link>

        {/* Footer Text */}
        <div className="space-y-4 px-4">
          <h3 className="text-xl md:text-2xl font-serif text-white font-medium" style={{ fontFamily: "'Playfair Display', serif" }}>
            I'm available for full-time roles & freelance projects.
          </h3>
          <p className="text-gray-400 text-sm md:text-base max-w-lg mx-auto leading-relaxed font-light" style={{ fontFamily: "'Manrope', sans-serif" }}>
            I thrive on crafting dynamic web applications, and delivering seamless user experiences.
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTA;
