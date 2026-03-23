import { motion } from 'framer-motion';
import { Database, Layout, Server, Cloud, Terminal, MonitorSmartphone, Cpu } from 'lucide-react';

export const About = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-background">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-surface/30 transform skew-x-12 -z-10 pointer-events-none"></div>
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-primary/10 rounded-full blur-[100px] -z-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4"
          >
            About <span className="text-primary border-b-2 border-primary pb-1">Me</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left Column: Introduction */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col space-y-6"
          >
            <h3 className="text-3xl md:text-5xl font-display font-bold text-foreground leading-tight tracking-tight">
              Engineering the Web for <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary-gold">Scale and Performance</span>.
            </h3>

            <p className="text-xl text-muted leading-relaxed font-light mt-4">
              I am a developer skilled in Data Structures, frontend development, and AI. I focus on problem-solving, building responsive user interfaces, and creating intelligent, user-friendly applications.
            </p>

            <p className="text-xl text-muted leading-relaxed font-light">
              Lately, I have been focusing on Data Structures, frontend development, and AI—improving problem-solving skills and building responsive, intelligent applications.
            </p>

            <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center space-x-3 text-foreground glass-card p-3 border-transparent hover:border-primary/30 transition-colors">
                <div className="p-2 bg-primary/20 rounded-lg text-primary"><Server size={20} /></div>
                <span className="font-medium text-sm md:text-base cursor-default">Data Structures</span>
              </div>
              <div className="flex items-center space-x-3 text-foreground glass-card p-3 border-transparent hover:border-primary/30 transition-colors">
                <div className="p-2 bg-primary/20 rounded-lg text-primary"><Cpu size={20} /></div>
                <span className="font-medium text-sm md:text-base cursor-default">problem-solving</span>
              </div>
              <div className="flex items-center space-x-3 text-foreground glass-card p-3 border-transparent hover:border-primary/30 transition-colors">
                <div className="p-2 bg-primary/20 rounded-lg text-primary"><Cloud size={20} /></div>
                <span className="font-medium text-sm md:text-base cursor-default">AI Integration</span>
              </div>
              <div className="flex items-center space-x-3 text-foreground glass-card p-3 border-transparent hover:border-primary/30 transition-colors">
                <div className="p-2 bg-primary/20 rounded-lg text-primary"><MonitorSmartphone size={20} /></div>
                <span className="font-medium text-sm md:text-base cursor-default">Responsive UI</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Elegant Translucent Glass Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative group perspective mx-auto w-full max-w-md lg:max-w-none"
          >
            {/* Soft luminous glow behind card */}
            <div className="absolute inset-0 bg-primary/20 blur-3xl transform scale-90 opacity-40 group-hover:opacity-60 transition-opacity duration-1000 pointer-events-none rounded-[3rem]"></div>

            <div className="relative p-8 md:p-10 hover:-translate-y-4 transition-all duration-700 bg-foreground/[0.02] backdrop-blur-[40px] border border-foreground/10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.6)] hover:shadow-[0_30px_80px_-15px_rgba(138,44,70,0.3)] hover:border-primary/30 rounded-[2.5rem] group/card overflow-hidden">
              
              {/* Inner card subtle top highlight */}
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-foreground/20 to-transparent"></div>

              <div className="flex flex-col items-center mb-10 relative z-10">
                {/* Avatar container */}
                <div className="relative mb-8 group-hover/card:scale-105 transition-transform duration-700">
                  <div className="absolute -inset-1.5 rounded-full bg-gradient-to-r from-primary via-secondary-gold to-primary opacity-50 blur-md group-hover/card:opacity-90 transition-opacity duration-500 animate-[spin_4s_linear_infinite]"></div>

                  <div className="w-36 h-36 rounded-full p-1 bg-background relative z-10 border border-foreground/10 shadow-2xl">
                    <div className="w-full h-full rounded-full bg-surface flex items-center justify-center overflow-hidden relative shadow-inner">
                      <img
                        src="/deep-profile.jpg"
                        alt="Deep Shiroya"
                        className="w-full h-full object-cover relative z-20 group-hover/card:scale-110 transition-transform duration-1000 ease-out"
                      />
                      {/* Fallback pattern */}
                      <div className="absolute inset-0 bg-background flex flex-col items-center justify-center opacity-80 z-10">
                        <div className="text-6xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-br from-foreground to-muted">
                          DS
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Status Indicator */}
                  <div className="absolute bottom-2 right-3 w-5 h-5 z-30">
                    <div className="absolute inset-0 bg-green-500 rounded-full animate-ping opacity-75"></div>
                    <div className="relative w-full h-full bg-green-500 border-2 border-background rounded-full shadow-[0_0_10px_rgba(34,197,94,0.4)]"></div>
                  </div>
                </div>

                <h4 className="text-3xl font-display font-bold text-foreground mb-2 tracking-tight group-hover/card:text-primary-light transition-colors duration-300">Deep Shiroya</h4>
                <div className="inline-block relative mt-2 group/badge cursor-default">
                  <div className="absolute inset-0 bg-primary/20 blur-md rounded-full group-hover/badge:opacity-100 opacity-0 transition-opacity duration-500"></div>
                  <p className="relative text-primary-light font-semibold bg-foreground/5 border border-foreground/10 px-6 py-2.5 rounded-full text-sm tracking-wide group-hover/badge:border-primary/30 transition-all duration-300 shadow-sm backdrop-blur-md">Frontend & AI Developer</p>
                </div>
              </div>

              {/* Highlight Project Stat - Translucent inner block */}
              <div className="border-t border-foreground/10 pt-8 mt-2 relative z-10 w-full">
                <div className="flex flex-row items-center justify-between bg-foreground/[0.03] backdrop-blur-md px-8 py-5 rounded-3xl border border-foreground/5 hover:border-primary/20 hover:bg-foreground/[0.05] transition-all duration-500 cursor-default group/stat shadow-inner">
                  <div className="flex flex-col text-left">
                    <span className="text-xs text-muted uppercase tracking-widest font-semibold transition-colors mb-1 group-hover/stat:text-foreground">Total Completed</span>
                    <span className="text-sm md:text-lg font-medium text-foreground tracking-tight mt-0.5">Projects & Builds</span>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-0 bg-primary/30 blur-xl rounded-full opacity-0 group-hover/stat:opacity-100 transition-opacity duration-500"></div>
                    <span className="relative text-5xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-br from-primary-light to-secondary-gold tracking-tight group-hover/stat:scale-110 transition-transform duration-500 inline-block drop-shadow-lg">
                      4<span className="text-primary">+</span>
                    </span>
                  </div>
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
