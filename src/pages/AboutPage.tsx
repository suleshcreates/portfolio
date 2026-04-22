import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Github, Linkedin, Instagram, Twitter, ArrowRight, ArrowLeft, Mail, Code2, Database, Brain, Globe, Layers, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import CTA from '../components/CTA';

const AboutPage = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const experiences = [
    {
      role: 'Freelance Full Stack Developer',
      period: 'Nov 2025 — Present',
      description: 'Building custom web applications, SaaS platforms, and AI tools for businesses. Focused on delivering high-performance, responsive, and visually stunning digital experiences.',
      tags: ['React', 'Node.js', 'Next.js', 'Tailwind']
    },
    {
      role: 'Degree in Computer Engineering',
      period: '2024 — 2027',
      description: 'Pursuing a degree in Computer Engineering. Deep diving into advanced algorithms, data structures, and software engineering principles while applying them in real-world freelance projects.',
      tags: ['Algorithms', 'System Design', 'Databases']
    },
    {
      role: 'Diploma in Computer Engineering',
      period: '2020 — 2023',
      description: 'Completed a Diploma in Computer Engineering at Puranmal Lahoti Government Polytechnic Latur, Maharashtra. Built a strong foundational understanding of computer science and technical problem-solving.',
      tags: ['Computer Science', 'Foundations', 'Programming']
    }
  ];

  const skillGroups = [
    {
      title: 'Frontend',
      icon: <Globe className="w-5 h-5" />,
      skills: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Three.js']
    },
    {
      title: 'Backend',
      icon: <Database className="w-5 h-5" />,
      skills: ['Node.js', 'Express', 'Python', 'FastAPI', 'MongoDB', 'PostgreSQL', 'Supabase']
    },
    {
      title: 'AI & Tools',
      icon: <Brain className="w-5 h-5" />,
      skills: ['OpenAI', 'LangChain', 'Git/GitHub', 'Docker', 'Vercel', 'Figma']
    }
  ];

  const workflow = [
    { title: 'Understand', desc: 'Deep dive into the core problem and user needs before writing a single line of code.' },
    { title: 'Architect', desc: 'Design scalable systems and intuitive UIs that balance performance with aesthetics.' },
    { title: 'Build', desc: 'Write clean, maintainable code with rapid iterations and constant communication.' },
    { title: 'Deliver', desc: 'Deploy robust solutions that create immediate impact and value.' }
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-orange-500/30 overflow-hidden relative">
      
      {/* Dynamic Background Noise & Glows */}
      <div 
        className="fixed inset-0 opacity-20 pointer-events-none z-0" 
        style={{ backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")' }}
      />
      <div 
        className="fixed top-0 left-0 w-[800px] h-[800px] bg-white/5 rounded-full blur-[120px] pointer-events-none transition-transform duration-1000 ease-out"
        style={{ transform: `translate(${mousePos.x - 400}px, ${mousePos.y - 400}px)` }}
      />
      
      {/* Progress Bar */}
      <motion.div
        style={{ scaleX, transformOrigin: '0%' }}
        className="fixed top-0 left-0 right-0 h-[2px] z-[100] bg-orange-500"
      />

      {/* Navbar (Minimal for About Page) */}
      <nav className="fixed top-0 left-0 right-0 z-50 p-6 flex justify-between items-center mix-blend-difference">
        <Link to="/" className="text-xl font-bold tracking-tight hover:opacity-70 transition-opacity">
          Sulesh
        </Link>
        <Link to="/" className="flex items-center gap-2 text-sm font-medium text-gray-400 hover:text-white transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>
      </nav>

      <main className="relative z-10">
        {/* 1. HERO SECTION */}
        <section className="min-h-[90vh] flex items-center justify-center pt-20 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto text-center">
          <div className="flex flex-col items-center max-w-3xl">
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111] border border-white/5 mb-8">
                <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
                <span className="text-xs font-medium tracking-wide text-gray-400 uppercase" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Available for freelance work</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6 tracking-tight" style={{ fontFamily: "'Manrope', sans-serif" }}>
                I'm Sulesh, a<br />
                <span className="text-white relative inline-block mt-2">
                  creative developer
                  <motion.div 
                    initial={{ scaleX: 0 }} 
                    animate={{ scaleX: 1 }} 
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="absolute -bottom-2 left-0 right-0 h-[3px] bg-orange-500 origin-center"
                  />
                </span>
              </h1>
              
              <p className="text-lg md:text-xl text-gray-400 leading-relaxed mb-10 max-w-2xl mx-auto" style={{ fontFamily: "'Manrope', sans-serif" }}>
                I don't just write code — I build digital solutions that solve real problems. Blending sleek aesthetics with robust engineering to create platforms people love to use.
              </p>
              
              <div className="flex justify-center items-center gap-4">
                <a href="https://github.com/suleshcreates" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center bg-[#111] hover:bg-white/5 hover:border-white/20 transition-all text-gray-400 hover:text-white">
                  <Github className="w-5 h-5" />
                </a>
                <a href="https://www.linkedin.com/in/suleshcreates" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center bg-[#111] hover:bg-white/5 hover:border-white/20 transition-all text-gray-400 hover:text-white">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="https://www.instagram.com/sulesh_25_11?utm_source=qr" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center bg-[#111] hover:bg-white/5 hover:border-white/20 transition-all text-gray-400 hover:text-pink-400">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="mailto:suleshcreates@gmail.com" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center bg-[#111] hover:bg-white/5 hover:border-white/20 transition-all text-gray-400 hover:text-cyan-400">
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 2. STORY SECTION */}
        <section className="py-24 px-6 md:px-12 max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="prose prose-invert prose-lg"
            style={{ fontFamily: "'Manrope', sans-serif" }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-8 flex items-center gap-4">
              <Sparkles className="w-8 h-8 text-orange-400" /> 
              My Journey
            </h2>
            <div className="space-y-6 text-gray-400 leading-relaxed">
              <p>
                I didn't start coding just to learn syntax. I started because I saw software as a superpower — a way to build tools that can automate the boring stuff, connect people, and solve genuine business bottlenecks.
              </p>
              <p>
                As a Computer Science student, I'm deeply rooted in the fundamentals. But as a freelance developer, my focus is purely on <strong className="text-white">impact</strong>. Whether it's building a SaaS dashboard for a startup, creating AI tools like Brain Bazaar, or developing digital infrastructure for local businesses, I treat every project as if it were my own.
              </p>
              <p>
                My mindset? <strong className="text-white tracking-wide">Learn relentlessly. Build beautifully. Solve effectively.</strong>
              </p>
            </div>
          </motion.div>
        </section>

        {/* 3. EXPERIENCE TIMELINE */}
        <section className="py-24 px-6 md:px-12 bg-black/40 border-y border-white/5 relative">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center" style={{ fontFamily: "'Manrope', sans-serif" }}>Experience</h2>
            
            <div className="relative">
              {/* Vertical Line */}
              <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-white/10 to-transparent transform md:-translate-x-1/2" />
              
              {experiences.map((exp, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: idx * 0.1 }}
                  className={`relative flex flex-col md:flex-row items-center gap-8 mb-16 ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                >
                  {/* Timeline Node */}
                  <div className="absolute left-[-4px] md:left-1/2 w-2 h-2 rounded-full bg-orange-400 transform md:-translate-x-1/2" />
                  
                  {/* Content Card */}
                  <div className="ml-8 md:ml-0 w-full md:w-1/2 p-6 rounded-2xl bg-[#0a0a0a] border border-white/5 hover:border-white/10 transition-colors group">
                    <span className="text-orange-400 text-xs font-mono tracking-widest mb-2 block uppercase">{exp.period}</span>
                    <h3 className="text-xl font-bold text-white mb-3" style={{ fontFamily: "'Manrope', sans-serif" }}>{exp.role}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed mb-6">{exp.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {exp.tags.map(tag => (
                        <span key={tag} className="px-2.5 py-1 text-[10px] uppercase tracking-wider text-gray-300 bg-white/5 border border-white/10 rounded-full">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  {/* Empty space for alternating layout */}
                  <div className="hidden md:block w-1/2" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. SKILLS & WORKFLOW */}
        <section className="py-24 px-6 md:px-12 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          {/* Tech Stack */}
          <div>
            <h2 className="text-3xl font-bold mb-10" style={{ fontFamily: "'Manrope', sans-serif" }}>Tech Arsenal</h2>
            <div className="space-y-8">
              {skillGroups.map((group, idx) => (
                <motion.div 
                  key={group.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <div className="flex items-center gap-3 mb-4 text-gray-300">
                    <div className="p-2 rounded-lg bg-white/5 border border-white/10">
                      {group.icon}
                    </div>
                    <h3 className="text-lg font-semibold" style={{ fontFamily: "'Manrope', sans-serif" }}>{group.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {group.skills.map(skill => (
                      <div 
                        key={skill} 
                        className="px-4 py-2 rounded-xl bg-[#111] border border-white/[0.08] text-sm text-gray-400 hover:text-white hover:border-white/30 transition-all cursor-default"
                      >
                        {skill}
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Workflow */}
          <div>
            <h2 className="text-3xl font-bold mb-10" style={{ fontFamily: "'Manrope', sans-serif" }}>How I Work</h2>
            <div className="relative border-l border-white/10 pl-8 space-y-10">
              {workflow.map((step, idx) => (
                <motion.div 
                  key={step.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="relative"
                >
                  <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-[#050505] border-[4px] border-white/20 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2" style={{ fontFamily: "'Manrope', sans-serif" }}>{step.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

        </section>

        {/* 5. CTA SECTION */}
        <CTA />
        
      </main>
    </div>
  );
};

export default AboutPage;
