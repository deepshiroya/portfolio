import { Github, Linkedin, Mail, Twitter } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-background py-16 border-t border-foreground/5 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/4 h-2 bg-primary/20 blur-xl"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center z-10 relative">
        <div className="flex flex-col items-center md:items-start mb-8 md:mb-0">
          <a href="#" className="text-3xl font-display font-extrabold text-foreground tracking-widest mb-3 hover:text-primary-light transition-colors">
            DS<span className="text-primary">.</span>
          </a>
          <p className="text-muted font-light text-center md:text-left max-w-sm leading-relaxed">
            Building efficient solutions with Data Structures, creating responsive frontend applications, and integrating AI-driven features.
          </p>
        </div>

        <div className="flex flex-col items-center md:items-end">
          <div className="flex space-x-8 mb-6 mt-4 md:mt-0">
            <a href="https://github.com/deepshiroya" target="_blank" rel="noreferrer" className="text-muted bg-foreground/5 p-3 rounded-full hover:bg-primary/20 hover:text-foreground transition-all hover:scale-110 transform duration-300 border border-foreground/5 hover:border-primary/30">
              <Github size={20} />
            </a>
            <a href="https://www.linkedin.com/in/deep-shiroya-a25bb234b/" target="_blank" rel="noreferrer" className="text-muted bg-foreground/5 p-3 rounded-full hover:bg-primary/20 hover:text-foreground transition-all hover:scale-110 transform duration-300 border border-foreground/5 hover:border-primary/30">
              <Linkedin size={20} />
            </a>
            <a href="mailto:deepshiroya143@gmail.com" className="text-muted bg-foreground/5 p-3 rounded-full hover:bg-primary/20 hover:text-foreground transition-all hover:scale-110 transform duration-300 border border-foreground/5 hover:border-primary/30">
              <Mail size={20} />
            </a>
          </div>
          <p className="text-muted text-sm tracking-wide font-light">
            &copy; {new Date().getFullYear()} Deep Shiroya. All rights reserved. Built with Vite.
          </p>
        </div>
      </div>
    </footer>
  );
};
