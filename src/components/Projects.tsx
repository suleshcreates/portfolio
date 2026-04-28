import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Link } from 'react-router-dom';

// Project Data Entry Interface
interface Project {
    id: string;
    title: string;
    description: string;
    features: string[];
    techStack: { name: string; icon: string }[];
    color: string;
    gradient: string;
    uiTheme: string;
    link?: string;
    images?: {
        laptop: string;
        phone1: string;
        phone2: string;
    };
}

const projectsData: Project[] = [
    {
        id: 'hk-official',
        title: 'HK Official - Study Hub',
        description: 'An educational platform providing engineering notes, video lessons, and study resources for students.',
        link: 'https://hkofficial.in/',
        features: [
            'Semester-wise organized notes that cover every topic',
            'Video lessons and study resources',
            'Live doubt-solving sessions and exam guidance webinars'
        ],
        techStack: [
            { name: 'React', icon: '⚛️' },
            { name: 'TypeScript', icon: '📘' },
            { name: 'Vite', icon: '⚡' },
            { name: 'Tailwind CSS', icon: '🎨' },
            { name: 'shadcn/ui', icon: '🧩' },
            { name: 'React Query', icon: '🌊' },
            { name: 'Framer Motion', icon: '✨' }
        ],
        color: '#DC2626',
        gradient: 'from-red-600 to-red-900',
        uiTheme: 'red',
        images: {
            laptop: 'project%20images/hk-official/laptop.png',
            phone1: 'project%20images/hk-official/phone1.png',
            phone2: 'project%20images/hk-official/phone2.png'
        }
    },
    {
        id: 'old-portfolio',
        title: 'Old Portfolio',
        description: '🚀 A modern, responsive personal portfolio website built with React, TypeScript, and Tailwind CSS. Features a clean design with smooth animations, interactive floating background shapes, and a fully functional contact form with EmailJS integration.',
        features: [
            'Interactive floating background shapes & smooth scrolling',
            'Contact form with EmailJS integration & form validation',
            'Modern UI components with shadcn/ui & Radix UI primitives'
        ],
        techStack: [
            { name: 'React 18', icon: '⚛️' },
            { name: 'TypeScript', icon: '📘' },
            { name: 'Vite', icon: '⚡' },
            { name: 'Tailwind CSS', icon: '🎨' },
            { name: 'shadcn/ui', icon: '🧩' },
            { name: 'TanStack Query', icon: '🌊' },
            { name: 'Zod', icon: '�️' },
            { name: 'EmailJS', icon: '📧' }
        ],
        color: '#D32F2F',
        gradient: 'from-red-600 to-red-800',
        uiTheme: 'red',
        images: {
            laptop: 'project%20images/old-portfolio/Screenshot%202026-01-13%20202822.png',
            phone1: 'project%20images/old-portfolio/Screenshot%202026-01-13%20203158.png',
            phone2: 'project%20images/old-portfolio/Screenshot%202026-01-13%20203051.png'
        }
    },
    {
        id: 'dmlt-academy',
        title: 'DMLT Academy Exam Portal',
        description: 'A comprehensive online examination platform built for DMLT Academy with custom API authentication, bilingual support (English/Marathi), and real-time exam monitoring.',
        link: 'https://dmlt.in/',
        features: [
            'Custom API Authentication with secure sign-in',
            'Bilingual Support (English & Marathi) with 5 subjects',
            'Real-time camera monitoring during exams with instant results'
        ],
        techStack: [
            { name: 'React', icon: '⚛️' },
            { name: 'TypeScript', icon: '📘' },
            { name: 'Supabase', icon: '⚡' },
            { name: 'Tailwind CSS', icon: '🎨' },
            { name: 'Custom Auth API', icon: '🔐' },
            { name: 'EmailJS', icon: '�' }
        ],
        color: '#3B82F6',
        gradient: 'from-blue-500 to-blue-700',
        uiTheme: 'blue',
        images: {
            laptop: 'project%20images/dmlt-academy/laptop.png',
            phone1: 'project%20images/dmlt-academy/phone1.png',
            phone2: 'project%20images/dmlt-academy/phone2.png'
        }
    },
    {
        id: 'dimension',
        title: 'Dimension',
        description: 'AI-Powered Image-to-3D Model Generation Platform. Transform product photos into interactive 3D models with cutting-edge AI technology using TripoSR.',
        features: [
            'TripoSR AI Model for state-of-the-art image-to-3D conversion',
            'Interactive WebGL viewer with Three.js & React Three Fiber',
            'GPU-accelerated processing with real-time progress tracking'
        ],
        techStack: [
            { name: 'React', icon: '⚛️' },
            { name: 'TypeScript', icon: '📘' },
            { name: 'Three.js', icon: '🎮' },
            { name: 'FastAPI', icon: '🐍' },
            { name: 'TripoSR', icon: '🤖' },
            { name: 'Supabase', icon: '⚡' },
            { name: 'Tailwind CSS', icon: '🎨' }
        ],
        color: '#DC2626',
        gradient: 'from-red-600 to-red-900',
        uiTheme: 'red',
        images: {
            laptop: 'project%20images/dimension/laptop.png',
            phone1: 'project%20images/dimension/phone1.png',
            phone2: 'project%20images/dimension/phone2.png'
        },
        link: 'https://github.com/suleshcreates/dimension'
    }
];

// Helper to get tailwind colors based on theme
const getThemeColors = (theme: string) => {
    switch (theme) {
        case 'pink': return { bg: 'bg-[#E91E63]', accent: 'text-pink-500', border: 'border-pink-500/30', bar: 'bg-pink-500' };
        case 'red': return { bg: 'bg-[#D32F2F]', accent: 'text-red-500', border: 'border-red-500/30', bar: 'bg-red-500' };
        case 'orange': return { bg: 'bg-[#FF5722]', accent: 'text-orange-500', border: 'border-orange-500/30', bar: 'bg-orange-500' };
        case 'blue': return { bg: 'bg-[#2196F3]', accent: 'text-blue-500', border: 'border-blue-500/30', bar: 'bg-blue-500' };
        default: return { bg: 'bg-gray-800', accent: 'text-white', border: 'border-white/10', bar: 'bg-white' };
    }
};

const Projects = () => {
    const [activeProject, setActiveProject] = useState(0);
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start start", "end end"] });
    const animatedProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

    // Update active project based on intersection of visual blocks
    useEffect(() => {
        const handleScroll = () => {
            // Implementation logic relying on IntersectionObserver per visual block would be better
            // But for simplicity with scroll, we'll let the VisualBlock 'onInView' trigger the state update
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const currentData = projectsData[activeProject];
    const themeColors = getThemeColors(currentData.uiTheme);
    const baseUrl = import.meta.env.BASE_URL;

    return (
        <section id="projects" ref={containerRef} className="py-24 bg-black relative">
            <div className="max-w-7xl mx-auto px-4 md:px-8">

                {/* Section Header */}
                <div className="text-center mb-20">
                    <p className="text-gray-500 text-xs tracking-[0.2em] mb-2 uppercase">Crafting Modern Experiences</p>
                    <h2 className="text-5xl md:text-7xl font-black text-white tracking-tight">
                        VENTURE <span className="italic font-serif bg-gradient-to-r from-orange-400 via-pink-500 to-purple-500 bg-clip-text text-transparent" style={{ fontFamily: "'Playfair Display', serif" }}>SHOWCASE</span>
                    </h2>
                </div>

                <div className="flex flex-col xl:flex-row gap-0 xl:gap-8 relative">

                    {/* Left Column: Sticky Content */}
                    <div className="hidden xl:block w-[35%] sticky top-32 h-fit">
                        <motion.div
                            key={currentData.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{ duration: 0.4 }}
                        >
                            <div className="flex items-center gap-4 mb-6">
                                <motion.div
                                    initial={{ width: 0 }} animate={{ width: 32 }} transition={{ duration: 0.5 }}
                                    className={`h-1 rounded-full ${themeColors.bar}`}
                                />
                                <h3 className="text-4xl font-bold text-white leading-tight">{currentData.title}</h3>
                            </div>

                            <p className="text-gray-400 leading-relaxed mb-8 text-sm md:text-base min-h-[100px]">
                                {currentData.description}
                            </p>

                            <ul className="space-y-4 mb-10 min-h-[120px]">
                                {currentData.features.map((item, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <div className="mt-1 min-w-[16px]">
                                            <span className={`font-bold text-lg leading-none ${themeColors.accent}`}>+</span>
                                        </div>
                                        <span className="text-gray-400 text-sm">{item}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className="flex flex-wrap gap-2">
                                {currentData.techStack.map((tech) => (
                                    <span key={tech.name} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300">
                                        <span>{tech.icon}</span> {tech.name}
                                    </span>
                                ))}
                            </div>

                            {currentData.link && (
                                <a 
                                    href={currentData.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`inline-flex items-center gap-2 mt-8 px-6 py-3 rounded-full text-white font-medium bg-white/10 hover:bg-white/20 border ${themeColors.border} transition-colors`}
                                >
                                    Visit Project
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                                </a>
                            )}
                        </motion.div>
                    </div>

                    {/* Center Column: Progress Bar */}
                    <div className="hidden xl:flex flex-col items-center px-4 w-[5%] relative">
                        <div className="sticky top-40 flex flex-col items-center h-[60vh]">
                            {/* Moving Avatar Group */}
                            <motion.div
                                className="absolute top-0 z-20"
                                style={{
                                    top: useTransform(animatedProgress, [0, 1], ['0%', '95%']) // Move from top to bottom based on scroll
                                }}
                            >
                                <div className="relative w-12 h-12 rounded-full border-2 border-gray-800 p-0.5 bg-black">
                                    <img
                                        src={`${baseUrl}about-me.jpg`}
                                        alt="Profile"
                                        className="w-full h-full rounded-full object-cover grayscale opacity-80"
                                    />
                                </div>
                            </motion.div>

                            {/* The Track */}
                            <div className="w-1.5 h-full bg-gray-900 rounded-full relative">
                                {/* The Fill - Optional: could fill as you scroll */}
                                {/* <motion.div 
                          className="w-full bg-gray-700 rounded-full absolute top-0 left-0"
                          style={{ height: useTransform(animatedProgress, [0, 1], ['0%', '100%']) }} 
                      /> */}
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Scrollable Visuals */}
                    <div className="w-full xl:w-[60%] flex flex-col gap-32 pb-32">
                        {projectsData.map((project, index) => (
                            <VisualBlock
                                key={project.id}
                                project={project}
                                index={index}
                                setInView={() => setActiveProject(index)}
                                baseUrl={baseUrl}
                            />
                        ))}
                    </div>

                </div>

                {/* See More Link */}
                <div className="flex justify-center mt-20">
                    <Link to="/freelance" onClick={() => window.scrollTo(0, 0)} className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors group">
                        <span className="text-lg font-medium">See more projects</span>
                        <div className="w-8 h-8 rounded-full border border-gray-700 flex items-center justify-center group-hover:border-white group-hover:bg-white/10 transition-all">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-0.5 transition-transform">
                                <path d="M5 12h14" />
                                <path d="m12 5 7 7-7 7" />
                            </svg>
                        </div>
                    </Link>
                </div>
            </div>
        </section>
    );
};

// Sub-component for the visual grid
const VisualBlock = ({ project, index, setInView, baseUrl }: { project: Project, index: number, setInView: () => void, baseUrl?: string }) => {
    const ref = useRef(null);
    const [activeMobilePreview, setActiveMobilePreview] = useState<'phone1' | 'phone2' | 'laptop'>('laptop');
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start center", "end center"]
    });

    // When this block is in the center of the viewport, trigger the update
    useTransform(scrollYProgress, (v) => {
        if (v > 0 && v < 1) {
            // This runs on every frame
        }
        return v;
    });

    return (
        <motion.div
            ref={ref}
            onViewportEnter={() => setInView()}
            viewport={{ margin: "-40% 0px -40% 0px" }} // Trigger when 40% into view
            className="grid grid-cols-1 md:grid-cols-12 gap-6"
        >
            {/* Mobile Content Display (since left col is hidden on mobile) */}
            <motion.div
                className="md:col-span-12 xl:hidden mb-8"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <div className="flex items-center gap-3 mb-4">
                    <div className={`w-8 h-1 rounded-full bg-${project.uiTheme}-500`} style={{ backgroundColor: project.color }} />
                    <h3 className="text-3xl font-bold text-white">{project.title}</h3>
                </div>
                <p className="text-gray-400 text-sm mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                    {project.techStack.slice(0, 4).map(t => <span key={t.name} className="text-xs text-gray-500 border border-white/10 px-2 py-1 rounded-full">{t.name}</span>)}
                </div>
                {project.link && (
                    <a 
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-2 mt-6 px-5 py-2.5 rounded-full text-white text-sm font-medium bg-white/10 hover:bg-white/20 border border-white/10 transition-colors`}
                    >
                        Visit Project
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                        </a>
                    )}

                {project.images && (
                    <div className="mt-6 md:hidden">
                        <div className="mb-4 flex flex-wrap gap-2">
                            {[
                                { key: 'laptop' as const, label: 'Desktop View' },
                                { key: 'phone1' as const, label: 'Mobile View 1' },
                                { key: 'phone2' as const, label: 'Mobile View 2' },
                            ].map((preview) => (
                                <button
                                    key={preview.key}
                                    type="button"
                                    onClick={() => setActiveMobilePreview(preview.key)}
                                    className={`rounded-full border px-3 py-1.5 text-[11px] font-medium transition-all ${
                                        activeMobilePreview === preview.key
                                            ? 'border-white/30 bg-white/10 text-white'
                                            : 'border-white/10 bg-white/5 text-gray-400'
                                    }`}
                                >
                                    {preview.label}
                                </button>
                            ))}
                        </div>

                        <div className={`rounded-3xl p-4 relative overflow-hidden bg-gradient-to-br ${project.gradient}`}>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-white/10 pointer-events-none" />
                            <div className="absolute inset-0 bg-gradient-to-r from-white/5 via-transparent to-black/20 pointer-events-none" />

                            {activeMobilePreview === 'laptop' ? (
                                <div className="mx-auto w-full max-w-[320px] aspect-[16/10] bg-black rounded-xl border-[5px] border-gray-800 shadow-[0_25px_45px_-15px_rgba(0,0,0,0.8)] overflow-hidden relative">
                                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent pointer-events-none z-10" />
                                    <img
                                        src={`${baseUrl}${project.images.laptop}`}
                                        className="w-full h-full object-cover object-top"
                                        alt={`${project.title} desktop preview`}
                                    />
                                </div>
                            ) : (
                                <div className="mx-auto w-[180px] h-[340px] bg-black rounded-[2rem] border-4 border-gray-900 shadow-[0_25px_45px_-15px_rgba(0,0,0,0.8)] relative overflow-hidden">
                                    <div className="absolute top-2 left-1/2 -translate-x-1/2 w-16 h-4 bg-black rounded-b-xl z-20" />
                                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent pointer-events-none z-10" />
                                    <img
                                        src={`${baseUrl}${activeMobilePreview === 'phone1' ? project.images.phone1 : project.images.phone2}`}
                                        className="w-full h-full object-cover"
                                        alt={`${project.title} mobile preview`}
                                    />
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </motion.div>

            {/* Phone Column */}
            <div className="hidden md:flex md:col-span-4 flex-col gap-6">
                {/* Top Phone */}
                <motion.div
                    className={`rounded-3xl p-6 relative overflow-hidden h-[300px] flex justify-center items-end bg-gradient-to-br ${project.gradient}`}
                    initial={{ opacity: 0, y: 120, scale: 0.6 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: "-10%" }}
                    transition={{ type: "spring", stiffness: 220, damping: 14, delay: 0.1 }}
                >
                    {/* Upward glow overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-white/10 pointer-events-none" />
                    {/* Side glow */}
                    <div className="absolute inset-0 bg-gradient-to-r from-white/5 via-transparent to-black/20 pointer-events-none" />

                    <div 
                        className="w-[180px] h-full bg-black rounded-t-[2rem] border-4 border-gray-900 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.8),0_0_30px_-5px_rgba(0,0,0,0.5)] relative overflow-hidden"
                    >
                        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-16 h-4 bg-black rounded-b-xl z-20" />
                        {/* Screen reflection */}
                        <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent pointer-events-none z-10" />
                        {project.images ? (
                            <img src={`${baseUrl}${project.images.phone1}`} className="w-full h-full object-cover" alt="Phone 1" />
                        ) : (
                            <div className="p-4 pt-10">
                                <div className="text-white text-xs font-bold mb-4">{project.title}</div>
                                <h4 className="text-white text-sm font-bold mb-2">Welcome aboard Parth 👋</h4>
                                <div className="w-full h-8 bg-white/10 rounded-lg mb-2" />
                            </div>
                        )}
                    </div>
                </motion.div>
                {/* Bottom Phone */}
                <motion.div
                    className={`rounded-3xl p-6 relative overflow-hidden h-[300px] flex justify-center items-end bg-gradient-to-br ${project.gradient}`}
                    initial={{ opacity: 0, y: 150, scale: 0.5 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: "-10%" }}
                    transition={{ type: "spring", stiffness: 200, damping: 13, delay: 0.2 }}
                >
                    {/* Upward glow overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-white/10 pointer-events-none" />
                    {/* Side glow */}
                    <div className="absolute inset-0 bg-gradient-to-r from-white/5 via-transparent to-black/20 pointer-events-none" />

                    <div 
                        className="w-[180px] h-full bg-black rounded-t-[2rem] border-4 border-gray-900 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.8),0_0_30px_-5px_rgba(0,0,0,0.5)] relative overflow-hidden"
                    >
                        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-16 h-4 bg-black rounded-b-xl z-20" />
                        {/* Screen reflection */}
                        <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent pointer-events-none z-10" />
                        {project.images ? (
                            <img src={`${baseUrl}${project.images.phone2}`} className="w-full h-full object-cover" alt="Phone 2" />
                        ) : (
                            <div className="p-4 pt-12 flex flex-col items-center text-center">
                                <div className="text-white font-bold mb-1">{project.title.split(' ')[0]}</div>
                                <div className="text-white/80 font-bold text-lg mb-2">Feature</div>
                            </div>
                        )}
                    </div>
                </motion.div>
            </div>

            {/* Laptop Column */}
            <motion.div
                className="hidden md:block md:col-span-8 h-full"
                initial={{ opacity: 0, y: 100, scale: 0.7 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-15%" }}
                transition={{ type: "spring", stiffness: 180, damping: 15, delay: 0.15 }}
            >
                <div className={`rounded-3xl p-8 relative overflow-hidden h-full min-h-[400px] flex justify-center items-center bg-gradient-to-br ${project.gradient}`}>
                    {/* Upward glow overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-white/10 pointer-events-none" />
                    {/* Side glow */}
                    <div className="absolute inset-0 bg-gradient-to-r from-white/5 via-transparent to-black/20 pointer-events-none" />

                    <div 
                        className="w-full max-w-[500px] aspect-[16/10] bg-black rounded-xl border-[6px] border-gray-800 shadow-[0_35px_60px_-15px_rgba(0,0,0,0.8),0_0_40px_-10px_rgba(0,0,0,0.6)] flex flex-col overflow-hidden relative"
                    >
                        <div className="bg-black flex-1 relative overflow-hidden group">
                            {/* Screen reflection */}
                            <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent pointer-events-none z-10" />
                            {project.images ? (
                                <img src={`${baseUrl}${project.images.laptop}`} className="w-full h-full object-cover object-top" alt="Laptop" />
                            ) : (
                                <div className="p-6">
                                    <div className="flex justify-between items-center mb-8">
                                        <span className="text-white font-bold">{project.title}</span>
                                        <div className="flex gap-4 text-[10px] text-gray-400"><span className="text-white">Home</span><span>Tools</span></div>
                                    </div>
                                    <div className="text-center mt-8">
                                        <h2 className="text-white text-2xl font-bold mb-2">Dashboard</h2>
                                        <p className="text-gray-500 text-xs mb-6 max-w-sm mx-auto">Explore powerful tools designed for you.</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </motion.div>

        </motion.div >
    );
};

export default Projects;
