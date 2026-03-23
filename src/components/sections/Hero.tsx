import { motion } from 'framer-motion';
import { ArrowRight, Mail } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-background">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Animated Glows using Brand Color #641b30 */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[128px] animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[128px] animate-float" style={{ animationDelay: '2s' }}></div>

        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>

        {/* Noise overlay */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 w-full">
        <div className="flex flex-col items-center text-center">

          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            className="inline-flex items-center space-x-2 bg-surface/40 border border-foreground/10 rounded-full px-5 py-2 mb-10 backdrop-blur-xl shadow-[0_0_30px_rgba(138,44,70,0.15)] hover:border-primary/50 transition-colors cursor-default"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary-gold opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-secondary-gold"></span>
            </span>
            <span className="text-sm font-medium text-foreground tracking-wide">Hi, I'm Deep Shiroya<span className="text-foreground/30 mx-2">•</span> Senior Software Engineer</span>
          </motion.div>

          {/* Staggered entrance for the main headline */}
          <motion.h1
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 100, damping: 20, delay: 0.1 }}
            className="text-6xl md:text-8xl lg:text-[7.5rem] font-display font-extrabold text-foreground mb-8 leading-[1.05] tracking-tighter max-w-5xl drop-shadow-2xl"
          >
            Frontend <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary-light to-secondary-gold relative inline-block group cursor-default">
              & AI
              <span className="absolute -inset-2 bg-primary/20 blur-2xl -z-10 rounded-full group-hover:bg-primary/40 transition-colors duration-700 animate-pulse-slow"></span>
            </span> Developer
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 100, damping: 20, delay: 0.2 }}
            className="text-xl md:text-2xl lg:text-3xl text-muted max-w-3xl mb-14 leading-relaxed font-light tracking-wide"
          >
            Building efficient solutions with <span className="text-foreground font-medium">Data Structures</span>, crafting responsive <span className="text-foreground font-medium">frontend applications</span>, and developing <span className="text-foreground font-medium whitespace-nowrap">AI-driven systems</span>.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 100, damping: 20, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 w-full sm:w-auto"
          >
            <a href="#projects" className="relative group overflow-hidden rounded-2xl p-[1px] w-full sm:w-auto">
              {/* Premium shifting border glow */}
              <span className="absolute inset-0 bg-gradient-to-r from-primary via-secondary-gold to-primary opacity-70 group-hover:opacity-100 transition-opacity duration-500 bg-[length:200%_auto] hover:animate-[shimmer_2s_linear_infinite]"></span>
              <div className="relative bg-background/90 backdrop-blur-2xl px-10 py-4 rounded-2xl flex items-center justify-center text-lg font-medium text-foreground group-hover:bg-primary/20 transition-all duration-500 hover:shadow-[0_0_40px_rgba(138,44,70,0.4)]">
                View Projects
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </div>
            </a>

            <a href="#contact" className="w-full sm:w-auto flex items-center justify-center group text-lg px-10 py-4 text-muted hover:text-foreground transition-colors">
              <span className="relative">
                Contact Me
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-primary transition-all duration-500 ease-out group-hover:w-full"></span>
              </span>
              <Mail className="ml-2 w-5 h-5 group-hover:rotate-12 group-hover:scale-110 transition-transform duration-300" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
