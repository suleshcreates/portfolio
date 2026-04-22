import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Github, Linkedin, Instagram, ArrowUp, Terminal, Code2, Braces, Database, Server, Cpu } from 'lucide-react';

const Footer = () => {
    const currentYear = new Date().getFullYear();
    const footerRef = useRef<HTMLElement>(null);
    const [currentTime, setCurrentTime] = useState(new Date());

    // Live clock
    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    // Scroll-linked parallax for the giant text
    const { scrollYProgress } = useScroll({
        target: footerRef,
        offset: ["start end", "end end"],
    });
    const xLeft = useTransform(scrollYProgress, [0, 1], [-200, 0]);
    const xRight = useTransform(scrollYProgress, [0, 1], [200, 0]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1]);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const navLinks = [
        { label: 'Home', href: '#home' },
        { label: 'About', href: '#about' },
        { label: 'Work', href: '#projects' },
        { label: 'Blogs', href: '#home' },
        { label: 'Contact', href: '#contact' },
    ];

    const socials = [
        { icon: <Github className="w-5 h-5" />, href: 'https://github.com/suleshcreates', label: 'GitHub' },
        { icon: <Linkedin className="w-5 h-5" />, href: 'https://www.linkedin.com/in/suleshcreates', label: 'LinkedIn' },
        { icon: <Instagram className="w-5 h-5" />, href: 'https://www.instagram.com/sulesh_25_11?utm_source=qr', label: 'Instagram' },
    ];

    const techIcons = [Terminal, Code2, Braces, Database, Server, Cpu];

    const timeStr = currentTime.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
    });

    return (
        <footer ref={footerRef} className="relative pt-0 pb-0 bg-[#0a0a0a] overflow-hidden">

            {/* === GIANT SCROLLING NAME REVEAL === */}
            <div className="relative py-24 overflow-hidden">
                {/* Background grid */}
                <div
                    className="absolute inset-0 pointer-events-none opacity-[0.02]"
                    style={{
                        backgroundImage: `linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)`,
                        backgroundSize: '80px 80px',
                    }}
                />

                {/* Ambient glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
                    style={{ background: 'radial-gradient(circle, rgba(6,182,212,0.06) 0%, transparent 60%)' }}
                />

                {/* The Giant Name — Parallax reveal */}
                <motion.div style={{ opacity }} className="relative text-center px-4">
                    <motion.h2
                        style={{ x: xLeft }}
                        className="text-[clamp(3rem,12vw,10rem)] font-black text-white/[0.03] leading-none tracking-tighter select-none"
                    >
                        SULESH
                    </motion.h2>
                    <motion.h2
                        style={{ x: xRight }}
                        className="text-[clamp(3rem,12vw,10rem)] font-black leading-none tracking-tighter select-none italic"
                    >
                        <span
                            className="bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-amber-500/10 bg-clip-text text-transparent"
                            style={{ fontFamily: "'Playfair Display', serif" }}
                        >
                            WAGHMARE
                        </span>
                    </motion.h2>

                    {/* Centered tagline over the name */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3, duration: 0.6 }}
                            className="text-center pointer-events-auto"
                        >
                            <div className="flex items-center justify-center gap-3 mb-3">
                                <div className="h-[1px] w-10 bg-gradient-to-r from-transparent to-cyan-500/40" />
                                <span className="text-[10px] tracking-[0.3em] uppercase text-cyan-400/60" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                                    Full Stack Developer
                                </span>
                                <div className="h-[1px] w-10 bg-gradient-to-l from-transparent to-cyan-500/40" />
                            </div>
                            <p className="text-gray-500 text-sm max-w-md mx-auto leading-relaxed" style={{ fontFamily: "'Manrope', sans-serif" }}>
                                Building digital architectures with precision,
                                <span className="italic text-gray-400" style={{ fontFamily: "'Playfair Display', serif" }}> soul</span>, and purpose.
                            </p>
                        </motion.div>
                    </div>
                </motion.div>
            </div>

            {/* === MAIN FOOTER CONTENT === */}
            <div className="relative border-t border-white/[0.06]">
                <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-12">

                        {/* Left: Brand + Socials */}
                        <div className="md:col-span-4 space-y-6">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center border border-white/[0.06]">
                                    <Terminal className="w-5 h-5 text-cyan-400" />
                                </div>
                                <div>
                                    <h3 className="text-white font-bold text-lg tracking-wide">SULESH<span className="text-cyan-400">.</span></h3>
                                    <p className="text-[10px] tracking-[0.15em] text-gray-600 uppercase" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                                        Since 2023
                                    </p>
                                </div>
                            </div>

                            <p className="text-gray-500 text-sm leading-relaxed max-w-xs" style={{ fontFamily: "'Manrope', sans-serif" }}>
                                Crafting immersive digital products with a focus on clean architecture and human-centric design.
                            </p>

                            {/* Social Links */}
                            <div className="flex items-center gap-3">
                                {socials.map((social) => (
                                    <motion.a
                                        key={social.label}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        whileHover={{ y: -3 }}
                                        className="w-10 h-10 rounded-xl flex items-center justify-center text-gray-600 hover:text-white transition-all duration-300"
                                        style={{
                                            background: 'rgba(255,255,255,0.03)',
                                            border: '1px solid rgba(61,73,76,0.15)',
                                        }}
                                    >
                                        {social.icon}
                                    </motion.a>
                                ))}
                            </div>
                        </div>

                        {/* Center: Navigation */}
                        <div className="md:col-span-3 md:col-start-6">
                            <h4 className="text-[10px] tracking-[0.2em] uppercase text-gray-600 mb-5 font-medium" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                                Navigation
                            </h4>
                            <ul className="space-y-3">
                                {navLinks.map((link) => (
                                    <li key={link.label}>
                                        <a
                                            href={link.href}
                                            className="text-gray-500 hover:text-white transition-all duration-300 text-sm font-medium flex items-center gap-2.5 group"
                                            style={{ fontFamily: "'Manrope', sans-serif" }}
                                        >
                                            <div className="w-0 h-[1px] bg-cyan-400 group-hover:w-4 transition-all duration-300" />
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Right: Live Status + Back to Top */}
                        <div className="md:col-span-3 md:col-start-10 space-y-6">
                            <h4 className="text-[10px] tracking-[0.2em] uppercase text-gray-600 mb-5 font-medium" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                                Status
                            </h4>

                            {/* Live Clock Widget */}
                            <div
                                className="p-4 rounded-2xl"
                                style={{
                                    background: 'rgba(255,255,255,0.02)',
                                    border: '1px solid rgba(61,73,76,0.12)',
                                }}
                            >
                                <div className="flex items-center gap-2 mb-3">
                                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                                    <span className="text-[10px] tracking-[0.15em] uppercase text-emerald-400/80" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                                        Available
                                    </span>
                                </div>
                                <div className="font-mono text-2xl text-white/90 tracking-wider mb-1" style={{ fontFamily: "'Space Grotesk', monospace" }}>
                                    {timeStr}
                                </div>
                                <p className="text-[10px] text-gray-600 tracking-[0.1em] uppercase" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                                    IST • Pune, India
                                </p>
                            </div>

                            {/* Back to Top */}
                            <motion.button
                                onClick={scrollToTop}
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.97 }}
                                className="w-full py-3 px-4 rounded-xl flex items-center justify-center gap-2 group cursor-pointer transition-all duration-300"
                                style={{
                                    background: 'rgba(255,255,255,0.03)',
                                    border: '1px solid rgba(61,73,76,0.12)',
                                }}
                            >
                                <span className="text-[10px] tracking-[0.2em] uppercase text-gray-500 group-hover:text-white transition-colors font-medium" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                                    Back to Top
                                </span>
                                <div className="w-6 h-6 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:border-white transition-all duration-300">
                                    <ArrowUp className="w-3 h-3 text-gray-500 group-hover:text-black transition-colors" />
                                </div>
                            </motion.button>
                        </div>
                    </div>
                </div>
            </div>

            {/* === BOTTOM BAR === */}
            <div className="border-t border-white/[0.04]">
                <div className="max-w-7xl mx-auto px-4 md:px-8 py-6">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        {/* Copyright */}
                        <p className="text-gray-700 text-xs tracking-wider" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                            © {currentYear} Sulesh Waghmare. All rights reserved.
                        </p>

                        {/* Scrolling Tech Stack Marquee */}
                        <div className="flex items-center gap-6 overflow-hidden">
                            <div className="flex items-center gap-4 animate-marquee">
                                {['React', 'TypeScript', 'Node.js', 'Supabase', 'Tailwind', 'Framer Motion'].map((tech, i) => (
                                    <span key={tech} className="text-[10px] tracking-[0.1em] uppercase text-gray-700 whitespace-nowrap flex items-center gap-1.5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                                        <span className="w-1 h-1 rounded-full bg-gray-800" />
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Built by */}
                        <div className="flex items-center gap-2 text-xs text-gray-700" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                            <span className="tracking-wider">Designed & Built by</span>
                            <span className="text-white/60 font-medium tracking-wider">Sulesh Waghmare</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
