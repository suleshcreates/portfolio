import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ExternalLink, Briefcase, TrendingUp, Zap, Server } from 'lucide-react';
import { Link } from 'react-router-dom';
import CTA from '../components/CTA';
import CaseStudyModal, { CaseStudy } from '../components/CaseStudyModal';

const FreelancePage = () => {
  const [selectedProject, setSelectedProject] = useState<CaseStudy | null>(null);
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const caseStudies: CaseStudy[] = [
    {
      id: "hk-official-study-hub",
      title: "HK Official Study Hub",
      clientType: "Creator Platform",
      impactStatement: "Production-grade platform empowering an educational YouTuber to securely sell engineering notes.",
      problem: "An educational YouTuber for SPPU engineering students struggled to monetize her study notes on Telegram. The process was entirely manual, highly insecure, and difficult to scale, leading to rampant content piracy and significant revenue loss.",
      solution: "Engineered a fully production-grade e-commerce platform. It features secure user authentication, automated payment processing, encrypted document access to prevent unauthorized sharing, and a comprehensive admin dashboard for managing users, sales, and content.",
      impact: "Successfully automated her entire sales pipeline and drastically reduced content theft, allowing her to reclaim hours previously spent manually verifying Telegram payments.",
      improvements: "Introduce automated subscription tiers and integrated video streaming for premium courses.",
      tech: ["React", "Node.js", "Express", "Tailwind CSS"],
      liveLink: "https://hkofficial.in/",
      images: [
        "/projects/hk-official/2.png",
        "/projects/hk-official/1.png",
        "/projects/hk-official/3.png",
        "/projects/hk-official/4.png"
      ]
    },
    {
      id: "gov-exams",
      title: "GovExams",
      clientType: "EdTech Platform",
      impactStatement: "Comprehensive live exam engine and management dashboard for government exam aspirants.",
      problem: "An educational YouTuber needed a professional platform to sell mock exams to students preparing for government posts. Existing solutions were either too expensive, lacked multi-language support, or didn't offer a realistic exam engine experience.",
      solution: "Developed a custom live exam engine tailored for MCQ formats, featuring live score tracking, multi-language support, secure authentication, and automated payments. The platform also includes a robust admin dashboard for managing exam bundles, users, and overall performance metrics.",
      impact: "Provided a highly realistic exam experience for aspirants while automating the creator's sales pipeline and administrative overhead.",
      improvements: "Implement detailed performance analytics to help students identify weak subject areas over multiple mock exams.",
      tech: ["React", "Node.js", "Express", "Tailwind CSS"],
      liveLink: "https://govexam.info/",
      images: [
        "/projects/govexams/1.png",
        "/projects/govexams/2.png",
        "/projects/govexams/3.png",
        "/projects/govexams/4.png",
        "/projects/govexams/5.png",
        "/projects/govexams/6.png"
      ]
    },
    {
      id: "voltstore",
      title: "VoltStore",
      clientType: "B2B SaaS",
      impactStatement: "AI-based inventory management system for local electrical shops.",
      problem: "Local electrical shops struggle with managing complex inventory, tracking daily sales, and analyzing fast-moving vs. dead stock. Traditional ledger books or clunky desktop software lead to stockouts, lost revenue, and hours wasted on manual billing and reporting.",
      solution: "Developed an intuitive, cloud-based inventory and POS system tailored for electrical retailers. It features an integrated AI Assistant that shop owners can chat with to instantly check stock levels, get reorder suggestions, and analyze sales trends. The system automates billing, tracks customer history, and generates weekly sales reports.",
      impact: "Reduced billing time by 60% and eliminated stockouts for high-demand items through automated alerts. Shop owners now rely on the AI assistant instead of manual spreadsheet analysis.",
      improvements: "Implement barcode scanning integration for even faster POS checkout.",
      tech: ["React", "supabase", "Tailwind CSS", "Node" ],
      liveLink: "https://voltstore-7387d.web.app/",
      images: [
        "/projects/voltstore/1.png",
        "/projects/voltstore/2.png",
        "/projects/voltstore/3.png",
        "/projects/voltstore/4.png",
        "/projects/voltstore/5.png",
        "/projects/voltstore/6.png",
        "/projects/voltstore/7.png",
        "/projects/voltstore/8.png"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-orange-500/30 overflow-hidden relative">
      
      {/* Background Noise & Static Glow */}
      <div 
        className="fixed inset-0 opacity-20 pointer-events-none z-0" 
        style={{ backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")' }}
      />
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-white/5 rounded-full blur-[150px] pointer-events-none z-0" />

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 p-6 flex justify-between items-center mix-blend-difference">
        <Link to="/" className="text-xl font-bold tracking-tight hover:opacity-70 transition-opacity">
          Sulesh
        </Link>
        <Link to="/" className="flex items-center gap-2 text-sm font-medium text-gray-400 hover:text-white transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>
      </nav>

      <main className="relative z-10">
        
        {/* Header */}
        <div className="max-w-3xl mb-24 px-6 md:px-12 lg:px-24 pt-32 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111] border border-white/5 mb-8">
              <Briefcase className="w-3.5 h-3.5 text-orange-400" />
              <span className="text-xs font-medium tracking-wide text-gray-400 uppercase" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Client Projects</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6 tracking-tight" style={{ fontFamily: "'Manrope', sans-serif" }}>
              Work That <br/>
              <span className="italic text-orange-400 font-serif">Delivered Results.</span>
            </h1>
            <p className="text-lg text-gray-400 leading-relaxed" style={{ fontFamily: "'Manrope', sans-serif" }}>
              A showcase of custom solutions built for businesses and startups. Focused entirely on solving painful bottlenecks, automating workflows, and driving measurable growth.
            </p>
          </motion.div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
          {caseStudies.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              onClick={() => setSelectedProject(project)}
              className="group relative rounded-[2rem] bg-[#050505] border border-white/5 hover:border-white/10 transition-all duration-500 flex flex-col h-full cursor-pointer overflow-hidden shadow-2xl"
            >
              {/* Elegant Top Inner Border Highlight */}
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

              {/* Soft Radial Gradient Background on Hover */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-orange-500/10 via-[#050505]/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-0 pointer-events-none" />
              
              {/* Thumbnail taking full top width */}
              {project.images && project.images.length > 0 && (
                <div className="w-full aspect-[16/10] relative overflow-hidden bg-[#0a0a0a] z-10 border-b border-white/5">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent z-10" />
                  <img 
                    src={project.images[0]} 
                    alt={project.title} 
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-1000 relative z-0 opacity-70 group-hover:opacity-100"
                  />
                  {/* Floating Client Tag overlaying the image bottom-left */}
                  <div className="absolute bottom-4 left-6 z-20">
                    <div className="px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[9px] uppercase tracking-[0.2em] text-gray-300 font-bold shadow-xl">
                      {project.clientType}
                    </div>
                  </div>
                  {/* Link Icon Top Right */}
                  <div className="absolute top-5 right-5 z-20">
                    <div className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-gray-400 group-hover:text-white group-hover:bg-orange-500/20 group-hover:border-orange-500/50 transition-all duration-500">
                      <ExternalLink className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              )}

              <div className="relative z-10 flex flex-col flex-grow p-8 pt-8">
                {/* Title */}
                <h3 className="text-2xl font-bold text-white mb-3 leading-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-orange-300 group-hover:to-orange-600 transition-all duration-500" style={{ fontFamily: "'Manrope', sans-serif" }}>
                  {project.title}
                </h3>
                
                {/* Impact Statement */}
                <p className="text-gray-400 text-sm leading-relaxed mb-8 flex-grow" style={{ fontFamily: "'Manrope', sans-serif" }}>
                  {project.impactStatement}
                </p>

                {/* Tech Stack & Action Arrow */}
                <div className="pt-6 border-t border-white/5 group-hover:border-white/10 transition-colors mt-auto flex items-center justify-between">
                  <div className="flex flex-wrap items-center gap-2">
                    {project.tech.slice(0, 3).map(tech => (
                      <span key={tech} className="text-[10px] text-gray-400 font-mono bg-[#111] border border-white/5 px-2.5 py-1 rounded-md">
                        {tech}
                      </span>
                    ))}
                    {project.tech.length > 3 && (
                      <span className="text-[10px] text-gray-500 font-mono px-1 py-1">
                        +{project.tech.length - 3}
                      </span>
                    )}
                  </div>
                  
                  {/* Arrow Action Button */}
                  <div className="w-8 h-8 shrink-0 rounded-full bg-[#111] border border-white/5 flex items-center justify-center text-gray-400 group-hover:bg-white group-hover:text-black transition-all duration-500">
                    <ArrowRight className="w-3.5 h-3.5 group-hover:-rotate-45 transition-transform duration-500" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Modal Overlay */}
        <CaseStudyModal project={selectedProject} onClose={() => setSelectedProject(null)} />

        {/* CTA */}
        <CTA />

      </main>
    </div>
  );
};

export default FreelancePage;
