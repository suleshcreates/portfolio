import { ScrollReveal } from '@/components/ScrollReveal';

const Experience = () => {
  return (
    <section id="experience" className="relative min-h-screen flex items-center py-20 px-4 overflow-hidden">
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/[0.03] via-transparent to-pink-500/[0.03]" />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        {/* Heading */}
        <ScrollReveal direction="up" className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">
            EXPERIENCE
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-cyan to-neon-purple mx-auto rounded-full" />
        </ScrollReveal>

        {/* Experience Content Card */}
        <ScrollReveal direction="up" delay={0.2}>
          <div className="max-w-5xl mx-auto">
            <div className="neo-card p-10 rounded-2xl glow-purple">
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
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Experience;