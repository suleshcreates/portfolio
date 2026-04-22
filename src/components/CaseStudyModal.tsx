import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ExternalLink, ArrowUpRight, Sparkles } from 'lucide-react';

export interface CaseStudy {
  id: string;
  title: string;
  clientType: string;
  impactStatement: string;
  problem: string;
  solution: string;
  impact: string;
  improvements?: string;
  tech: string[];
  images: string[];
  liveLink?: string;
}

interface CaseStudyModalProps {
  project: CaseStudy | null;
  onClose: () => void;
}

const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ project, onClose }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    setCurrentImageIndex(0);
    setDirection(0);
  }, [project]);

  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [project]);

  const navigate = useCallback((dir: number) => {
    if (!project) return;
    setDirection(dir);
    setCurrentImageIndex((prev) => {
      if (dir === 1) return prev === project.images.length - 1 ? 0 : prev + 1;
      return prev === 0 ? project.images.length - 1 : prev - 1;
    });
  }, [project]);

  // Keyboard navigation
  useEffect(() => {
    if (!project) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') navigate(1);
      if (e.key === 'ArrowLeft') navigate(-1);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [project, onClose, navigate]);

  if (!project) return null;

  const slideVariants = {
    enter: (dir: number) => ({ x: dir > 0 ? 300 : -300, opacity: 0, scale: 0.95 }),
    center: { x: 0, opacity: 1, scale: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -300 : 300, opacity: 0, scale: 0.95 }),
  };

  const sections = [
    { icon: '🧩', label: 'The Problem', content: project.problem, accent: false },
    { icon: '⚙️', label: 'The Solution', content: project.solution, accent: false },
    { icon: '🚀', label: 'Impact & Outcome', content: project.impact, accent: true },
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/90 backdrop-blur-xl"
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 60 }}
          transition={{ type: 'spring', damping: 30, stiffness: 300 }}
          className="relative w-full max-w-6xl my-8 mx-4 sm:mx-6 z-10"
        >
          {/* ─── HERO IMAGE BANNER ─── */}
          <div className="relative w-full aspect-[21/9] rounded-t-[2rem] overflow-hidden bg-[#0a0a0a]">
            {/* Background gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/40 to-transparent z-10" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/60 to-transparent z-10" />

            {/* Hero Image with slide animation */}
            <AnimatePresence mode="wait" custom={direction}>
              <motion.img
                key={currentImageIndex}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                src={project.images[currentImageIndex]}
                alt={`${project.title} screenshot ${currentImageIndex + 1}`}
                className="w-full h-full object-cover object-top"
              />
            </AnimatePresence>

            {/* Close Button - top right */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 z-30 w-10 h-10 rounded-full bg-black/50 backdrop-blur-md border border-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-300 group"
            >
              <X className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" />
            </button>

            {/* Image Counter - top left */}
            <div className="absolute top-5 left-6 z-30">
              <div className="px-3 py-1.5 rounded-full bg-black/50 backdrop-blur-md border border-white/10 text-[10px] text-gray-300 font-mono tracking-wider">
                {String(currentImageIndex + 1).padStart(2, '0')} / {String(project.images.length).padStart(2, '0')}
              </div>
            </div>

            {/* Carousel Navigation Arrows */}
            {project.images.length > 1 && (
              <>
                <button
                  onClick={(e) => { e.stopPropagation(); navigate(-1); }}
                  className="absolute left-6 bottom-6 z-30 w-11 h-11 rounded-full bg-black/50 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:bg-white/20 hover:border-white/30 transition-all duration-300"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); navigate(1); }}
                  className="absolute left-20 bottom-6 z-30 w-11 h-11 rounded-full bg-black/50 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:bg-white/20 hover:border-white/30 transition-all duration-300"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            {/* Floating Title on Hero */}
            <div className="absolute bottom-6 right-6 z-20 text-right">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/40 backdrop-blur-md border border-white/10 mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                <span className="text-[9px] tracking-[0.2em] text-gray-300 uppercase font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  {project.clientType}
                </span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight drop-shadow-2xl" style={{ fontFamily: "'Manrope', sans-serif" }}>
                {project.title}
              </h2>
            </div>

            {/* Thumbnail strip */}
            {project.images.length > 1 && (
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 hidden md:flex items-center gap-2 px-3 py-2 rounded-2xl bg-black/40 backdrop-blur-md border border-white/10">
                {project.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={(e) => { e.stopPropagation(); setDirection(idx > currentImageIndex ? 1 : -1); setCurrentImageIndex(idx); }}
                    className={`w-12 h-8 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                      idx === currentImageIndex 
                        ? 'border-orange-400 ring-1 ring-orange-400/50 scale-110' 
                        : 'border-transparent opacity-50 hover:opacity-80'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ─── CONTENT BODY ─── */}
          <div className="bg-[#080808] rounded-b-[2rem] border border-t-0 border-white/5">

            {/* Impact Statement Bar */}
            <div className="px-8 md:px-12 py-6 border-b border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <p className="text-gray-400 text-base md:text-lg italic max-w-2xl leading-relaxed" style={{ fontFamily: "'Playfair Display', serif" }}>
                "{project.impactStatement}"
              </p>
              {project.liveLink && (
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white text-black font-bold text-sm hover:bg-orange-400 hover:text-black transition-all duration-300 shadow-lg hover:shadow-orange-500/20 shrink-0"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  Visit Live Site
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              )}
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">

              {/* Case Study Sections */}
              {sections.map((section, idx) => (
                <div
                  key={section.label}
                  className={`p-8 md:p-10 ${idx < sections.length - 1 ? 'border-b lg:border-b-0 lg:border-r' : ''} border-white/5 relative group`}
                >
                  {/* Hover accent */}
                  <div className="absolute inset-0 bg-gradient-to-b from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-5">
                      <span className="text-lg">{section.icon}</span>
                      <h4 className="text-[11px] font-bold text-gray-500 uppercase tracking-[0.2em]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                        {section.label}
                      </h4>
                    </div>
                    <p className={`text-sm leading-[1.8] ${section.accent ? 'text-white font-medium' : 'text-gray-400'}`} style={{ fontFamily: "'Manrope', sans-serif" }}>
                      {section.content}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Tech Stack + Improvements Footer */}
            <div className="px-8 md:px-12 py-8 border-t border-white/5 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              {/* Tech Stack */}
              <div>
                <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] mb-3 flex items-center gap-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  <span className="text-sm">🛠️</span> Built With
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span key={t} className="px-3 py-1.5 text-[11px] font-mono text-gray-300 bg-white/5 border border-white/8 rounded-lg hover:bg-white/10 hover:border-white/20 transition-all cursor-default">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Improvements */}
              {project.improvements && (
                <div className="max-w-sm">
                  <h4 className="text-[10px] font-bold text-orange-400/70 uppercase tracking-[0.2em] mb-3 flex items-center gap-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    <Sparkles className="w-3.5 h-3.5" /> Next Steps
                  </h4>
                  <p className="text-gray-500 text-xs italic leading-relaxed" style={{ fontFamily: "'Manrope', sans-serif" }}>
                    {project.improvements}
                  </p>
                </div>
              )}
            </div>

            {/* Mobile Dots */}
            {project.images.length > 1 && (
              <div className="flex md:hidden justify-center gap-2 pb-6">
                {project.images.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => { setDirection(idx > currentImageIndex ? 1 : -1); setCurrentImageIndex(idx); }}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      idx === currentImageIndex ? 'bg-orange-400 w-5' : 'bg-white/20'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default CaseStudyModal;
