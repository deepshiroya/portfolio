import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import {
  Code,
  Database,
  Brain,
  FileCode2,
  Layout,
  Paintbrush,
  Monitor,
  Cpu,
  Sparkles,
  GitBranch
} from 'lucide-react';

// const technologies = [
//   { name: 'C / C++', icon: <FileCode2 size={36} strokeWidth={1.5} /> },
//   { name: 'Data structure', icon: <Server size={36} strokeWidth={1.5} /> },
//   { name: 'Algorithm', icon: <Network size={36} strokeWidth={1.5} /> },
//   { name: 'Javascript', icon: <Database size={36} strokeWidth={1.5} /> },
//   { name: 'React.js', icon: <Cpu size={36} strokeWidth={1.5} /> },
//   { name: 'Responsive Design', icon: <Blocks size={36} strokeWidth={1.5} /> },
//   { name: 'Tailwind CSS', icon: <Paintbrush size={36} strokeWidth={1.5} /> },
//   { name: 'Python', icon: <Workflow size={36} strokeWidth={1.5} /> },
//   { name: 'Git', icon: <GitBranch size={36} strokeWidth={1.5} /> }
//   { name: 'Artificial Intelligence', icon: <Sparkles size={36} strokeWidth={1.5} /> },
// ];

const technologies = [
  // Web Development
  { name: 'JavaScript', icon: <FileCode2 size={36} strokeWidth={1.5} /> },
  { name: 'React.js', icon: <Layout size={36} strokeWidth={1.5} /> },
  { name: 'Tailwind CSS', icon: <Paintbrush size={36} strokeWidth={1.5} /> },
  { name: 'Responsive Design', icon: <Monitor size={36} strokeWidth={1.5} /> },
  // Languages & AI
  { name: 'Python', icon: <Cpu size={36} strokeWidth={1.5} /> },
  { name: 'Artificial Intelligence', icon: <Sparkles size={36} strokeWidth={1.5} /> },
  { name: 'C / C++', icon: <Code size={36} strokeWidth={1.5} /> },
  // Fundamentals & Tools
  { name: 'Data Structures', icon: <Database size={36} strokeWidth={1.5} /> },
  { name: 'Algorithms', icon: <Brain size={36} strokeWidth={1.5} /> },
  { name: 'Git & GitHub', icon: <GitBranch size={36} strokeWidth={1.5} /> },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, scale: 0.8, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 100, damping: 15 }
  },
};

export const TechStack = () => {
  return (
    <section id="tech" className="py-24 relative overflow-hidden bg-background">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4"
          >
            Technical <span className="text-primary border-b-2 border-primary pb-1">Arsenal</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted text-lg max-w-2xl mx-auto font-light"
          >
            A curated selection of the tools and technologies I use to architect and build high-performance, scalable applications.
          </motion.p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 justify-center mx-auto"
        >
          {technologies.map((tech, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`glass-card group relative aspect-square p-6 flex flex-col items-center justify-center cursor-default overflow-hidden transition-all duration-500 hover:-translate-y-3 hover:scale-[1.05] bg-surface/50 backdrop-blur-3xl border border-foreground/5 hover:border-primary/50 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] hover:shadow-[0_0_40px_rgba(138,44,70,0.4)] rounded-3xl`}
            >
              {/* Internal abstract hover gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

              {/* Top border highlight */}
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-foreground/20 to-transparent"></div>

              <div className="w-20 h-20 mb-5 rounded-2xl flex items-center justify-center bg-foreground/5 border border-foreground/10 group-hover:bg-primary/20 group-hover:text-primary-light group-hover:border-primary/50 transition-all duration-500 relative z-10 text-white shadow-inner group-hover:shadow-[0_0_20px_rgba(138,44,70,0.4)] group-hover:scale-110 group-hover:-rotate-3">
                <div className="group-hover:animate-pulse-slow">
                  {tech.icon}
                </div>
              </div>

              <span className="text-lg font-semibold text-muted group-hover:text-foreground transition-colors relative z-10 text-center tracking-wide group-hover:scale-105 duration-300">
                {tech.name}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
