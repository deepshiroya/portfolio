import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Send } from 'lucide-react';

export const Contact = () => {
  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-background">
      {/* Background Effect */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4"
          >
            Let's <span className="text-primary border-b-2 border-primary pb-1">Connect</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted text-lg font-light max-w-2xl mx-auto mt-4"
          >
            Whether you have a question, a project opportunity, or just want to say hi, my inbox is always open.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Left Column: Contact Info & Socials */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-display font-semibold text-foreground mb-2">Reach Out Internally</h3>
              <p className="text-muted font-light leading-relaxed mb-8">
                I am currently open to new opportunities, collaborations, and consulting for SaaS platforms. Feel free to connect with me across any of these platforms.
              </p>
            </div>

            <div className="space-y-6">

              {/* Email Button */}
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=deepshiroya143@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex items-center p-4 bg-surface/20 backdrop-blur-md border border-foreground/5 rounded-2xl hover:border-primary/40 transition-all duration-500 hover:shadow-[0_20px_40px_-15px_rgba(138,44,70,0.3)] hover:-translate-y-2 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/5 to-primary/0 opacity-0 group-hover:opacity-100 group-hover:animate-[shimmer_2s_infinite] transition-opacity duration-500 pointer-events-none"></div>
                <div className="w-14 h-14 rounded-full bg-surface border border-foreground/5 flex items-center justify-center text-primary-light group-hover:bg-primary group-hover:text-white group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 relative z-10 shadow-inner">
                  <Mail size={24} />
                </div>
                <div className="ml-5 relative z-10">
                  <h4 className="text-foreground font-medium text-lg tracking-wide group-hover:text-primary-light transition-colors">Email Me</h4>
                  <p className="text-muted text-sm font-light">deepshiroya143@gmail.com</p>
                </div>
              </a>

              {/* LinkedIn Button */}
              <a
                href="https://www.linkedin.com/in/deep-shiroya-a25bb234b/"
                target="_blank"
                rel="noreferrer"
                className="group relative flex items-center p-4 bg-surface/20 backdrop-blur-md border border-foreground/5 rounded-2xl hover:border-primary/40 transition-all duration-500 hover:shadow-[0_20px_40px_-15px_rgba(138,44,70,0.3)] hover:-translate-y-2 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/5 to-primary/0 opacity-0 group-hover:opacity-100 group-hover:animate-[shimmer_2s_infinite] transition-opacity duration-500 pointer-events-none"></div>
                <div className="w-14 h-14 rounded-full bg-surface border border-foreground/5 flex items-center justify-center text-primary-light group-hover:bg-primary group-hover:text-white group-hover:scale-110 group-hover:-rotate-12 transition-all duration-300 relative z-10 shadow-inner">
                  <Linkedin size={24} />
                </div>
                <div className="ml-5 relative z-10">
                  <h4 className="text-foreground font-medium text-lg tracking-wide group-hover:text-primary-light transition-colors">LinkedIn</h4>
                  <p className="text-muted text-sm font-light">Connect professionally</p>
                </div>
              </a>

              {/* GitHub Button */}
              <a
                href="https://github.com/deepshiroya"
                target="_blank"
                rel="noreferrer"
                className="group relative flex items-center p-4 bg-surface/20 backdrop-blur-md border border-foreground/5 rounded-2xl hover:border-primary/40 transition-all duration-500 hover:shadow-[0_20px_40px_-15px_rgba(138,44,70,0.3)] hover:-translate-y-2 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/5 to-primary/0 opacity-0 group-hover:opacity-100 group-hover:animate-[shimmer_2s_infinite] transition-opacity duration-500 pointer-events-none"></div>
                <div className="w-14 h-14 rounded-full bg-surface border border-foreground/5 flex items-center justify-center text-primary-light group-hover:bg-primary group-hover:text-white group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 relative z-10 shadow-inner">
                  <Github size={24} />
                </div>
                <div className="ml-5 relative z-10">
                  <h4 className="text-foreground font-medium text-lg tracking-wide group-hover:text-primary-light transition-colors">GitHub</h4>
                  <p className="text-muted text-sm font-light">View open source work</p>
                </div>
              </a>

            </div>
          </motion.div>

          {/* Right Column: Elegant Translucent Glass Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full relative group/form perspective"
          >
            {/* Subtle glow behind form */}
            <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-[3rem] transform scale-95 opacity-40 group-hover/form:opacity-60 transition-opacity duration-1000 pointer-events-none"></div>

            <form className="relative bg-foreground/[0.02] backdrop-blur-[40px] border border-foreground/10 rounded-[2.5rem] p-8 md:p-10 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.6)] hover:shadow-[0_30px_80px_-15px_rgba(138,44,70,0.3)] hover:border-primary/30 transition-all duration-700 overflow-hidden">
              
              {/* Inner card subtle top highlight */}
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-foreground/20 to-transparent"></div>

              <h3 className="text-3xl font-display font-bold text-foreground mb-8 tracking-tight relative z-10">Send a Message</h3>

              <div className="space-y-6 relative z-10">
                <div>
                  <label htmlFor="name" className="block text-xs font-mono font-semibold tracking-widest text-muted mb-2 ml-2 uppercase">Name</label>
                  <input
                    type="text"
                    id="name"
                    className="w-full bg-foreground/[0.03] backdrop-blur-md border border-foreground/10 rounded-2xl px-6 py-4 text-foreground placeholder:text-foreground/20 focus:outline-none focus:border-primary/50 focus:bg-foreground/[0.05] focus:ring-4 focus:ring-primary/20 transition-all duration-500 hover:border-foreground/30 shadow-inner"
                    placeholder="Deep Shiroya"
                    autoComplete="name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-mono font-semibold tracking-widest text-muted mb-2 ml-2 uppercase">Email</label>
                  <input
                    type="email"
                    id="email"
                    className="w-full bg-foreground/[0.03] backdrop-blur-md border border-foreground/10 rounded-2xl px-6 py-4 text-foreground placeholder:text-foreground/20 focus:outline-none focus:border-primary/50 focus:bg-foreground/[0.05] focus:ring-4 focus:ring-primary/20 transition-all duration-500 hover:border-foreground/30 shadow-inner"
                    placeholder="deepshiroya143@gmail.com"
                    autoComplete="email"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-mono font-semibold tracking-widest text-muted mb-2 ml-2 uppercase">Message</label>
                  <textarea
                    id="message"
                    rows={5}
                    className="w-full bg-foreground/[0.03] backdrop-blur-md border border-foreground/10 rounded-2xl px-6 py-4 text-foreground placeholder:text-foreground/20 focus:outline-none focus:border-primary/50 focus:bg-foreground/[0.05] focus:ring-4 focus:ring-primary/20 transition-all duration-500 hover:border-foreground/30 resize-none shadow-inner"
                    placeholder="Tell me about your project or opportunity..."
                  ></textarea>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    className="w-full flex items-center justify-center py-4 bg-primary hover:bg-primary-light text-white rounded-2xl font-bold tracking-wide transition-all duration-500 hover:shadow-[0_0_30px_rgba(138,44,70,0.6)] active:scale-[0.98] mt-6 group overflow-hidden relative shadow-lg border border-primary-light/50"
                  >
                    <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></span>
                    <span className="relative z-10 flex items-center">
                      Send Message
                      <Send size={18} className="ml-2 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform duration-300" />
                    </span>
                  </button>
                </div>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
