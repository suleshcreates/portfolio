import { motion } from 'framer-motion';
import { MapPin, Layers } from 'lucide-react';

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] md:min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden bg-black"
    >
      {/* Main Content */}
      <div className="relative z-10 text-center max-w-7xl mx-auto w-full">
        {/* Large Name */}
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-[clamp(4rem,18vw,16rem)] font-black text-white leading-[0.85] tracking-[-0.02em] mb-8"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          SULESH
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-[clamp(0.65rem,1.5vw,1rem)] tracking-[0.3em] text-gray-400 uppercase mb-4"
          style={{ fontFamily: "'Inter', sans-serif", fontWeight: 400 }}
        >
          I design and build products that
        </motion.p>

        {/* Italic Accent Text */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-[clamp(1.5rem,5vw,4rem)] text-white italic"
          style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 400 }}
        >
          deliver real impact.
        </motion.p>
      </div>

      {/* Bottom Left - Location */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="absolute bottom-6 left-4 sm:bottom-10 sm:left-8 md:bottom-12 md:left-16 flex flex-col items-center text-center"
      >
        <div className="w-8 h-8 rounded-full border border-emerald-500/50 flex items-center justify-center mb-3">
          <MapPin className="w-4 h-4 text-emerald-500" />
        </div>
        <p
          className="text-[0.7rem] tracking-[0.2em] text-white uppercase"
          style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
        >
          Based in Pune,
        </p>
        <p
          className="text-[0.65rem] tracking-[0.15em] text-gray-500 uppercase"
          style={{ fontFamily: "'Inter', sans-serif", fontWeight: 400 }}
        >
          India
        </p>
      </motion.div>

      {/* Bottom Right - Role */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="absolute bottom-6 right-4 sm:bottom-10 sm:right-8 md:bottom-12 md:right-16 flex flex-col items-center text-center"
      >
        <div className="w-8 h-8 rounded-full border border-cyan-500/50 flex items-center justify-center mb-3">
          <Layers className="w-4 h-4 text-cyan-500" />
        </div>
        <p
          className="text-[0.7rem] tracking-[0.2em] text-white uppercase"
          style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
        >
          Full Stack Dev,
        </p>
        <p
          className="text-[0.65rem] tracking-[0.15em] text-gray-500 uppercase"
          style={{ fontFamily: "'Inter', sans-serif", fontWeight: 400 }}
        >
          & Designer
        </p>
      </motion.div>

      {/* Subtle gradient overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20 pointer-events-none" />
    </section>
  );
};

export default Hero;
