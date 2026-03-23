import { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Tech Stack', href: '#tech' },
  { name: 'Projects', href: '#projects' },
  { name: 'Education', href: '#education' },
  { name: 'Contact', href: '#contact' },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled
        ? 'bg-background/80 backdrop-blur-lg border-b border-foreground/5 py-4 shadow-lg'
        : 'bg-transparent py-6'
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="text-2xl font-display font-bold text-foreground tracking-widest relative group">
          DS<span className="text-primary">.</span>
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          <div className="flex space-x-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-muted hover:text-foreground transition-colors text-sm font-medium"
              >
                {link.name}
              </a>
            ))}
          </div>
          <div className="flex items-center space-x-4 border-l border-foreground/10 pl-6">
            <a href="https://github.com/deepshiroya" target="_blank" rel="noreferrer" className="text-muted hover:text-foreground transition-colors">
              <Github size={20} />
            </a>
            <a href="https://www.linkedin.com/in/deep-shiroya-a25bb234b/" target="_blank" rel="noreferrer" className="text-muted hover:text-foreground transition-colors">
              <Linkedin size={20} />
            </a>
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-surface border-b border-foreground/5 transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-96 py-4 opacity-100' : 'max-h-0 py-0 opacity-0'
          }`}
      >
        <div className="flex flex-col items-center space-y-4 px-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-muted hover:text-foreground transition-colors text-lg font-medium w-full text-center py-2"
            >
              {link.name}
            </a>
          ))}
          <div className="flex justify-center space-x-6 pt-4 border-t border-foreground/10 w-full">
            <a href="https://github.com/deepshiroya" target="_blank" rel="noreferrer" className="text-muted hover:text-foreground">
              <Github size={24} />
            </a>
            <a href="https://www.linkedin.com/in/deep-shiroya-a25bb234b/" target="_blank" rel="noreferrer" className="text-muted hover:text-foreground">
              <Linkedin size={24} />
            </a>
            <a href="mailto:deepshiroya143@gmail.com" className="text-muted hover:text-foreground">
              <Mail size={24} />
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};
