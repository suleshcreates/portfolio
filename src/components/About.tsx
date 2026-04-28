import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Linkedin, Github, Instagram, MapPin, ArrowUpRight, Sparkles, Check, Copy } from 'lucide-react';
import LuxuryWatch from '@/components/ui/analog-clock';
import { ThreeDPhotoCarousel } from '@/components/ui/three-d-carousel';
import RotatingEarth from '@/components/ui/globe';
import { useIsMobile } from '@/hooks/use-mobile';

const baseUrl = import.meta.env.BASE_URL;

// Profile images for the carousel
const profileImages = [
  `${baseUrl}about-me2.jpeg`,
  `${baseUrl}about-me.jpg`,
  `${baseUrl}about-me3.jpeg`,
  `${baseUrl}about-me4.jpeg`,
  `${baseUrl}about-me5.jpeg`,
];

const BentoCard = ({
  children,
  className = '',
  delay = 0
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
    className={`rounded-3xl bg-[#0a0a0a] border border-white/10 p-6 ${className}`}
  >
    {children}
  </motion.div>
);

const About = () => {
  const [emailCopied, setEmailCopied] = useState(false);
  const isMobile = useIsMobile();
  const prefersReducedMotion = useReducedMotion();
  const useLightweightVisuals = isMobile || prefersReducedMotion;
  const currentTime = new Date();
  const timeString = currentTime.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  }).toLowerCase();

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('suleshcreates@gmail.com');
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2000);
  };

  return (
    <section id="about" className="relative py-20 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5 auto-rows-auto">

          {/* Profile Card - Large */}
          <BentoCard className="lg:row-span-2 flex flex-col items-center overflow-hidden !p-5" delay={0}>
            {/* Name */}
            <div className="text-center mb-2 w-full">
              <h2 className="text-2xl md:text-3xl font-bold">
                <span className="text-white">Sulesh</span>{' '}
                <span
                  className="italic bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 bg-clip-text text-transparent"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Waghmare
                </span>
              </h2>
            </div>

            {/* Location */}
            <div className="flex items-center gap-2 text-gray-500 text-xs mb-3">
              <div className="w-4 h-4 rounded-full border border-gray-500 flex items-center justify-center">
                <MapPin className="w-2.5 h-2.5" />
              </div>
              <span className="uppercase tracking-wider">Pune, IN • {timeString.toUpperCase()}</span>
            </div>

            {/* 3D Image Carousel */}
            <div className="flex-1 w-full min-h-[280px] -my-7">
              {useLightweightVisuals ? (
                <div className="relative mx-auto h-full min-h-[280px] w-full max-w-[240px] overflow-hidden rounded-[2rem] border border-white/10 bg-white/5">
                  <img
                    src={profileImages[1]}
                    alt="Sulesh Waghmare"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                </div>
              ) : (
                <ThreeDPhotoCarousel images={profileImages} />
              )}
            </div>

            {/* Social Links - Centered */}
            <div className="flex justify-center gap-6 w-full">
              <a
                href="https://www.linkedin.com/in/suleshcreates"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-white transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://github.com/suleshcreates"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-white transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/sulesh_25_11?utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-white transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </BentoCard>

          {/* Merged Center Card with Watch Notch */}
          <div className="lg:col-span-2 lg:row-span-2 relative flex flex-col">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="relative flex-1 rounded-3xl bg-[#0a0a0a] border border-white/10 p-6 flex flex-col overflow-hidden"
            >
              {/* Header Row */}
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-xs font-medium tracking-[0.2em] text-gray-400 uppercase">Full Stack Developer</span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium tracking-[0.2em] text-gray-500 uppercase">Engineering Mindset</span>
                  <Sparkles className="w-3 h-3 text-gray-500" />
                </div>
              </div>

              {/* Content with Clock Centered */}
              <div className="flex-1 relative flex flex-col">
                {/* Top row: Title left, Tags right */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  {/* Left: Title */}
                  <div className="md:col-span-1">
                    <h3 className="text-2xl md:text-3xl font-bold text-white leading-tight mb-1">
                      Reliable apps.
                    </h3>
                    <h3 className="text-2xl md:text-3xl italic text-gray-500 font-serif leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
                      built end to end.
                    </h3>
                  </div>

                  {/* Center: Clock */}
                  <div className="md:col-span-1 flex justify-center items-center">
                    <div className="relative">
                      <div className="absolute inset-[-4px] rounded-full border border-white/10 pointer-events-none" />
                      <LuxuryWatch size={isMobile ? 128 : 160} />
                    </div>
                  </div>

                  {/* Right: Tags */}
                  <div className="md:col-span-1 flex flex-col items-end text-right">
                    <div className="flex flex-wrap justify-end gap-2 mb-3">
                      {['React UI', 'API Design', 'Databases', 'Deployment'].map((tag, i) => (
                        <span
                          key={tag}
                          className={`px-3 py-1.5 rounded-full text-[11px] font-medium transition-colors ${i === 0
                            ? 'bg-white/10 text-white border border-white/20'
                            : 'border border-white/5 text-gray-500 hover:border-white/10'
                            }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h4 className="text-white text-sm font-bold mb-1">Product-Focused Engineering</h4>
                  </div>
                </div>

                {/* Bottom row: Description left, Philosophy right */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-auto">
                  <p className="text-gray-400 text-xs md:text-sm leading-relaxed max-w-xs">
                    I build polished user interfaces, dependable APIs, and database-driven products that are fast, maintainable, and ready for real users.
                  </p>
                  <p className="text-gray-500 text-xs md:text-sm leading-relaxed text-right max-w-xs ml-auto">
                    From schema design to responsive interfaces, I turn ideas into production-ready full-stack experiences.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Contact Card - Replaces Timezone Section */}
          <BentoCard className="lg:row-span-2 flex flex-col justify-between !p-5" delay={0.3}>
            {/* Header */}
            <div className="flex justify-between items-start mb-6">
              {/* Animated Circle Icon */}
              <div className="relative w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden group">
                <div className="absolute inset-0 bg-white/5 scale-0 group-hover:scale-100 transition-transform duration-500 rounded-full" />
                <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                <div className="absolute inset-0 border border-white/20 rounded-full scale-[0.6]" />
              </div>

              {/* Available Badge */}
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                <span className="text-xs font-medium text-white/90">Available for work</span>
              </div>
            </div>

            {/* Main Title */}
            <div className="mb-8">
              <h3 className="text-3xl font-black text-white leading-[0.9] tracking-tight mb-2">
                LET'S SHIP<br />SOMETHING
              </h3>
              <p className="text-2xl italic text-white/40 font-serif" style={{ fontFamily: "'Playfair Display', serif" }}>
                recruiters remember.
              </p>
            </div>

            {/* Email Section with Copy Functionality */}
            <div className="mb-8 group cursor-pointer" onClick={handleCopyEmail}>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-6 h-6 rounded-md border border-white/20 flex items-center justify-center bg-white/5 group-hover:bg-white/10 transition-colors shrink-0">
                  <AnimatePresence mode="wait">
                    {emailCopied ? (
                      <motion.div key="check" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                        <Check className="w-3 h-3 text-emerald-400" />
                      </motion.div>
                    ) : (
                      <motion.div key="at" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                        <Copy className="w-3 h-3 text-white" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                <div className="relative overflow-hidden min-w-0">
                  <p className="text-base md:text-lg italic text-white font-serif transition-colors truncate" style={{ fontFamily: "'Playfair Display', serif" }}>
                    suleshcreates@gmail.com
                  </p>
                  {/* Hover Underline Effect */}
                  <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-pink-500 to-amber-500 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
                </div>
              </div>
              <AnimatePresence mode="wait">
                {emailCopied ? (
                  <motion.p
                    key="copied"
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    className="text-[10px] tracking-[0.2em] uppercase text-emerald-400 font-medium pl-9"
                  >
                    ✓ Copied to clipboard!
                  </motion.p>
                ) : (
                  <motion.p
                    key="tap"
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    className="text-[10px] tracking-[0.2em] uppercase text-white/30 font-medium pl-9 group-hover:text-white/50 transition-colors"
                  >
                    Tap to copy email
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            {/* Connect Button */}
            <button
              onClick={() => {
                const element = document.getElementById('contact');
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group w-full py-3 px-5 rounded-full bg-white text-black font-bold text-sm tracking-wide flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
            >
              CONNECT NOW
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:rotate-45" />
            </button>
          </BentoCard>

          {/* Row 3: Available Globally & Founder Cards */}

          {/* Available Globally Card */}
          <BentoCard className="lg:col-span-2 flex flex-col overflow-hidden relative min-h-[300px]" delay={0.4}>
            <div className="relative z-10 p-6 flex flex-col h-full">
              <div className="mb-4">
                <p className="text-gray-500 text-xs tracking-widest uppercase mb-2">AVAILABLE GLOBALLY</p>
                <h3 className="text-2xl font-bold text-white leading-tight">
                  Remote-ready and<br />team focused
                </h3>
              </div>

              {/* Globe Visualization */}
              {/* Globe Visualization */}
              {useLightweightVisuals ? (
                <div className="absolute inset-x-0 bottom-0 top-16 pointer-events-none overflow-hidden">
                  <div className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-[radial-gradient(circle,_rgba(255,255,255,0.08)_0%,_rgba(255,255,255,0.03)_45%,_transparent_75%)]" />
                  <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/5" />
                </div>
              ) : (
                <div className="absolute left-[-30%] bottom-[-30%] w-[100%] h-[120%] pointer-events-none opacity-100 mix-blend-screen">
                  <RotatingEarth width={550} height={550} className="" />
                </div>
              )}

              {/* Timezone Buttons */}
              <div className="ml-auto mt-auto flex flex-col gap-3 z-20">
                <button className="px-4 py-2 rounded-full border border-white/10 bg-black/50 text-gray-400 text-xs font-medium hover:bg-white/10 hover:text-white transition-colors text-right">
                  GB UK
                </button>
                <button className="px-4 py-2 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-500 text-xs font-medium text-right">
                  IN India
                </button>
                <button className="px-4 py-2 rounded-full border border-white/10 bg-black/50 text-gray-400 text-xs font-medium hover:bg-white/10 hover:text-white transition-colors text-right">
                  US USA
                </button>
              </div>

              {/* Location Indicator */}
              <div className="absolute bottom-6 right-36 flex flex-col items-end opacity-50">
                <div className="flex items-center gap-2 text-gray-500 mb-1">
                  <MapPin className="w-3 h-3" />
                  <span className="text-[10px] tracking-widest uppercase">REMOTE</span>
                </div>
                <span className="text-white font-bold text-sm">India</span>
              </div>
            </div>
          </BentoCard>

          {/* Recruiter Snapshot Card */}
          <BentoCard className="lg:col-span-2 flex flex-col overflow-hidden relative min-h-[300px] !p-0" delay={0.45}>
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] to-[#111]" />

            <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/10 blur-3xl rounded-full" />
            <div className="absolute bottom-0 left-0 w-52 h-52 bg-purple-500/10 blur-3xl rounded-full" />

            <div className="relative z-10 p-5 h-full flex flex-col justify-between gap-4">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-5">
                <div className="max-w-md">
                  <p className="text-gray-500 text-[10px] tracking-[0.25em] uppercase mb-2">Recruiter Snapshot</p>
                  <h3 className="text-2xl md:text-3xl font-black text-white leading-tight mb-3">
                    I turn product ideas into full-stack systems recruiters can trust.
                  </h3>
                  <p className="text-gray-400 text-xs md:text-sm leading-relaxed">
                    Clean React interfaces, reliable backend flows, practical database design, and deployment-ready execution from one developer.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 min-w-0 md:min-w-[210px]">
                  {[
                    ['01', 'Frontend Polish'],
                    ['02', 'API Logic'],
                    ['03', 'Data Modeling'],
                    ['04', 'Launch Ready']
                  ].map(([number, label]) => (
                    <motion.div
                      key={label}
                      whileHover={{ y: -4, scale: 1.03 }}
                      className="rounded-2xl border border-white/10 bg-white/[0.04] p-3"
                    >
                      <div className="text-amber-400 text-xs font-bold mb-1">{number}</div>
                      <div className="text-white text-xs font-semibold leading-tight">{label}</div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-black/60 overflow-hidden shadow-2xl shadow-black/40">
                <div className="flex items-center justify-between px-4 py-2 border-b border-white/10 bg-white/[0.03]">
                  <div className="flex gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="text-[9px] uppercase tracking-[0.2em] text-gray-500">candidate.profile.ts</span>
                </div>

                <div className="p-4 font-mono text-[11px] md:text-xs leading-6">
                  <p><span className="text-purple-400">const</span> <span className="text-amber-300">sulesh</span> = {'{'}</p>
                  <p className="pl-4"><span className="text-gray-500">role:</span> <span className="text-emerald-300">'Full Stack Developer'</span>,</p>
                  <p className="pl-4"><span className="text-gray-500">builds:</span> <span className="text-emerald-300">'React apps + APIs + databases'</span>,</p>
                  <p className="pl-4"><span className="text-gray-500">focus:</span> <span className="text-emerald-300">'usable, scalable, production-ready products'</span>,</p>
                  <p className="pl-4"><span className="text-gray-500">signal:</span> <span className="text-emerald-300">'owns the full delivery path'</span></p>
                  <p>{'}'}</p>
                </div>
              </div>
            </div>

          </BentoCard>
        </div>
      </div >
    </section >
  );
};

export default About;
