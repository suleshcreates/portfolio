"use client";
import React, { useMemo } from 'react';
import { useScroll, useTransform, motion } from 'framer-motion';
import { GoogleGeminiEffect } from '@/components/ui/google-gemini-effect';
import { ExternalLink, Github, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import projectDashboard from '@/assets/project-dashboard.jpg';
import projectEcommerce from '@/assets/project-ecommerce.jpg';

const ProjectsExperience = () => {
    const ref = React.useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"],
    });

    const pathLengthFirst = useTransform(scrollYProgress, [0, 0.8], [0.2, 1.2]);
    const pathLengthSecond = useTransform(scrollYProgress, [0, 0.8], [0.15, 1.2]);
    const pathLengthThird = useTransform(scrollYProgress, [0, 0.8], [0.1, 1.2]);
    const pathLengthFourth = useTransform(scrollYProgress, [0, 0.8], [0.05, 1.2]);
    const pathLengthFifth = useTransform(scrollYProgress, [0, 0.8], [0, 1.2]);

    // Better opacity control for smooth transitions
    const titleOpacity = useTransform(scrollYProgress, [0, 0.25, 0.4, 0.6, 0.75, 1], [1, 1, 0, 0, 1, 1]);

    const projects = [
        {
            title: 'AI Analytics Dashboard',
            description: 'A comprehensive analytics platform powered by machine learning algorithms. Features real-time data visualization, predictive analytics, and automated reporting capabilities.',
            image: projectDashboard,
            technologies: ['React', 'TypeScript', 'Python', 'TensorFlow', 'PostgreSQL', 'AWS'],
            githubUrl: 'https://github.com',
            demoUrl: 'https://demo.example.com',
            featured: true
        },
        {
            title: 'E-Commerce Mobile App',
            description: 'Cross-platform mobile application with advanced features including AR product visualization, AI-powered recommendations, and seamless payment integration.',
            image: projectEcommerce,
            technologies: ['React Native', 'Node.js', 'MongoDB', 'Stripe', 'Firebase', 'Three.js'],
            githubUrl: 'https://github.com',
            demoUrl: 'https://demo.example.com',
            featured: true
        },
        {
            title: 'Blockchain DeFi Protocol',
            description: 'Decentralized finance protocol built on Ethereum, featuring yield farming, liquidity pools, and automated market making with advanced security measures.',
            image: projectDashboard,
            technologies: ['Solidity', 'Web3.js', 'React', 'Hardhat', 'IPFS', 'Chainlink'],
            githubUrl: 'https://github.com',
            demoUrl: 'https://demo.example.com',
            featured: false
        }
    ];

    // Fixed: title based on scroll position - CORRECTED LOGIC
    const [currentSection, setCurrentSection] = React.useState('Projects');

    React.useEffect(() => {
        const unsubscribe = scrollYProgress.on('change', (latest) => {
            // When scroll is in first 60% -> Projects, last 40% -> Experience
            if (latest < 0.6) {
                setCurrentSection('Projects');
            } else {
                setCurrentSection('Experience');
            }
        });
        return () => unsubscribe();
    }, [scrollYProgress]);

    return (
        <section id="projects-experience" className="relative scroll-mt-20">
            <div
                className="h-[400vh] bg-background w-full relative pt-40 overflow-clip"
                ref={ref}
            >
                <div className="sticky top-20 z-10">
                    <GoogleGeminiEffect
                        pathLengths={[
                            pathLengthFirst,
                            pathLengthSecond,
                            pathLengthThird,
                            pathLengthFourth,
                            pathLengthFifth,
                        ]}
                        title={currentSection}
                        description={
                            currentSection === 'Projects'
                                ? 'Scroll to explore my featured projects'
                                : 'Scroll to explore my professional journey'
                        }
                    />

                    {/* Dynamic Center Button */}
                    <div className="absolute top-[40vh] left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-30">
                        <motion.button
                            style={{ opacity: titleOpacity }}
                            className="font-bold bg-white rounded-full px-6 py-3 text-black text-sm shadow-lg hover:shadow-xl transition-shadow"
                        >
                            {currentSection === 'Projects' ? 'Featured Work' : 'Career Timeline'}
                        </motion.button>
                    </div>
                </div>

                {/* Project Cards - Better positioned */}
                <div className="absolute top-[60vh] left-1/2 transform -translate-x-1/2 w-full max-w-6xl px-4 z-20">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {projects.map((project, index) => (
                            <div
                                key={project.title}
                                className={`neo-card rounded-2xl overflow-hidden ${project.featured ? 'glow-cyan' : ''
                                    } group flex flex-col`}
                            >
                                {/* Project Image */}
                                <div className="relative overflow-hidden h-40">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                    {project.featured && (
                                        <span className="absolute top-3 right-3 px-2 py-1 text-xs font-semibold bg-neon-cyan/20 text-neon-cyan rounded-full border border-neon-cyan/30 backdrop-blur-sm">
                                            Featured
                                        </span>
                                    )}
                                </div>

                                {/* Project Info */}
                                <div className="p-5 flex flex-col flex-grow">
                                    <h3 className="text-lg md:text-xl font-bold text-glow-purple mb-2">
                                        {project.title}
                                    </h3>

                                    <p className="text-foreground-secondary mb-3 leading-relaxed text-sm flex-grow line-clamp-3">
                                        {project.description}
                                    </p>

                                    {/* Technologies */}
                                    <div className="flex flex-wrap gap-1.5 mb-4">
                                        {project.technologies.slice(0, 4).map((tech) => (
                                            <span
                                                key={tech}
                                                className="px-2 py-0.5 text-xs bg-background-tertiary rounded-full text-foreground-secondary border border-card-border"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="flex gap-2">
                                        <Button
                                            variant="glow-cyan"
                                            size="sm"
                                            asChild
                                            className="flex-1 h-8 text-xs"
                                        >
                                            <a
                                                href={project.demoUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center justify-center"
                                            >
                                                <Play className="mr-1 h-3 w-3" />
                                                Demo
                                            </a>
                                        </Button>
                                        <Button
                                            variant="glow-purple"
                                            size="sm"
                                            asChild
                                            className="flex-1 h-8 text-xs"
                                        >
                                            <a
                                                href={project.githubUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center justify-center"
                                            >
                                                <Github className="mr-1 h-3 w-3" />
                                                Code
                                            </a>
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* View All Projects Button - Repositioned closer */}
                <div className="absolute top-[140vh] left-1/2 transform -translate-x-1/2 z-20">
                    <Button
                        variant="glow-green"
                        size="lg"
                        asChild
                    >
                        <a
                            href="https://github.com/suleshScripts"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center"
                        >
                            <ExternalLink className="mr-2 h-5 w-5" />
                            View All Projects
                        </a>
                    </Button>
                </div>

                {/* Experience Card - Repositioned much closer (reduced gap) */}
                <div className="absolute top-[200vh] left-1/2 transform -translate-x-1/2 w-full max-w-4xl px-4 z-20">
                    <div className="neo-card p-8 rounded-2xl glow-purple">
                        <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                            <div className="mb-4 md:mb-0">
                                <h3 className="text-2xl md:text-3xl font-bold text-glow-cyan mb-2">
                                    Frontend Development Intern
                                </h3>
                                <p className="text-xl text-neon-purple font-semibold mb-2">
                                    Inlight Technologies
                                </p>
                                <div className="flex items-center gap-2">
                                    <div className="px-3 py-1 bg-neon-cyan/20 text-neon-cyan rounded-full border border-neon-cyan/30 text-sm font-semibold">
                                        June 2023 - July 2023
                                    </div>
                                </div>
                            </div>

                            {/* Tech Stack */}
                            <div className="flex gap-3">
                                <div className="w-12 h-12 bg-gradient-to-br from-[#E34F26]/20 to-[#E34F26]/10 border border-[#E34F26]/30 rounded-lg flex items-center justify-center">
                                    <span className="text-2xl font-bold" style={{ color: '#E34F26' }}>H</span>
                                </div>
                                <div className="w-12 h-12 bg-gradient-to-br from-[#1572B6]/20 to-[#1572B6]/10 border border-[#1572B6]/30 rounded-lg flex items-center justify-center">
                                    <span className="text-2xl font-bold" style={{ color: '#1572B6' }}>C</span>
                                </div>
                                <div className="w-12 h-12 bg-gradient-to-br from-[#F7DF1E]/20 to-[#F7DF1E]/10 border border-[#F7DF1E]/30 rounded-lg flex items-center justify-center">
                                    <span className="text-2xl font-bold" style={{ color: '#F7DF1E' }}>J</span>
                                </div>
                            </div>
                        </div>

                        <p className="text-foreground-secondary mb-6 leading-relaxed text-lg">
                            Gained hands-on experience in frontend development using html, css, js and modern web technologies.
                            Worked on user interface improvements and responsive design implementations.
                        </p>

                        <div className="space-y-3">
                            <div className="flex items-start group">
                                <div className="w-2 h-2 bg-neon-green rounded-full mt-2 mr-4 flex-shrink-0 group-hover:shadow-[0_0_10px_hsl(var(--neon-green))] transition-all" />
                                <p className="text-foreground-secondary group-hover:text-foreground transition-colors">
                                    Built responsive web components using html, css and Javascript
                                </p>
                            </div>
                            <div className="flex items-start group">
                                <div className="w-2 h-2 bg-neon-green rounded-full mt-2 mr-4 flex-shrink-0 group-hover:shadow-[0_0_10px_hsl(var(--neon-green))] transition-all" />
                                <p className="text-foreground-secondary group-hover:text-foreground transition-colors">
                                    Collaborated with senior developers on feature implementations
                                </p>
                            </div>
                            <div className="flex items-start group">
                                <div className="w-2 h-2 bg-neon-green rounded-full mt-2 mr-4 flex-shrink-0 group-hover:shadow-[0_0_10px_hsl(var(--neon-green))] transition-all" />
                                <p className="text-foreground-secondary group-hover:text-foreground transition-colors">
                                    Improved page load times by 30% through code optimization
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProjectsExperience;
