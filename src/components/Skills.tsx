import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import PlasmaGlobe from './ui/PlasmaGlobe';

// Tech stack icons data
const techIcons = [
  // Row 1
  { name: 'React', icon: '⚛️', color: '#61DAFB' },
  { name: 'Next.js', icon: 'N', color: '#ffffff' },
  { name: 'TypeScript', icon: 'TS', color: '#3178C6' },
  { name: 'Tailwind', icon: '🎨', color: '#38BDF8' },
  { name: 'CSS', icon: 'CSS', color: '#264DE4' },
  { name: 'Framer', icon: '✨', color: '#FF0055' },
  { name: 'Vite', icon: '⚡', color: '#646CFF' },
  { name: 'Notion', icon: 'N', color: '#ffffff' },
  { name: 'MongoDB', icon: 'M', color: '#47A248' },
  { name: 'JavaScript', icon: 'JS', color: '#F7DF1E' },
  // Row 2
  { name: 'PostgreSQL', icon: '🐘', color: '#4169E1' },
  { name: 'Supabase', icon: '⚡', color: '#3FCF8E' },
  { name: 'Vercel', icon: '▲', color: '#ffffff' },
  { name: 'Git', icon: '📦', color: '#F05032' },
  { name: 'Cloudflare', icon: '☁️', color: '#F38020' },
  { name: 'Windows', icon: '🪟', color: '#0078D4' },
  { name: 'Discord', icon: '💬', color: '#5865F2' },
  // Row 3
  { name: 'Firebase', icon: '🔥', color: '#FFCA28' },
  { name: 'GitHub', icon: '🐙', color: '#ffffff' },
  { name: 'Docker', icon: '🐳', color: '#2496ED' },
  { name: 'Python', icon: '🐍', color: '#3776AB' },
  { name: 'Linux', icon: '🐧', color: '#FCC624' },
  { name: 'Node.js', icon: '🟢', color: '#339933' },
];

// Marquee keywords
const marqueeWords = [
  'IMMERSIVE', 'PROTECTED', 'DEPENDABLE', 'CAPTIVATING', 'USER-FRIENDLY',
  'ADAPTIVE', 'FLUID', 'FUTURE-PROOF', 'SCALABLE', 'SECURE',
  'RELIABLE', 'ENGAGING', 'ACCESSIBLE', 'RESPONSIVE', 'DYNAMIC'
];

const Skills = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  const yMove = useTransform(smoothProgress, [0, 1], [100, -100]); // Gentle parallax for icons

  return (
    <section ref={containerRef} className="relative min-h-[140vh] bg-black overflow-hidden flex flex-col items-center justify-center py-32">

      {/* Background Plasma Globe */}
      <div className="absolute top-[25%] left-1/2 -translate-x-1/2 -translate-y-[50%] w-[600px] h-[600px] z-0 opacity-50 pointer-events-none">
        <PlasmaGlobe />
        {/* Shadow/Fade effects */}
        <div className="absolute inset-0 bg-radial-gradient" style={{ background: 'radial-gradient(circle, transparent 40%, black 70%)' }} />
        <div className="absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-black via-black/80 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black via-black/40 to-transparent" />
      </div>

      {/* Content Layer */}
      <div className="relative z-10 w-full max-w-6xl px-4 flex flex-col items-center gap-10 pt-20">

        {/* Title - Positioned at the top of the globe */}
        <div className="text-center absolute top-[18%] left-0 right-0 z-20 -translate-y-1/2">
          <p className="text-gray-400 font-mono text-xs tracking-[0.4em] mb-4 uppercase">My Skillset</p>
          <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tight">
            The Secret <span className="italic font-serif bg-gradient-to-r from-pink-500 to-rose-400 bg-clip-text text-transparent">Sauce</span>
          </h2>
        </div>

        {/* Icons Grid - Pill Layout - Pushed down to clear title */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 md:gap-4 max-w-4xl mt-32"
          style={{ y: yMove }}
        >
          {techIcons.map((tech, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.02 }}
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.1)' }}
              className="flex items-center gap-3 px-4 py-3 md:px-5 md:py-3 bg-white/5 border border-white/10 rounded-full backdrop-blur-md hover:border-white/20 transition-colors cursor-default"
              style={{
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
              }}
            >
              <span className="text-lg md:text-xl filter drop-shadow-md">{tech.icon}</span>
              <span className="text-sm md:text-base text-gray-200 font-medium">{tech.name}</span>
            </motion.div>
          ))}
        </motion.div>

      </div>

      {/* Marquee at bottom - Red color scheme */}
      <div className="absolute bottom-10 left-0 right-0 z-30 pointer-events-none">
        <div className="relative -rotate-2 scale-110">
          {/* Red glow */}
          <div className="absolute inset-0 bg-red-600 blur-2xl opacity-20" />
          <motion.div
            className="flex whitespace-nowrap bg-gradient-to-r from-red-900 via-red-800 to-red-900 py-4 border-y border-red-500/30 backdrop-blur-sm shadow-xl"
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          >
            {[...marqueeWords, ...marqueeWords].map((word, i) => (
              <span key={i} className="mx-8 text-white font-bold tracking-[0.15em] text-sm md:text-base flex items-center gap-4">
                <span className="text-red-400 text-lg">✦</span> {word}
              </span>
            ))}
          </motion.div>
        </div>
      </div>

    </section>
  );
};

export default Skills;
